import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Compass,
  Eye,
  Globe2,
  Handshake,
  HeartHandshake,
  ShieldCheck,
  Target,
  TrendingUp,
} from "lucide-react";
import { Container, Section } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ButtonLink } from "@/components/ui/button";
import { PageHero } from "@/components/site/page-hero";
import { CtaBand } from "@/components/site/cta-band";
import { getSiteSettings } from "@/lib/data";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Planet Synergy Homes — a company operating across international trade and real estate, connecting people and businesses with opportunities for growth.",
  alternates: { canonical: "/about" },
};

export const dynamic = "force-dynamic";

const values = [
  {
    icon: ShieldCheck,
    title: "Integrity",
    body: "We approach every engagement honestly, responsibly and with respect for the people and businesses we serve.",
  },
  {
    icon: Handshake,
    title: "Professionalism",
    body: "Clear communication, careful preparation and attention to the details that move an opportunity forward.",
  },
  {
    icon: Globe2,
    title: "International outlook",
    body: "An understanding of cross-border trade and the standards required to operate beyond local markets.",
  },
  {
    icon: TrendingUp,
    title: "Growth",
    body: "A focus on creating and facilitating opportunities that support long-term value for our clients.",
  },
  {
    icon: HeartHandshake,
    title: "Client focus",
    body: "We listen first, then guide — supporting clients through the requirements and decisions that matter.",
  },
  {
    icon: Compass,
    title: "Clarity",
    body: "We explain requirements, options and next steps so clients can make informed decisions with confidence.",
  },
];

export default async function AboutPage() {
  const settings = await getSiteSettings();

  return (
    <>
      <PageHero
        eyebrow="About us"
        title="A company built around opportunity."
        description="Planet Synergy Homes operates across international trade and real estate, helping individuals and businesses access opportunities through export assistance, property acquisition and development."
        crumbs={[{ label: "About Us" }]}
        image="https://upload.wikimedia.org/wikipedia/commons/thumb/f/fc/Heirs_Place%2C_Heirs_Holdings_Head_office%2C_Ikoyi%2C_Lagos.jpg/1920px-Heirs_Place%2C_Heirs_Holdings_Head_office%2C_Ikoyi%2C_Lagos.jpg"
      />

      {/* Introduction / Who we are */}
      <Section className="bg-white">
        <Container>
          <div className="grid gap-14 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <SectionHeading
                eyebrow="Company introduction"
                title="Opportunities across borders. Foundations for the future."
              />
              <div className="mt-6 space-y-5 text-[0.98rem] leading-relaxed text-ink/75">
                <p>
                  Planet Synergy Homes is a company operating across two major
                  business divisions: International Trade &amp; Export Services,
                  and Real Estate &amp; Property Development.
                </p>
                <p>
                  We work with individuals, businesses and investors who are
                  exploring opportunities beyond their immediate market — from
                  understanding export requirements and documentation to
                  acquiring property and participating in estate development.
                </p>
                <p>
                  Our role is to provide clear guidance and practical support,
                  helping clients navigate the requirements and decisions that
                  stand between an opportunity and a meaningful outcome.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href="/export-services" variant="primary">
                  Export services <ArrowRight className="h-4 w-4" />
                </ButtonLink>
                <ButtonLink href="/real-estate" variant="ghost">
                  Real estate
                </ButtonLink>
              </div>
            </div>
            <div className="relative">
              <div
                aria-hidden
                className="absolute -right-3 -top-3 h-full w-full border border-gold/50"
              />
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src="https://upload.wikimedia.org/wikipedia/commons/thumb/d/dc/Building-in-victoria-island-lagos.jpg/1920px-Building-in-victoria-island-lagos.jpg"
                  alt="Modern building in Victoria Island, Lagos"
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover"
                />
              </div>
              <span className="absolute bottom-4 left-4 bg-paper/90 px-3 py-1.5 text-[0.56rem] font-semibold uppercase tracking-[0.18em] text-navy backdrop-blur">
                Nigeria
              </span>
            </div>
          </div>
        </Container>
      </Section>

      {/* Mission & Vision */}
      <Section className="bg-mist">
        <Container>
          <div className="grid gap-px border border-line bg-line md:grid-cols-2">
            <div className="bg-white p-8 md:p-12">
              <div className="flex items-center justify-between border-b border-line pb-4">
                <span className="text-[0.6rem] font-semibold uppercase tracking-[0.22em] text-gold">
                  01 / Mission
                </span>
                <Target className="h-4 w-4 text-brand-blue/60" />
              </div>
              <h2 className="mt-8 font-display text-[2rem] font-medium text-navy">
                Our mission
              </h2>
              <p className="mt-4 text-[0.96rem] leading-[1.85] text-ink/70">
                {settings.aboutMission}
              </p>
            </div>
            <div className="bg-white p-8 md:p-12">
              <div className="flex items-center justify-between border-b border-line pb-4">
                <span className="text-[0.6rem] font-semibold uppercase tracking-[0.22em] text-gold">
                  02 / Vision
                </span>
                <Eye className="h-4 w-4 text-brand-blue/60" />
              </div>
              <h2 className="mt-8 font-display text-[2rem] font-medium text-navy">
                Our vision
              </h2>
              <p className="mt-4 text-[0.96rem] leading-[1.85] text-ink/70">
                {settings.aboutVision}
              </p>
            </div>
          </div>
        </Container>
      </Section>

      {/* Values */}
      <Section className="bg-white">
        <Container>
          <SectionHeading
            eyebrow="Our values"
            title="The principles behind our work."
            description="Our values guide how we engage with clients, partners and the opportunities we help bring forward."
          />
          <div className="mt-12 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {values.map((value, i) => (
              <div key={value.title} className="group bg-white p-7 md:p-8">
                <div className="flex items-baseline justify-between border-b border-line pb-4">
                  <span className="font-display text-2xl text-gold">
                    0{i + 1}
                  </span>
                  <value.icon className="h-4 w-4 text-brand-blue/50" />
                </div>
                <h3 className="mt-6 font-display text-xl font-medium text-navy">
                  {value.title}
                </h3>
                <p className="mt-2 text-[0.9rem] leading-[1.75] text-ink/65">
                  {value.body}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Business divisions */}
      <Section className="bg-navy text-white">
        <Container>
          <SectionHeading
            light
            eyebrow="Our business divisions"
            title="Two divisions, connected by a shared standard."
            description="Each division serves a distinct need, while sharing the same commitment to professional service and clear guidance."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {[
              {
                icon: Globe2,
                title: "International Trade & Export Services",
                body: "Support for exporters navigating registration, documentation, product-specific requirements and export advisory.",
                href: "/export-services",
              },
              {
                icon: Building2,
                title: "Real Estate & Property Development",
                body: "Property acquisition, sales, estate development and real estate investment opportunities for individuals and investors.",
                href: "/real-estate",
              },
            ].map((division) => (
              <Link
                key={division.title}
                href={division.href}
                className="group rounded-xl2 border border-white/10 bg-white/[0.03] p-8 transition-colors hover:border-gold/50 hover:bg-white/[0.06] md:p-10"
              >
                <division.icon className="h-8 w-8 text-gold" />
                <h3 className="mt-5 font-display text-2xl text-white">
                  {division.title}
                </h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-white/60">
                  {division.body}
                </p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-gold">
                  Learn more
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </Section>

      {/* Approach */}
      <Section className="bg-white">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
            <SectionHeading
              eyebrow="Our approach"
              title="Considered. Clear. Committed to progress."
              description="We believe good outcomes begin with understanding. Our approach is built around listening carefully, preparing thoroughly and communicating clearly."
            />
            <div className="space-y-6">
              {[
                {
                  title: "We start with your objectives",
                  body: "Every client's situation is different. We take time to understand what you are trying to achieve before recommending a path forward.",
                },
                {
                  title: "We pay attention to requirements",
                  body: "From export documentation to property due diligence, we focus on the regulatory and practical requirements that matter.",
                },
                {
                  title: "We keep you informed",
                  body: "Clear updates and realistic expectations help you make confident decisions throughout the process.",
                },
                {
                  title: "We support the next step",
                  body: "Whether it is an application, a property or a development, we help you move from interest to action.",
                },
              ].map((item, i) => (
                <div key={item.title} className="flex gap-5">
                  <span className="font-display text-3xl text-gold">
                    0{i + 1}
                  </span>
                  <div className="border-b border-line pb-5">
                    <h3 className="text-lg font-semibold text-navy">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-[0.93rem] leading-relaxed text-ink/70">
                      {item.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <CtaBand whatsapp={settings.whatsappNumber} />
    </>
  );
}
