"use server";

import { redirect } from "next/navigation";
import { authenticate, startSession } from "@/lib/auth";
import { loginSchema } from "@/lib/validation";

export type LoginState = { error?: string };

export async function loginAction(
  _prev: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    return { error: "Enter a valid email address and password." };
  }

  let destination = "/admin";
  try {
    const user = await authenticate(parsed.data.email, parsed.data.password);
    if (!user) {
      return { error: "Invalid email or password." };
    }
    await startSession({
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
    });
    const next = formData.get("next");
    if (typeof next === "string" && next.startsWith("/admin")) {
      destination = next;
    }
  } catch (error) {
    return {
      error:
        (error as Error).message ||
        "Unable to sign in right now. Please try again.",
    };
  }

  redirect(destination);
}
