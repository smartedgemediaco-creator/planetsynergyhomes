import { z } from "zod";

const name = z
  .string()
  .trim()
  .min(2, "Please enter your full name.")
  .max(120);

const email = z
  .string()
  .trim()
  .min(1, "Please enter your email address.")
  .email("Please enter a valid email address.");

const phone = z
  .string()
  .trim()
  .min(7, "Please enter a valid phone number.")
  .max(30);

const optionalText = (max = 2000) =>
  z.string().trim().max(max).optional().or(z.literal(""));

const honeypot = z.string().max(0).optional().or(z.literal(""));

const base = {
  fullName: name,
  email,
  phone,
  company_website: honeypot,
};

export const contactEnquirySchema = z.object({
  ...base,
  type: z.enum(["export", "property", "land", "estate", "general"]),
  message: z
    .string()
    .trim()
    .min(10, "Please tell us a little more (at least 10 characters).")
    .max(4000),
  propertyId: z.coerce.number().int().positive().optional(),
  projectId: z.coerce.number().int().positive().optional(),
});

export const exportEnquirySchema = z.object({
  ...base,
  type: z.literal("export").default("export"),
  businessName: z.string().trim().max(160).optional().or(z.literal("")),
  product: z
    .string()
    .trim()
    .min(2, "Please tell us the product you intend to export.")
    .max(300),
  destinationCountry: z
    .string()
    .trim()
    .min(2, "Please enter the destination country.")
    .max(120),
  nepcRegistered: z.enum(["yes", "no", "not-sure"]).default("not-sure"),
  message: optionalText(4000),
});

export const propertyEnquirySchema = z.object({
  ...base,
  type: z.enum(["property", "land", "estate"]).default("property"),
  propertyId: z.coerce.number().int().positive().optional(),
  projectId: z.coerce.number().int().positive().optional(),
  message: z
    .string()
    .trim()
    .min(5, "Please add a short message.")
    .max(4000),
});

export const enquirySchema = z.union([
  contactEnquirySchema,
  exportEnquirySchema,
  propertyEnquirySchema,
]);

export type EnquiryInput = z.infer<typeof contactEnquirySchema>;

export const loginSchema = z.object({
  email: z.string().trim().email("Enter a valid email address."),
  password: z.string().min(1, "Enter your password."),
});

const listFromText = (value: string) =>
  value
    .split(/[\n,]/)
    .map((v) => v.trim())
    .filter(Boolean);

export const propertyFormSchema = z.object({
  title: z.string().trim().min(2).max(200),
  slug: z.string().trim().min(2).max(200),
  type: z.enum(["land", "house", "apartment", "commercial", "estate-plot"]),
  status: z.enum(["available", "under-offer", "sold", "unavailable"]),
  location: z.string().trim().min(2).max(200),
  price: z.string().trim().optional().or(z.literal("")),
  priceOnRequest: z.coerce.boolean().optional(),
  description: z.string().trim().max(8000).optional().or(z.literal("")),
  features: z.string().optional().or(z.literal("")),
  images: z.string().optional().or(z.literal("")),
  featured: z.coerce.boolean().optional(),
  published: z.coerce.boolean().optional(),
});

export const projectFormSchema = z.object({
  name: z.string().trim().min(2).max(200),
  slug: z.string().trim().min(2).max(200),
  location: z.string().trim().min(2).max(200),
  status: z.enum(["upcoming", "in-progress", "completed"]),
  overview: z.string().trim().max(2000).optional().or(z.literal("")),
  description: z.string().trim().max(8000).optional().or(z.literal("")),
  features: z.string().optional().or(z.literal("")),
  facilities: z.string().optional().or(z.literal("")),
  propertyTypes: z.string().optional().or(z.literal("")),
  images: z.string().optional().or(z.literal("")),
  featured: z.coerce.boolean().optional(),
  published: z.coerce.boolean().optional(),
});

export const articleFormSchema = z.object({
  title: z.string().trim().min(2).max(220),
  slug: z.string().trim().min(2).max(220),
  category: z.string().trim().min(2).max(120),
  excerpt: z.string().trim().max(600).optional().or(z.literal("")),
  content: z.string().trim().max(50000).optional().or(z.literal("")),
  coverImage: z.string().trim().max(1000).optional().or(z.literal("")),
  author: z.string().trim().max(120).optional().or(z.literal("")),
  published: z.coerce.boolean().optional(),
});

export function parseList(value: string | undefined | null): string[] {
  if (!value) return [];
  return listFromText(value);
}
