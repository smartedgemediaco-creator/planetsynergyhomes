import { config } from "dotenv";
import bcrypt from "bcryptjs";
import { eq, sql } from "drizzle-orm";
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./schema";

config({ path: ".env.local" });
config();

async function main() {
  const url = process.env.DATABASE_URL_UNPOOLED ?? process.env.DATABASE_URL;
  if (!url) {
    console.error(
      "DATABASE_URL is not set. Add it to .env.local before running the seed.",
    );
    process.exit(1);
  }

  const db = drizzle(neon(url), { schema });

  const adminEmail = (process.env.ADMIN_EMAIL ?? "admin@planetsynergy.ng")
    .toLowerCase()
    .trim();
  const adminPassword = process.env.ADMIN_PASSWORD ?? "ChangeMe123!";
  const adminName = process.env.ADMIN_NAME ?? "Administrator";

  const [existingAdmin] = await db
    .select({ id: schema.adminUsers.id })
    .from(schema.adminUsers)
    .where(eq(schema.adminUsers.email, adminEmail))
    .limit(1);

  if (!existingAdmin) {
    await db.insert(schema.adminUsers).values({
      email: adminEmail,
      name: adminName,
      passwordHash: await bcrypt.hash(adminPassword, 12),
      role: "admin",
    });
    console.log(`Created admin account: ${adminEmail}`);
  } else {
    console.log(`Admin account already exists: ${adminEmail}`);
  }

  const defaults: Record<string, string> = {
    contact_phone: process.env.NEXT_PUBLIC_CONTACT_PHONE ?? "",
    contact_email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
    whatsapp_number: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "",
    contact_address: process.env.NEXT_PUBLIC_CONTACT_ADDRESS ?? "",
    business_hours: "Monday – Friday, 9:00am – 5:00pm",
    facebook_url: "",
    instagram_url: "",
    linkedin_url: "",
    twitter_url: "",
  };

  for (const [key, value] of Object.entries(defaults)) {
    await db
      .insert(schema.siteSettings)
      .values({ key, value })
      .onConflictDoNothing({ target: schema.siteSettings.key });
  }
  console.log("Site settings prepared.");

  const [articleCount] = await db
    .select({ count: sql<number>`count(*)::int` })
    .from(schema.articles);

  if ((articleCount?.count ?? 0) === 0) {
    const now = new Date();
    await db.insert(schema.articles).values([
      {
        title: "A Practical Introduction to Export Documentation",
        slug: "practical-introduction-export-documentation",
        category: "Export Documentation",
        author: "Planet Synergy Homes",
        excerpt:
          "A plain-language overview of the documents commonly used in export, and why the requirements differ from one shipment to the next.",
        coverImage:
          "https://upload.wikimedia.org/wikipedia/commons/thumb/7/73/Apapa_port.lagos.jpg/1920px-Apapa_port.lagos.jpg",
        published: true,
        publishedAt: now,
        content: `Export documentation is one of the most important parts of an international transaction. The right documents support the shipment, satisfy regulators and help ensure that payment and delivery can proceed as planned.

## Common export documents

- Commercial Invoice — describes the goods, their value and the parties involved.
- Packing List — sets out the goods, packaging and quantities.
- Certificate of Origin — confirms where the goods were produced.
- Nigeria Export Proceeds (NXP) Form — used in relation to export proceeds.
- Bill of Lading or Air Waybill — the carrier's transport document.

## Requirements vary

Not every shipment requires every document. The exact requirements depend on the product, the destination country and the nature of the transaction.

> Documentation should always be confirmed for your specific product and destination before shipment.

If you are preparing to export, our team can help you understand the requirements and organise your documents.`,
      },
      {
        title: "Understanding NEPC Export Registration",
        slug: "understanding-nepc-export-registration",
        category: "Export Opportunities",
        author: "Planet Synergy Homes",
        excerpt:
          "An overview of the Nigerian Export Promotion Council registration process and how exporters can prepare.",
        coverImage:
          "https://upload.wikimedia.org/wikipedia/commons/6/64/STS_crane_Lekki_Port2.jpg",
        published: true,
        publishedAt: now,
        content: `Nigerian exporters generally need registration with the Nigerian Export Promotion Council (NEPC). The Exporter's Certificate is issued by the NEPC.

## Preparing to register

- Confirm the business information you will need to provide.
- Understand the product you intend to export.
- Gather the supporting documents that apply to your situation.
- Follow up on your application and respond promptly to requests.

## How we assist

Planet Synergy Homes supports clients with understanding the requirements, preparing documents and following up on applications. We are not a government authority and do not issue certificates.

Requirements can change, so always confirm the current process with the NEPC or a qualified adviser.`,
      },
      {
        title: "A Buyer's Checklist for Land Acquisition",
        slug: "buyers-checklist-land-acquisition",
        category: "Property Acquisition",
        author: "Planet Synergy Homes",
        excerpt:
          "Key questions to ask before acquiring land, from title documentation to access and development considerations.",
        coverImage:
          "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ad/Abuja_Model_City.jpg/1920px-Abuja_Model_City.jpg",
        published: true,
        publishedAt: now,
        content: `Acquiring land is a significant decision. Careful checks at the beginning can help you avoid costly issues later.

## Questions to ask

- What is the title and documentation status of the land?
- Is the land free from disputes or encumbrances?
- What is the access like, and what infrastructure is planned?
- What is the zoning or land-use classification?
- Are there development restrictions or setbacks to consider?

## Do your due diligence

Always verify documentation through qualified professionals and the relevant authorities. A clear process and proper checks help protect your investment.

> This article is general guidance and is not legal advice.

Our team can help you explore land opportunities and understand the next steps in acquisition.`,
      },
    ]);
    console.log("Sample insight articles created (educational content).");
  }

  console.log("\nSeed complete.");
  console.log(`Admin sign-in: ${adminEmail}`);
  console.log("Use the password from ADMIN_PASSWORD, then change it in Settings.");
}

main().catch((error) => {
  console.error("Seed failed:", error);
  process.exit(1);
});
