"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { requireDb } from "@/db";
import { properties, propertyImages } from "@/db/schema";
import { requireAdmin } from "@/lib/auth";
import { logActivity } from "@/lib/data";
import { parseList, propertyFormSchema } from "@/lib/validation";

export type FormState = {
  error?: string;
  fieldErrors?: Record<string, string[]>;
};

function readProperty(formData: FormData) {
  return propertyFormSchema.safeParse({
    title: formData.get("title"),
    slug: formData.get("slug"),
    type: formData.get("type"),
    status: formData.get("status"),
    location: formData.get("location"),
    price: formData.get("price") ?? "",
    priceOnRequest: formData.get("priceOnRequest") === "on",
    description: formData.get("description") ?? "",
    features: formData.get("features") ?? "",
    images: formData.get("images") ?? "",
    featured: formData.get("featured") === "on",
    published: formData.get("published") === "on",
  });
}

export async function saveProperty(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const session = await requireAdmin();
  const idRaw = formData.get("id");
  const id = idRaw ? Number(idRaw) : null;

  const parsed = readProperty(formData);
  if (!parsed.success) {
    return {
      error: "Please correct the highlighted fields.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }
  const data = parsed.data;

  try {
    const db = requireDb();
    const values = {
      title: data.title,
      slug: data.slug,
      type: data.type,
      status: data.status,
      location: data.location,
      price: data.price ? data.price : null,
      priceOnRequest: Boolean(data.priceOnRequest),
      description: data.description ?? "",
      features: parseList(data.features),
      featured: Boolean(data.featured),
      published: Boolean(data.published),
      updatedAt: new Date(),
    };

    let propertyId = id;
    if (id) {
      await db.update(properties).set(values).where(eq(properties.id, id));
    } else {
      const [inserted] = await db
        .insert(properties)
        .values(values)
        .returning({ id: properties.id });
      propertyId = inserted?.id ?? null;
    }

    if (propertyId) {
      const imageUrls = parseList(data.images);
      await db
        .delete(propertyImages)
        .where(eq(propertyImages.propertyId, propertyId));
      if (imageUrls.length) {
        await db.insert(propertyImages).values(
          imageUrls.map((url, index) => ({
            propertyId: propertyId as number,
            url,
            alt: data.title,
            sortOrder: index,
          })),
        );
      }
    }

    await logActivity({
      actorEmail: session.email,
      action: id ? "property.updated" : "property.created",
      entity: "property",
      entityId: propertyId ?? undefined,
      meta: { title: data.title },
    });
  } catch (error) {
    return {
      error:
        (error as Error).message.includes("unique")
          ? "A property with this slug already exists. Choose a different slug."
          : "Unable to save the property. Please try again.",
    };
  }

  revalidatePath("/real-estate");
  revalidatePath("/");
  revalidatePath(`/real-estate/${data.slug}`);
  redirect("/admin/properties?updated=1");
}

export async function deleteProperty(formData: FormData) {
  const session = await requireAdmin();
  const id = Number(formData.get("id"));
  if (!id) return;
  const db = requireDb();
  await db.delete(properties).where(eq(properties.id, id));
  await logActivity({
    actorEmail: session.email,
    action: "property.deleted",
    entity: "property",
    entityId: id,
  });
  revalidatePath("/real-estate");
  revalidatePath("/");
  redirect("/admin/properties?deleted=1");
}
