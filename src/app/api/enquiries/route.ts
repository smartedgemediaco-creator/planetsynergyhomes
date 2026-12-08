import { NextResponse } from "next/server";
import { z } from "zod";
import { getDb } from "@/db";
import { enquiries } from "@/db/schema";
import {
  contactEnquirySchema,
  exportEnquirySchema,
  propertyEnquirySchema,
} from "@/lib/validation";
import { getPropertyById, getProjectById, logActivity } from "@/lib/data";
import { sendEnquiryNotifications } from "@/lib/email";
import { rateLimit } from "@/lib/rate-limit";

const formSchema = z.object({
  form: z.enum(["contact", "export", "property"]).default("contact"),
});

function clientIp(req: Request) {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]!.trim();
  return req.headers.get("x-real-ip") ?? "unknown";
}

export async function POST(req: Request) {
  const ip = clientIp(req);
  const limit = rateLimit(`enquiry:${ip}`, 5, 60_000);
  if (!limit.ok) {
    return NextResponse.json(
      {
        ok: false,
        message: "Too many submissions. Please try again shortly.",
      },
      { status: 429, headers: { "Retry-After": String(limit.retryAfter) } },
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid request." },
      { status: 400 },
    );
  }

  const formParsed = formSchema.safeParse(body);
  const form = formParsed.success ? formParsed.data.form : "contact";

  try {
    let record:
      | {
          type: "export" | "property" | "land" | "estate" | "general";
          fullName: string;
          email: string;
          phone: string;
          businessName?: string;
          product?: string;
          destinationCountry?: string;
          nepcRegistered?: string;
          propertyId?: number;
          projectId?: number;
          message?: string;
        }
      | undefined;

    if (form === "export") {
      const parsed = exportEnquirySchema.safeParse(body);
      if (!parsed.success) {
        return NextResponse.json(
          { ok: false, message: "Please check the form.", errors: parsed.error.flatten().fieldErrors },
          { status: 422 },
        );
      }
      const d = parsed.data;
      if (d.company_website) return NextResponse.json({ ok: true });
      record = {
        type: "export",
        fullName: d.fullName,
        email: d.email,
        phone: d.phone,
        businessName: d.businessName || undefined,
        product: d.product,
        destinationCountry: d.destinationCountry,
        nepcRegistered: d.nepcRegistered,
        message: d.message || undefined,
      };
    } else if (form === "property") {
      const parsed = propertyEnquirySchema.safeParse(body);
      if (!parsed.success) {
        return NextResponse.json(
          { ok: false, message: "Please check the form.", errors: parsed.error.flatten().fieldErrors },
          { status: 422 },
        );
      }
      const d = parsed.data;
      if (d.company_website) return NextResponse.json({ ok: true });
      record = {
        type: d.type,
        fullName: d.fullName,
        email: d.email,
        phone: d.phone,
        propertyId: d.propertyId,
        projectId: d.projectId,
        message: d.message,
      };
    } else {
      const parsed = contactEnquirySchema.safeParse(body);
      if (!parsed.success) {
        return NextResponse.json(
          { ok: false, message: "Please check the form.", errors: parsed.error.flatten().fieldErrors },
          { status: 422 },
        );
      }
      const d = parsed.data;
      if (d.company_website) return NextResponse.json({ ok: true });
      record = {
        type: d.type,
        fullName: d.fullName,
        email: d.email,
        phone: d.phone,
        propertyId: d.propertyId,
        projectId: d.projectId,
        message: d.message,
      };
    }

    if (!record) {
      return NextResponse.json(
        { ok: false, message: "Invalid request." },
        { status: 400 },
      );
    }

    const db = getDb();
    if (!db) {
      if (process.env.NODE_ENV === "production") {
        return NextResponse.json(
          {
            ok: false,
            message:
              "Enquiries are temporarily unavailable. Please contact us directly.",
          },
          { status: 503 },
        );
      }
      console.warn("[enquiries] DATABASE_URL not set — enquiry not persisted.", record.email);
    } else {
      await db.insert(enquiries).values({
        type: record.type,
        fullName: record.fullName,
        email: record.email,
        phone: record.phone,
        businessName: record.businessName,
        product: record.product,
        destinationCountry: record.destinationCountry,
        nepcRegistered: record.nepcRegistered,
        propertyId: record.propertyId,
        projectId: record.projectId,
        message: record.message ?? "",
      });
      await logActivity({
        action: "enquiry.created",
        entity: "enquiry",
        meta: { type: record.type, email: record.email },
      });
    }

    const [property, project] = await Promise.all([
      record.propertyId ? getPropertyById(record.propertyId) : Promise.resolve(null),
      record.projectId ? getProjectById(record.projectId) : Promise.resolve(null),
    ]);

    await sendEnquiryNotifications({
      fullName: record.fullName,
      email: record.email,
      phone: record.phone,
      type: record.type,
      businessName: record.businessName,
      product: record.product,
      destinationCountry: record.destinationCountry,
      nepcRegistered: record.nepcRegistered,
      message: record.message,
      propertyTitle: property?.title ?? null,
      projectName: project?.name ?? null,
    });

    return NextResponse.json({ ok: true, message: "Enquiry received." });
  } catch (error) {
    console.error("[enquiries] failed", error);
    return NextResponse.json(
      {
        ok: false,
        message: "Something went wrong. Please try again or contact us directly.",
      },
      { status: 500 },
    );
  }
}
