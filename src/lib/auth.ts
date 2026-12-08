import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";
import { getDb } from "@/db";
import { adminUsers } from "@/db/schema";
import {
  SESSION_COOKIE,
  SESSION_MAX_AGE,
  createSessionToken,
  verifySessionToken,
  type SessionPayload,
} from "./session";

export async function hashPassword(password: string) {
  return bcrypt.hash(password, 12);
}

export async function verifyPassword(password: string, hash: string) {
  return bcrypt.compare(password, hash);
}

export async function authenticate(email: string, password: string) {
  const db = getDb();
  if (!db) {
    throw new Error(
      "Database is not configured. Set DATABASE_URL before signing in.",
    );
  }
  const [user] = await db
    .select()
    .from(adminUsers)
    .where(eq(adminUsers.email, email.toLowerCase().trim()))
    .limit(1);

  if (!user || !user.active) return null;
  const valid = await verifyPassword(password, user.passwordHash);
  if (!valid) return null;
  return user;
}

export async function startSession(user: {
  id: number;
  email: string;
  name: string;
  role: "admin" | "editor";
}) {
  const token = await createSessionToken({
    sub: String(user.id),
    email: user.email,
    name: user.name,
    role: user.role,
  });
  const store = await cookies();

  let cookieDomain: string | undefined;
  try {
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
      ? new URL(process.env.NEXT_PUBLIC_SITE_URL)
      : null;
    if (
      process.env.NODE_ENV === "production" &&
      siteUrl?.hostname &&
      siteUrl.hostname !== "localhost"
    ) {
      cookieDomain = `.${siteUrl.hostname}`;
    }
  } catch {
    // ignore, cookie stays host-only
  }

  store.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_MAX_AGE,
    ...(cookieDomain ? { domain: cookieDomain } : {}),
  });
}

export async function endSession() {
  const store = await cookies();
  store.delete(SESSION_COOKIE);
}

export async function getSession(): Promise<SessionPayload | null> {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  return verifySessionToken(token);
}

export async function requireAdmin(): Promise<SessionPayload> {
  const session = await getSession();
  if (!session) redirect("/admin/login");
  return session;
}
