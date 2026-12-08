import { neon } from "@neondatabase/serverless";
import { drizzle, type NeonHttpDatabase } from "drizzle-orm/neon-http";
import * as schema from "./schema";

export type Database = NeonHttpDatabase<typeof schema>;

let cached: Database | null = null;

/**
 * Returns a Drizzle client bound to the Neon database, or `null` when
 * DATABASE_URL is not configured. Callers should handle `null` gracefully so
 * the public site can still render during initial setup or static builds.
 */
export function getDb(): Database | null {
  const url = process.env.DATABASE_URL;
  if (!url) return null;
  if (cached) return cached;
  const sql = neon(url);
  cached = drizzle(sql, { schema });
  return cached;
}

export function requireDb(): Database {
  const db = getDb();
  if (!db) {
    throw new Error(
      "DATABASE_URL is not configured. Add it to your environment before using database features.",
    );
  }
  return db;
}

export { schema };
