import { and, desc, eq, inArray, ne, sql } from "drizzle-orm";
import { getDb } from "@/db";
import {
  activityLogs,
  articles,
  enquiries,
  projectImages,
  projects,
  properties,
  propertyImages,
  siteSettings,
  type Article,
  type Enquiry,
  type Project,
  type ProjectImage,
  type Property,
  type PropertyImage,
} from "@/db/schema";
import { siteConfig } from "./site";

export type PropertyWithImages = Property & { images: PropertyImage[] };
export type ProjectWithImages = Project & { images: ProjectImage[] };

const PLACEHOLDER_IMAGE =
  "https://upload.wikimedia.org/wikipedia/commons/thumb/d/dc/Building-in-victoria-island-lagos.jpg/1920px-Building-in-victoria-island-lagos.jpg";

function safe<T>(fn: () => Promise<T>, fallback: T): Promise<T> {
  return fn().catch((error) => {
    if (process.env.NODE_ENV !== "production") {
      console.warn("[data]", (error as Error).message);
    }
    return fallback;
  });
}

async function attachPropertyImages(
  rows: Property[],
): Promise<PropertyWithImages[]> {
  const db = getDb();
  if (!db || rows.length === 0) return rows.map((p) => ({ ...p, images: [] }));
  const ids = rows.map((r) => r.id);
  const images = await db
    .select()
    .from(propertyImages)
    .where(inArray(propertyImages.propertyId, ids))
    .orderBy(propertyImages.sortOrder);
  const grouped = new Map<number, PropertyImage[]>();
  for (const image of images) {
    const list = grouped.get(image.propertyId) ?? [];
    list.push(image);
    grouped.set(image.propertyId, list);
  }
  return rows.map((row) => ({ ...row, images: grouped.get(row.id) ?? [] }));
}

async function attachProjectImages(
  rows: Project[],
): Promise<ProjectWithImages[]> {
  const db = getDb();
  if (!db || rows.length === 0) return rows.map((p) => ({ ...p, images: [] }));
  const ids = rows.map((r) => r.id);
  const images = await db
    .select()
    .from(projectImages)
    .where(inArray(projectImages.projectId, ids))
    .orderBy(projectImages.sortOrder);
  const grouped = new Map<number, ProjectImage[]>();
  for (const image of images) {
    const list = grouped.get(image.projectId) ?? [];
    list.push(image);
    grouped.set(image.projectId, list);
  }
  return rows.map((row) => ({ ...row, images: grouped.get(row.id) ?? [] }));
}

export function primaryImage(images: { url: string }[] | undefined, fallback = PLACEHOLDER_IMAGE) {
  return images?.[0]?.url ?? fallback;
}

export async function getPublishedProperties(options?: {
  type?: string;
  status?: string;
  featured?: boolean;
  limit?: number;
}): Promise<PropertyWithImages[]> {
  return safe(async () => {
    const db = getDb();
    if (!db) return [];
    const conditions = [eq(properties.published, true)];
    if (options?.type) {
      conditions.push(
        eq(properties.type, options.type as Property["type"]),
      );
    }
    if (options?.status) {
      conditions.push(
        eq(properties.status, options.status as Property["status"]),
      );
    }
    if (options?.featured) conditions.push(eq(properties.featured, true));
    const rows = await db
      .select()
      .from(properties)
      .where(and(...conditions))
      .orderBy(desc(properties.featured), desc(properties.createdAt))
      .limit(options?.limit ?? 100);
    return attachPropertyImages(rows);
  }, []);
}

export async function getPropertyBySlug(
  slug: string,
): Promise<PropertyWithImages | null> {
  return safe(async () => {
    const db = getDb();
    if (!db) return null;
    const [row] = await db
      .select()
      .from(properties)
      .where(eq(properties.slug, slug))
      .limit(1);
    if (!row) return null;
    const withImages = await attachPropertyImages([row]);
    return withImages[0] ?? null;
  }, null);
}

export async function getRelatedProperties(
  property: Property,
  limit = 3,
): Promise<PropertyWithImages[]> {
  return safe(async () => {
    const db = getDb();
    if (!db) return [];
    const rows = await db
      .select()
      .from(properties)
      .where(
        and(
          eq(properties.published, true),
          eq(properties.type, property.type),
          ne(properties.id, property.id),
        ),
      )
      .limit(limit);
    return attachPropertyImages(rows);
  }, []);
}

export async function getPublishedProjects(options?: {
  status?: string;
  featured?: boolean;
  limit?: number;
}): Promise<ProjectWithImages[]> {
  return safe(async () => {
    const db = getDb();
    if (!db) return [];
    const conditions = [eq(projects.published, true)];
    if (options?.status) {
      conditions.push(eq(projects.status, options.status as Project["status"]));
    }
    if (options?.featured) conditions.push(eq(projects.featured, true));
    const rows = await db
      .select()
      .from(projects)
      .where(and(...conditions))
      .orderBy(desc(projects.featured), desc(projects.createdAt))
      .limit(options?.limit ?? 100);
    return attachProjectImages(rows);
  }, []);
}

export async function getProjectBySlug(
  slug: string,
): Promise<ProjectWithImages | null> {
  return safe(async () => {
    const db = getDb();
    if (!db) return null;
    const [row] = await db
      .select()
      .from(projects)
      .where(eq(projects.slug, slug))
      .limit(1);
    if (!row) return null;
    const withImages = await attachProjectImages([row]);
    return withImages[0] ?? null;
  }, null);
}

export async function getPublishedArticles(limit = 20): Promise<Article[]> {
  return safe(async () => {
    const db = getDb();
    if (!db) return [];
    return db
      .select()
      .from(articles)
      .where(eq(articles.published, true))
      .orderBy(desc(articles.publishedAt), desc(articles.createdAt))
      .limit(limit);
  }, []);
}

export async function getArticleBySlug(slug: string): Promise<Article | null> {
  return safe(async () => {
    const db = getDb();
    if (!db) return null;
    const [row] = await db
      .select()
      .from(articles)
      .where(and(eq(articles.slug, slug), eq(articles.published, true)))
      .limit(1);
    return row ?? null;
  }, null);
}

export type SiteSettingsMap = {
  contactPhone: string;
  contactEmail: string;
  whatsappNumber: string;
  contactAddress: string;
  businessHours: string;
  facebookUrl: string;
  instagramUrl: string;
  linkedinUrl: string;
  twitterUrl: string;
  homeIntro: string;
  aboutMission: string;
  aboutVision: string;
};

const defaultSettings: SiteSettingsMap = {
  contactPhone: siteConfig.contact.phone,
  contactEmail: siteConfig.contact.email,
  whatsappNumber: siteConfig.contact.whatsapp,
  contactAddress: siteConfig.contact.address,
  businessHours: "Monday – Friday, 9:00am – 5:00pm",
  facebookUrl: "",
  instagramUrl: "",
  linkedinUrl: "",
  twitterUrl: "",
  homeIntro:
    "Our work is built on clarity, regulatory awareness and a practical understanding of what it takes to move an opportunity forward — whether that means preparing export documentation or delivering a residential development.",
  aboutMission:
    "To help individuals and businesses access opportunities in international trade and real estate through professional guidance, careful preparation and a commitment to doing things properly.",
  aboutVision:
    "To be a trusted name for clients pursuing cross-border trade and property opportunities — recognised for clarity, reliability and a genuine commitment to creating possibilities.",
};

export async function getSiteSettings(): Promise<SiteSettingsMap> {
  return safe(async () => {
    const db = getDb();
    if (!db) return defaultSettings;
    const rows = await db.select().from(siteSettings);
    const map = new Map(rows.map((r) => [r.key, r.value]));
    return {
      contactPhone: map.get("contact_phone") ?? defaultSettings.contactPhone,
      contactEmail: map.get("contact_email") ?? defaultSettings.contactEmail,
      whatsappNumber:
        map.get("whatsapp_number") ?? defaultSettings.whatsappNumber,
      contactAddress:
        map.get("contact_address") ?? defaultSettings.contactAddress,
      businessHours:
        map.get("business_hours") ?? defaultSettings.businessHours,
      facebookUrl: map.get("facebook_url") ?? "",
      instagramUrl: map.get("instagram_url") ?? "",
      linkedinUrl: map.get("linkedin_url") ?? "",
      twitterUrl: map.get("twitter_url") ?? "",
      homeIntro: map.get("home_intro") ?? defaultSettings.homeIntro,
      aboutMission: map.get("about_mission") ?? defaultSettings.aboutMission,
      aboutVision: map.get("about_vision") ?? defaultSettings.aboutVision,
    };
  }, defaultSettings);
}

export async function logActivity(input: {
  actorEmail?: string;
  action: string;
  entity?: string;
  entityId?: string | number;
  meta?: Record<string, unknown>;
}) {
  return safe(async () => {
    const db = getDb();
    if (!db) return;
    await db.insert(activityLogs).values({
      actorEmail: input.actorEmail ?? "system",
      action: input.action,
      entity: input.entity ?? "",
      entityId: String(input.entityId ?? ""),
      meta: input.meta,
    });
  }, undefined);
}

export async function getRecentActivity(limit = 10) {
  return safe(async () => {
    const db = getDb();
    if (!db) return [];
    return db
      .select()
      .from(activityLogs)
      .orderBy(desc(activityLogs.createdAt))
      .limit(limit);
  }, []);
}

export type DashboardStats = {
  totalEnquiries: number;
  newEnquiries: number;
  exportEnquiries: number;
  realEstateEnquiries: number;
  totalProperties: number;
  activeProjects: number;
};

export async function getDashboardStats(): Promise<DashboardStats> {
  return safe(async () => {
    const db = getDb();
    if (!db) {
      return {
        totalEnquiries: 0,
        newEnquiries: 0,
        exportEnquiries: 0,
        realEstateEnquiries: 0,
        totalProperties: 0,
        activeProjects: 0,
      };
    }
    const [totals] = await db
      .select({
        total: sql<number>`count(*)::int`,
        newCount: sql<number>`count(*) filter (where ${enquiries.status} = 'new')::int`,
        exportCount: sql<number>`count(*) filter (where ${enquiries.type} = 'export')::int`,
        realEstateCount: sql<number>`count(*) filter (where ${enquiries.type} in ('property','land','estate'))::int`,
      })
      .from(enquiries);
    const [propertyCount] = await db
      .select({ count: sql<number>`count(*)::int` })
      .from(properties);
    const [projectCount] = await db
      .select({ count: sql<number>`count(*)::int` })
      .from(projects)
      .where(eq(projects.published, true));
    return {
      totalEnquiries: totals?.total ?? 0,
      newEnquiries: totals?.newCount ?? 0,
      exportEnquiries: totals?.exportCount ?? 0,
      realEstateEnquiries: totals?.realEstateCount ?? 0,
      totalProperties: propertyCount?.count ?? 0,
      activeProjects: projectCount?.count ?? 0,
    };
  }, {
    totalEnquiries: 0,
    newEnquiries: 0,
    exportEnquiries: 0,
    realEstateEnquiries: 0,
    totalProperties: 0,
    activeProjects: 0,
  });
}

export async function getEnquiries(options?: {
  status?: string;
  type?: string;
  limit?: number;
}): Promise<Enquiry[]> {
  return safe(async () => {
    const db = getDb();
    if (!db) return [];
    const conditions = [];
    if (options?.status) {
      conditions.push(eq(enquiries.status, options.status as Enquiry["status"]));
    }
    if (options?.type) {
      conditions.push(eq(enquiries.type, options.type as Enquiry["type"]));
    }
    const query = db.select().from(enquiries);
    const rows = conditions.length
      ? await query
          .where(and(...conditions))
          .orderBy(desc(enquiries.createdAt))
          .limit(options?.limit ?? 200)
      : await query
          .orderBy(desc(enquiries.createdAt))
          .limit(options?.limit ?? 200);
    return rows;
  }, []);
}

export async function getEnquiryById(id: number): Promise<Enquiry | null> {
  return safe(async () => {
    const db = getDb();
    if (!db) return null;
    const [row] = await db
      .select()
      .from(enquiries)
      .where(eq(enquiries.id, id))
      .limit(1);
    return row ?? null;
  }, null);
}

export async function getAllProperties(): Promise<PropertyWithImages[]> {
  return safe(async () => {
    const db = getDb();
    if (!db) return [];
    const rows = await db.select().from(properties).orderBy(desc(properties.createdAt));
    return attachPropertyImages(rows);
  }, []);
}

export async function getPropertyById(
  id: number,
): Promise<PropertyWithImages | null> {
  return safe(async () => {
    const db = getDb();
    if (!db) return null;
    const [row] = await db
      .select()
      .from(properties)
      .where(eq(properties.id, id))
      .limit(1);
    if (!row) return null;
    const withImages = await attachPropertyImages([row]);
    return withImages[0] ?? null;
  }, null);
}

export async function getAllProjects(): Promise<ProjectWithImages[]> {
  return safe(async () => {
    const db = getDb();
    if (!db) return [];
    const rows = await db.select().from(projects).orderBy(desc(projects.createdAt));
    return attachProjectImages(rows);
  }, []);
}

export async function getProjectById(
  id: number,
): Promise<ProjectWithImages | null> {
  return safe(async () => {
    const db = getDb();
    if (!db) return null;
    const [row] = await db
      .select()
      .from(projects)
      .where(eq(projects.id, id))
      .limit(1);
    if (!row) return null;
    const withImages = await attachProjectImages([row]);
    return withImages[0] ?? null;
  }, null);
}

export async function getAllArticles(): Promise<Article[]> {
  return safe(async () => {
    const db = getDb();
    if (!db) return [];
    return db.select().from(articles).orderBy(desc(articles.createdAt));
  }, []);
}

export async function getArticleById(id: number): Promise<Article | null> {
  return safe(async () => {
    const db = getDb();
    if (!db) return null;
    const [row] = await db
      .select()
      .from(articles)
      .where(eq(articles.id, id))
      .limit(1);
    return row ?? null;
  }, null);
}
