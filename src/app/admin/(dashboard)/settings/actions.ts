"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { requireDb } from "@/db";
import { adminUsers, siteSettings } from "@/db/schema";
import { hashPassword, requireAdmin, verifyPassword } from "@/lib/auth";
import { logActivity } from "@/lib/data";

const settingKeys = [
  "contact_phone",
  "contact_email",
  "whatsapp_number",
  "contact_address",
  "business_hours",
  "facebook_url",
  "instagram_url",
  "linkedin_url",
  "twitter_url",
  "home_intro",
  "about_mission",
  "about_vision",
] as const;

export async function saveSettings(formData: FormData) {
  const session = await requireAdmin();
  const db = requireDb();

  for (const key of settingKeys) {
    const value = String(formData.get(key) ?? "").trim();
    await db
      .insert(siteSettings)
      .values({ key, value, updatedAt: new Date() })
      .onConflictDoUpdate({
        target: siteSettings.key,
        set: { value, updatedAt: new Date() },
      });
  }

  await logActivity({
    actorEmail: session.email,
    action: "settings.updated",
    entity: "site_settings",
  });

  revalidatePath("/", "layout");
  redirect("/admin/settings?updated=1");
}

const passwordSchema = z
  .object({
    currentPassword: z.string().min(1, "Enter your current password."),
    newPassword: z
      .string()
      .min(8, "New password must be at least 8 characters."),
    confirmPassword: z.string().min(1, "Confirm your new password."),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "New passwords do not match.",
    path: ["confirmPassword"],
  });

export async function changePassword(formData: FormData) {
  const session = await requireAdmin();
  const parsed = passwordSchema.safeParse({
    currentPassword: formData.get("currentPassword"),
    newPassword: formData.get("newPassword"),
    confirmPassword: formData.get("confirmPassword"),
  });
  if (!parsed.success) {
    redirect(
      `/admin/settings?pwError=${encodeURIComponent(
        parsed.error.issues[0]?.message ?? "Could not update password.",
      )}`,
    );
  }

  const db = requireDb();
  const userId = Number(session.sub);
  const [user] = await db
    .select()
    .from(adminUsers)
    .where(eq(adminUsers.id, userId))
    .limit(1);
  if (!user) redirect("/admin/login");

  const valid = await verifyPassword(parsed.data.currentPassword, user.passwordHash);
  if (!valid) {
    redirect(
      `/admin/settings?pwError=${encodeURIComponent("Current password is incorrect.")}`,
    );
  }

  await db
    .update(adminUsers)
    .set({
      passwordHash: await hashPassword(parsed.data.newPassword),
      updatedAt: new Date(),
    })
    .where(eq(adminUsers.id, userId));

  await logActivity({
    actorEmail: session.email,
    action: "admin.password_changed",
    entity: "admin_user",
    entityId: userId,
  });

  redirect("/admin/settings?pwUpdated=1");
}
