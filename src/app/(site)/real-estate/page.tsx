import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Home,
  LandPlot,
  MapPin,
  Store,
  TrendingUp,
} from "lucide-react";
import { Container, Section } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ButtonLink } from "@/components/ui/button";
import { PageHero } from "@/components/site/page-hero";
import { CtaBand } from "@/components/site/cta-band";
import { PropertyCard } from "@/components/site/cards";
import { getPublishedProperties, getSiteSettings } from "@/lib/data";
import { propertyStatuses, propertyTypes } from "@/lib/site";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Real Estate",
  description:
    "Explore land acquisition, property sales, estate development and real estate investment opportunities with Planet Synergy Homes.",
  alternates: { canonical: "/real-estate" },
};

export const dynamic = "force-dynamic";

const services = [
  {
    icon: LandPlot,
    title: "Land Acquisition & Sales",
    body: "Residential, commercial and investment land, including available plots within developments.",
    points: ["Residential land", "Commercial land", "Investment land", "Plots within developments"],
  },
  {
    icon: Home,
    title: "Property Sales",
    body: "Residential houses, apartments, completed buildings and commercial or investment properties.",
    points: ["Residential houses", "Apartments", "Completed buildings", "Commercial properties"],
  },
  {
    icon: Building2,
    title: "Estate Development",
    body: "Our estate development activities, from upcoming and ongoing developments to completed estates.",
    points: ["Upcoming developments", "Ongoing developments", "Completed estates", "Available plots & houses"],
  },
  {
    icon: Store,
    title: "Property Development",
    body: "Involvement in property development, from planning and development through construction and sales, where applicable.",
    points: ["Planning", "Development", "Construction", "Sales"],
  },
  {
    icon: TrendingUp,
    title: "Real Estate Investment",
    body: "Property investment opportunities for individuals and investors seeking to participate in real estate.",
    points: ["Investment property", "Land investment", "Development participation", "Long-term opportunity"],
  },
];

export default async function RealEstatePage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string; status?: string }>;
}) {
  const params = await searchParams;
  const [properties, settings] = await Promise.all([
    getPublishedProperties({
      type: params.type,
      status: params.status,
    }),
    getSiteSettings(),
  ]);

  const buildFilterHref = (next: { type?: string; status?: string }) => {
    const query = new URLSearchParams();
    const type = next.type ?? params.type;
    const status = next.status ?? params.status;
    if (type) query.set("type", type);
    if (status) query.set("status", status);
    const qs = query.toString();
    return qs ? `/real-estate?${qs}` : "/real-estate";
  };

  return (
    <>
      <PageHero
        eyebrow="Real Estate & Property Development"
        title="Own, develop and invest with confidence."
        description="Planet Synergy Homes focuses on property ownership, acquisition, sales, investment and development — creating and facilitating opportunities in real estate."
        crumbs={[{ label: "Real Estate" }]}
        image="https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/Lagos-Nigeria-Eko-Atlantic-IMG_7308.jpg/1920px-Lagos-Nigeria-Eko-Atlantic-IMG_7308.jpg"
      />

      {/* Services */}
      <Section className="bg-white">
        <Container>
          <SectionHeading
            eyebrow="Our real estate services"
            title="Opportunities in land, property and development."
            description="We work with individuals and investors across acquisition, sales, development and investment — with a focus on ownership and long-term value."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, i) => (
              <div
                key={service.title}
                className={cn(
                  "group border border-line bg-white p-7 transition-colors hover:border-brand-blue",
                  i === 0 && "lg:row-span-1",
                )}
              >
                <div className="flex items-center justify-between border-b border-line pb-4">
                  <span className="font-display text-2xl text-gold">
                    0{i + 1}
                  </span>
                  <service.icon className="h-5 w-5 text-brand-blue/60" />
                </div>
                <h3 className="mt-6 font-display text-xl font-medium text-navy">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-[0.92rem] leading-relaxed text-ink/70">
                  {service.body}
                </p>
                <ul className="mt-4 space-y-1.5">
                  {service.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-center gap-2 text-[0.82rem] text-ink/60"
                    >
                      <span className="h-1 w-1 rounded-full bg-gold" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="relative hidden overflow-hidden rounded-xl2 bg-navy p-7 text-white lg:block">
              <Image
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/6/61/Civic_Towers%2C_Victoria_Island.jpg/1920px-Civic_Towers%2C_Victoria_Island.jpg"
                alt=""
                fill
                sizes="33vw"
                className="object-cover opacity-25"
              />
              <div className="relative flex h-full flex-col justify-between">
                <p className="font-display text-2xl">
                  Looking for a specific opportunity?
                </p>
                <div>
                  <p className="text-sm text-white/60">
                     Tell us what you&apos;re looking for and we&apos;ll help you
                     explore what&apos;s available.
                  </p>
                  <ButtonLink href="/contact" variant="gold" size="sm" className="mt-4">
                    Make an enquiry <ArrowRight className="h-4 w-4" />
                  </ButtonLink>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Listings */}
      <Section className="bg-mist" id="properties">
        <Container>
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="Property listings"
              title="Available properties & land."
              description="Browse current property opportunities. Listings are managed by our team and updated as availability changes."
            />
            <ButtonLink href="/contact" variant="ghost">
              Enquire about a property <ArrowRight className="h-4 w-4" />
            </ButtonLink>
          </div>

          {/* Filters */}
          <div className="mt-8 space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-1 text-xs font-bold uppercase tracking-wider text-ink/45">
                Type
              </span>
              <FilterPill href={buildFilterHref({ type: undefined })} active={!params.type}>
                All
              </FilterPill>
              {propertyTypes.map((type) => (
                <FilterPill
                  key={type.value}
                  href={buildFilterHref({ type: type.value })}
                  active={params.type === type.value}
                >
                  {type.label}
                </FilterPill>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-1 text-xs font-bold uppercase tracking-wider text-ink/45">
                Status
              </span>
              <FilterPill href={buildFilterHref({ status: undefined })} active={!params.status}>
                All
              </FilterPill>
              {propertyStatuses.map((status) => (
                <FilterPill
                  key={status.value}
                  href={buildFilterHref({ status: status.value })}
                  active={params.status === status.value}
                >
                  {status.label}
                </FilterPill>
              ))}
            </div>
          </div>

          {properties.length ? (
            <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
              {properties.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          ) : (
            <div className="mt-10 overflow-hidden rounded-xl2 border border-dashed border-line bg-white">
              <div className="grid items-center gap-8 p-8 md:grid-cols-[1.2fr_1fr] md:p-12">
                <div>
                  <span className="inline-flex h-12 w-12 items-center justify-center border border-line bg-mist text-brand-blue">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 font-display text-2xl text-navy">
                    {params.type || params.status
                      ? "No properties match this filter."
                      : "Property listings are on the way."}
                  </h3>
                  <p className="mt-3 max-w-md text-[0.95rem] leading-relaxed text-ink/70">
                    {params.type || params.status
                      ? "Try a different property type or status, or contact us to discuss available opportunities."
                      : "Our team is preparing verified property and land listings. Please contact us to discuss current opportunities."}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <ButtonLink href="/contact" variant="primary">
                      Contact our team <ArrowRight className="h-4 w-4" />
                    </ButtonLink>
                    {params.type || params.status ? (
                      <ButtonLink href="/real-estate" variant="ghost">
                        Clear filters
                      </ButtonLink>
                    ) : null}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { icon: LandPlot, label: "Land" },
                    { icon: Home, label: "Houses" },
                    { icon: Building2, label: "Apartments" },
                    { icon: Store, label: "Commercial" },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="rounded-xl border border-line bg-mist/50 p-4 text-center"
                    >
                      <item.icon className="mx-auto h-5 w-5 text-brand-blue" />
                      <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-navy/70">
                        {item.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          <div className="mt-8 flex items-start gap-2.5 rounded-xl border border-line bg-white p-4 text-xs leading-relaxed text-ink/55">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
            Planet Synergy Homes focuses on property ownership, acquisition,
            sales and development. We do not offer rental or property-letting
            listings.
          </div>
        </Container>
      </Section>

      <CtaBand
        title="Let's find the right property opportunity."
        description="Whether you are acquiring land, buying a home or exploring development, our team can help you understand what's available."
        whatsapp={settings.whatsappNumber}
      />
    </>
  );
}

function FilterPill({
  href,
  active,
  children,
}: {
  href: string;
  active?: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "border px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.08em] transition-colors",
        active
          ? "border-brand-blue bg-brand-blue text-white"
          : "border-line bg-white text-navy/70 hover:border-brand-blue hover:text-brand-blue",
      )}
    >
      {children}
    </Link>
  );
}
