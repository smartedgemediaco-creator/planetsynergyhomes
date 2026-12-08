"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { requireDb } from "@/db";
import { articles } from "@/db/schema";
import { requireAdmin } from "@/lib/auth";
import { logActivity } from "@/lib/data";
import { articleFormSchema } from "@/lib/validation";
import type { FormState } from "../properties/actions";

export async function saveArticle(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const session = await requireAdmin();
  const idRaw = formData.get("id");
  const id = idRaw ? Number(idRaw) : null;

  const parsed = articleFormSchema.safeParse({
    title: formData.get("title"),
    slug: formData.get("slug"),
    category: formData.get("category"),
    excerpt: formData.get("excerpt") ?? "",
    content: formData.get("content") ?? "",
    coverImage: formData.get("coverImage") ?? "",
    author: formData.get("author") ?? "",
    published: formData.get("published") === "on",
  });

  if (!parsed.success) {
    return {
      error: "Please correct the highlighted fields.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const data = parsed.data;
  const published = Boolean(data.published);

  try {
    const db = requireDb();
    const values = {
      title: data.title,
      slug: data.slug,
      category: data.category,
      excerpt: data.excerpt ?? "",
      content: data.content ?? "",
      coverImage: data.coverImage || null,
      author: data.author || "Planet Synergy Homes",
      published,
      updatedAt: new Date(),
    };

    if (id) {
      const [existing] = await db
        .select({ publishedAt: articles.publishedAt })
        .from(articles)
        .where(eq(articles.id, id))
        .limit(1);
      await db
        .update(articles)
        .set({
          ...values,
          publishedAt:
            published && !existing?.publishedAt
              ? new Date()
              : existing?.publishedAt ?? (published ? new Date() : null),
        })
        .where(eq(articles.id, id));
    } else {
      await db.insert(articles).values({
        ...values,
        publishedAt: published ? new Date() : null,
      });
    }

    await logActivity({
      actorEmail: session.email,
      action: id ? "article.updated" : "article.created",
      entity: "article",
      entityId: id ?? undefined,
      meta: { title: data.title },
    });
  } catch (error) {
    return {
      error:
        (error as Error).message.includes("unique")
          ? "An article with this slug already exists. Choose a different slug."
          : "Unable to save the article. Please try again.",
    };
  }

  revalidatePath("/insights");
  revalidatePath("/");
  revalidatePath(`/insights/${data.slug}`);
  redirect("/admin/articles?updated=1");
}

export async function deleteArticle(formData: FormData) {
  const session = await requireAdmin();
  const id = Number(formData.get("id"));
  if (!id) return;
  const db = requireDb();
  await db.delete(articles).where(eq(articles.id, id));
  await logActivity({
    actorEmail: session.email,
    action: "article.deleted",
    entity: "article",
    entityId: id,
  });
  revalidatePath("/insights");
  redirect("/admin/articles?deleted=1");
}
