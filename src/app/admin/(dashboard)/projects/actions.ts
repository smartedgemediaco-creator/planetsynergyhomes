"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { requireDb } from "@/db";
import { projects, projectImages } from "@/db/schema";
import { requireAdmin } from "@/lib/auth";
import { logActivity } from "@/lib/data";
import { parseList, projectFormSchema } from "@/lib/validation";
import type { FormState } from "../properties/actions";

export async function saveProject(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const session = await requireAdmin();
  const idRaw = formData.get("id");
  const id = idRaw ? Number(idRaw) : null;

  const parsed = projectFormSchema.safeParse({
    name: formData.get("name"),
    slug: formData.get("slug"),
    location: formData.get("location"),
    status: formData.get("status"),
    overview: formData.get("overview") ?? "",
    description: formData.get("description") ?? "",
    features: formData.get("features") ?? "",
    facilities: formData.get("facilities") ?? "",
    propertyTypes: formData.get("propertyTypes") ?? "",
    images: formData.get("images") ?? "",
    featured: formData.get("featured") === "on",
    published: formData.get("published") === "on",
  });

  if (!parsed.success) {
    return {
      error: "Please correct the highlighted fields.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const data = parsed.data;
  let projectId = id;

  try {
    const db = requireDb();
    const values = {
      name: data.name,
      slug: data.slug,
      location: data.location,
      status: data.status,
      overview: data.overview ?? "",
      description: data.description ?? "",
      features: parseList(data.features),
      facilities: parseList(data.facilities),
      propertyTypes: parseList(data.propertyTypes),
      featured: Boolean(data.featured),
      published: Boolean(data.published),
      updatedAt: new Date(),
    };

    if (id) {
      await db.update(projects).set(values).where(eq(projects.id, id));
    } else {
      const [inserted] = await db
        .insert(projects)
        .values(values)
        .returning({ id: projects.id });
      projectId = inserted?.id ?? null;
    }

    if (projectId) {
      const imageUrls = parseList(data.images);
      await db
        .delete(projectImages)
        .where(eq(projectImages.projectId, projectId));
      if (imageUrls.length) {
        await db.insert(projectImages).values(
          imageUrls.map((url, index) => ({
            projectId: projectId as number,
            url,
            alt: data.name,
            sortOrder: index,
          })),
        );
      }
    }

    await logActivity({
      actorEmail: session.email,
      action: id ? "project.updated" : "project.created",
      entity: "project",
      entityId: projectId ?? undefined,
      meta: { name: data.name },
    });
  } catch (error) {
    return {
      error:
        (error as Error).message.includes("unique")
          ? "A project with this slug already exists. Choose a different slug."
          : "Unable to save the project. Please try again.",
    };
  }

  revalidatePath("/projects");
  revalidatePath("/");
  revalidatePath(`/projects/${data.slug}`);
  redirect("/admin/projects?updated=1");
}

export async function deleteProject(formData: FormData) {
  const session = await requireAdmin();
  const id = Number(formData.get("id"));
  if (!id) return;
  const db = requireDb();
  await db.delete(projects).where(eq(projects.id, id));
  await logActivity({
    actorEmail: session.email,
    action: "project.deleted",
    entity: "project",
    entityId: id,
  });
  revalidatePath("/projects");
  revalidatePath("/");
  redirect("/admin/projects?deleted=1");
}
