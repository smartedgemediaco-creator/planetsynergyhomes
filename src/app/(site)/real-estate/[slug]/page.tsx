import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  MapPin,
  MessageCircle,
  Phone,
  Tag,
} from "lucide-react";
import { Container, Section } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ButtonLink } from "@/components/ui/button";
import { Gallery } from "@/components/site/gallery";
import { PropertyCard } from "@/components/site/cards";
import { EnquiryForm } from "@/components/forms/enquiry-form";
import {
  getPropertyBySlug,
  getRelatedProperties,
  getSiteSettings,
} from "@/lib/data";
import {
  propertyStatusLabels,
  propertyTypeLabels,
  whatsappLink,
  siteConfig,
} from "@/lib/site";
import { formatPrice, truncate } from "@/lib/utils";
import { cn } from "@/lib/utils";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const property = await getPropertyBySlug(slug);
  if (!property) return { title: "Property not found" };
  const description = truncate(
    property.description ||
      `Property opportunity in ${property.location} from Planet Synergy Homes.`,
    160,
  );
  return {
    title: property.title,
    description,
    alternates: { canonical: `/real-estate/${property.slug}` },
    openGraph: {
      title: property.title,
      description,
      images: property.images[0]?.url
        ? [{ url: property.images[0].url }]
        : undefined,
    },
  };
}

const statusStyles: Record<string, string> = {
  available: "bg-emerald-500 text-white",
  "under-offer": "bg-gold text-navy",
  sold: "bg-rose-600 text-white",
  unavailable: "bg-navy text-white",
};

export default async function PropertyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const property = await getPropertyBySlug(slug);
  if (!property) notFound();

  const [related, settings] = await Promise.all([
    getRelatedProperties(property),
    getSiteSettings(),
  ]);

  const enquiryType =
    property.type === "land"
      ? "land"
      : property.type === "estate-plot"
        ? "estate"
        : "property";

  const wa = settings.whatsappNumber
    ? whatsappLink(
        settings.whatsappNumber,
        `Hello Planet Synergy Homes, I am interested in ${property.title} in ${property.location}. Please share more details.`,
      )
    : null;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: property.title,
    description: truncate(property.description || property.title, 300),
    category: propertyTypeLabels[property.type],
    image: property.images.map((i) => i.url),
    brand: { "@type": "Brand", name: siteConfig.name },
    ...(property.price && !property.priceOnRequest
      ? {
          offers: {
            "@type": "Offer",
            price: property.price,
            priceCurrency: "NGN",
            availability:
              property.status === "available"
                ? "https://schema.org/InStock"
                : "https://schema.org/OutOfStock",
          },
        }
      : {}),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="border-b border-line bg-mist">
        <Container className="flex flex-wrap items-center gap-2 py-4 text-xs text-ink/55">
          <Link href="/" className="hover:text-brand-blue">
            Home
          </Link>
          <span>/</span>
          <Link href="/real-estate" className="hover:text-brand-blue">
            Real Estate
          </Link>
          <span>/</span>
          <span className="text-navy">{property.title}</span>
        </Container>
      </div>

      <Section className="bg-white">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1.55fr_1fr]">
            <div>
              <Gallery
                images={property.images.map((i) => ({ url: i.url, alt: i.alt }))}
                alt={property.title}
              />
            </div>
            <div>
              <div className="lg:sticky lg:top-28">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="bg-mist px-3 py-1 text-[0.68rem] font-bold uppercase tracking-wider text-navy">
                    {propertyTypeLabels[property.type] ?? property.type}
                  </span>
                  <span
                    className={cn(
                      "px-3 py-1 text-[0.68rem] font-bold uppercase tracking-wider",
                      statusStyles[property.status] ?? "bg-navy text-white",
                    )}
                  >
                    {propertyStatusLabels[property.status] ?? property.status}
                  </span>
                </div>
                <h1 className="mt-4 font-display text-3xl leading-tight text-navy md:text-4xl">
                  {property.title}
                </h1>
                <p className="mt-3 flex items-center gap-2 text-sm text-ink/65">
                  <MapPin className="h-4 w-4 text-gold" />
                  {property.location}
                </p>
                <p className="mt-5 flex items-center gap-2 text-2xl font-bold text-brand-blue">
                  <Tag className="h-5 w-5" />
                  {property.priceOnRequest
                    ? "Price on request"
                    : formatPrice(property.price)}
                </p>

                <div className="mt-6 flex flex-col gap-3">
                  <ButtonLink href="#enquire" variant="primary" size="lg">
                    Enquire about this property
                    <ArrowRight className="h-4 w-4" />
                  </ButtonLink>
                  {wa ? (
                    <ButtonLink href={wa} variant="ghost" size="lg" external>
                      <MessageCircle className="h-4 w-4 text-[#1f9d55]" />
                      WhatsApp about this property
                    </ButtonLink>
                  ) : null}
                  {settings.contactPhone ? (
                    <a
                      href={`tel:${settings.contactPhone.replace(/\s+/g, "")}`}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-navy/70 transition-colors hover:text-brand-blue"
                    >
                      <Phone className="h-4 w-4" /> {settings.contactPhone}
                    </a>
                  ) : null}
                </div>

                {property.features.length ? (
                  <div className="mt-7 rounded-xl2 border border-line bg-mist/50 p-5">
                    <h2 className="text-sm font-bold uppercase tracking-wider text-navy">
                      Features
                    </h2>
                    <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                      {property.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2 text-sm text-ink/70"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </div>
            </div>
          </div>

          <div className="mt-14 grid gap-12 lg:grid-cols-[1.55fr_1fr]">
            <div>
              <h2 className="font-display text-2xl text-navy">
                Property overview
              </h2>
              <div className="mt-4 space-y-4 text-[0.98rem] leading-relaxed text-ink/75">
                {property.description ? (
                  property.description.split("\n").map((para, i) =>
                    para.trim() ? <p key={i}>{para}</p> : null,
                  )
                ) : (
                  <p>
                    For a full overview of this property, including
                    documentation, inspection and availability, please contact
                    our team.
                  </p>
                )}
              </div>
              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                <Detail label="Property type" value={propertyTypeLabels[property.type]} />
                <Detail label="Location" value={property.location} />
                <Detail
                  label="Availability"
                  value={propertyStatusLabels[property.status]}
                />
              </div>
            </div>
            <div id="enquire" className="rounded-xl2 border border-line bg-white p-6 shadow-card md:p-8">
              <h2 className="font-display text-2xl text-navy">
                Enquire about this property
              </h2>
              <p className="mt-2 text-sm text-ink/65">
                Send us a message and our team will get back to you.
              </p>
              <div className="mt-5">
                <EnquiryForm
                  kind="property"
                  propertyId={property.id}
                  propertyLabel={`${property.title} — ${property.location}`}
                  defaultType={enquiryType}
                  compact
                  defaultMessage={`I would like more information about ${property.title} in ${property.location}.`}
                />
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {related.length ? (
        <Section className="bg-mist">
          <Container>
            <div className="flex items-end justify-between gap-4">
              <SectionHeading
                eyebrow="Related properties"
                title="Other opportunities you may like."
              />
              <Link
                href="/real-estate"
                className="hidden items-center gap-2 text-sm font-semibold text-brand-blue hover:text-navy sm:inline-flex"
              >
                All properties <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <PropertyCard key={item.id} property={item} />
              ))}
            </div>
            <Link
              href="/real-estate"
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-brand-blue hover:text-navy"
            >
              <ArrowLeft className="h-4 w-4" /> Back to all properties
            </Link>
          </Container>
        </Section>
      ) : null}
    </>
  );
}

function Detail({ label, value }: { label: string; value?: string }) {
  return (
    <div className="rounded-xl border border-line bg-mist/40 p-4">
      <p className="text-[0.68rem] font-bold uppercase tracking-wider text-ink/45">
        {label}
      </p>
      <p className="mt-1 text-sm font-semibold text-navy">{value}</p>
    </div>
  );
}
