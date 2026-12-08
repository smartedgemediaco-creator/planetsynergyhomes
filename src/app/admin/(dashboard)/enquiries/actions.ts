"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { requireDb } from "@/db";
import { enquiries } from "@/db/schema";
import { requireAdmin } from "@/lib/auth";
import { logActivity } from "@/lib/data";

const updateSchema = z.object({
  id: z.coerce.number().int().positive(),
  status: z.enum(["new", "contacted", "in-progress", "completed", "closed"]),
  notes: z.string().trim().max(5000).optional().or(z.literal("")),
  followUpAt: z.string().trim().optional().or(z.literal("")),
});

export async function updateEnquiry(formData: FormData) {
  const session = await requireAdmin();
  const parsed = updateSchema.safeParse({
    id: formData.get("id"),
    status: formData.get("status"),
    notes: formData.get("notes") ?? "",
    followUpAt: formData.get("followUpAt") ?? "",
  });
  if (!parsed.success) return;

  const db = requireDb();
  const { id, status, notes, followUpAt } = parsed.data;
  await db
    .update(enquiries)
    .set({
      status,
      notes: notes || null,
      followUpAt: followUpAt ? new Date(followUpAt) : null,
      updatedAt: new Date(),
    })
    .where(eq(enquiries.id, id));

  await logActivity({
    actorEmail: session.email,
    action: "enquiry.updated",
    entity: "enquiry",
    entityId: id,
    meta: { status },
  });

  revalidatePath("/admin/enquiries");
  revalidatePath(`/admin/enquiries/${id}`);
  redirect(`/admin/enquiries/${id}?updated=1`);
}

export async function deleteEnquiry(formData: FormData) {
  const session = await requireAdmin();
  const id = Number(formData.get("id"));
  if (!id) return;
  const db = requireDb();
  await db.delete(enquiries).where(eq(enquiries.id, id));
  await logActivity({
    actorEmail: session.email,
    action: "enquiry.deleted",
    entity: "enquiry",
    entityId: id,
  });
  revalidatePath("/admin/enquiries");
  redirect("/admin/enquiries?deleted=1");
}
