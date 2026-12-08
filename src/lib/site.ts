export const siteConfig = {
  name: "Planet Synergy Homes",
  shortName: "Planet Synergy",
  tagline: "Building Opportunities. Creating Possibilities.",
  descriptor: "International Trade • Real Estate • Development",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://planetsynergy.ng",
  description:
    "Planet Synergy Homes connects people and businesses with opportunities across international trade, export services, property acquisition and real estate development.",
  contact: {
    phone: process.env.NEXT_PUBLIC_CONTACT_PHONE ?? "",
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
    whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "",
    address: process.env.NEXT_PUBLIC_CONTACT_ADDRESS ?? "",
  },
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/export-services", label: "Export Services" },
  { href: "/real-estate", label: "Real Estate" },
  { href: "/projects", label: "Our Projects" },
  { href: "/insights", label: "Insights" },
  { href: "/contact", label: "Contact Us" },
];

export const footerLinks = {
  company: [
    { href: "/about", label: "About Us" },
    { href: "/projects", label: "Our Projects" },
    { href: "/insights", label: "Insights" },
    { href: "/contact", label: "Contact Us" },
  ],
  services: [
    { href: "/export-services", label: "Export Services" },
    { href: "/real-estate", label: "Property Sales" },
    { href: "/projects", label: "Estate Development" },
    { href: "/real-estate", label: "Land Acquisition" },
  ],
};

export const enquiryTypes = [
  { value: "export", label: "Export Services" },
  { value: "property", label: "Property Purchase" },
  { value: "land", label: "Land Acquisition" },
  { value: "estate", label: "Estate Development" },
  { value: "general", label: "General Enquiry" },
] as const;

export type EnquiryType = (typeof enquiryTypes)[number]["value"];

export const propertyTypes = [
  { value: "land", label: "Land" },
  { value: "house", label: "Residential House" },
  { value: "apartment", label: "Apartment" },
  { value: "commercial", label: "Commercial Property" },
  { value: "estate-plot", label: "Estate Plot" },
] as const;

export const propertyTypeLabels: Record<string, string> = Object.fromEntries(
  propertyTypes.map((t) => [t.value, t.label]),
);

export const propertyStatuses = [
  { value: "available", label: "Available" },
  { value: "under-offer", label: "Under Offer" },
  { value: "sold", label: "Sold" },
  { value: "unavailable", label: "Unavailable" },
] as const;

export const propertyStatusLabels: Record<string, string> = Object.fromEntries(
  propertyStatuses.map((t) => [t.value, t.label]),
);

export const projectStatuses = [
  { value: "upcoming", label: "Upcoming" },
  { value: "in-progress", label: "In Progress" },
  { value: "completed", label: "Completed" },
] as const;

export const projectStatusLabels: Record<string, string> = Object.fromEntries(
  projectStatuses.map((t) => [t.value, t.label]),
);

export const enquiryStatuses = [
  { value: "new", label: "New" },
  { value: "contacted", label: "Contacted" },
  { value: "in-progress", label: "In Progress" },
  { value: "completed", label: "Completed" },
  { value: "closed", label: "Closed" },
] as const;

export const enquiryStatusLabels: Record<string, string> = Object.fromEntries(
  enquiryStatuses.map((t) => [t.value, t.label]),
);

export const articleCategories = [
  "Export Opportunities",
  "Export Documentation",
  "International Trade",
  "Real Estate Investment",
  "Property Acquisition",
  "Estate Development",
];

export const whatsappMessages = {
  general:
    "Hello Planet Synergy Homes, I would like to make an enquiry about your services.",
  export:
    "Hello Planet Synergy Homes, I would like to enquire about your export services.",
  realEstate:
    "Hello Planet Synergy Homes, I am interested in your real estate opportunities.",
};

export function whatsappLink(number: string, message: string) {
  const digits = (number || "").replace(/[^\d]/g, "");
  if (!digits) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
