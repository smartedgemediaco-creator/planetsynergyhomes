import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  FileCheck2,
  Play,
} from "lucide-react";
import { Container, Section } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ButtonLink } from "@/components/ui/button";
import { PropertyCard, ProjectCard, ArticleCard } from "@/components/site/cards";
import { CtaBand } from "@/components/site/cta-band";
import {
  getPublishedArticles,
  getPublishedProjects,
  getPublishedProperties,
  getSiteSettings,
} from "@/lib/data";
import { cn } from "@/lib/utils";

export const dynamic = "force-dynamic";

const HERO_IMAGE =
  "https://upload.wikimedia.org/wikipedia/commons/thumb/2/25/Lagos_Island_City_Scape.jpg/1920px-Lagos_Island_City_Scape.jpg";
const EXPORT_IMAGE =
  "https://upload.wikimedia.org/wikipedia/commons/thumb/5/58/Lagos-Nigeria-Deep-sea-port-Lekki-drone-haze-IMG_6416.jpg/1920px-Lagos-Nigeria-Deep-sea-port-Lekki-drone-haze-IMG_6416.jpg";
const REAL_ESTATE_IMAGE =
  "https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/Lagos-Nigeria-Eko-Atlantic-IMG_7308.jpg/1920px-Lagos-Nigeria-Eko-Atlantic-IMG_7308.jpg";
const INTRO_IMAGE =
  "https://upload.wikimedia.org/wikipedia/commons/thumb/d/dc/Building-in-victoria-island-lagos.jpg/1920px-Building-in-victoria-island-lagos.jpg";
const VIDEO_POSTER =
  "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d5/Lagos-Nigeria-Azuri-towers-IMG_7334b.jpg/1920px-Lagos-Nigeria-Azuri-towers-IMG_7334b.jpg";

const divisions = [
  {
    key: "export",
    index: "01",
    label: "Division One — Trade & Export",
    kicker: "International Trade",
    title: "Export services, handled with precision.",
    description:
      "We support individuals and businesses navigating the requirements of international trade — from export registration and documentation to relevant certifications and export advisory.",
    bullets: [
      "Exporter's certificate assistance",
      "Export registration & documentation",
      "Product certification guidance",
    ],
    href: "/export-services",
    cta: "Explore export services",
    image: EXPORT_IMAGE,
  },
  {
    key: "real-estate",
    index: "02",
    label: "Division Two — Property & Development",
    kicker: "Real Estate",
    title: "Property and land, developed with intent.",
    description:
      "From property acquisition and sales to residential estate development, we create and facilitate opportunities for individuals and investors seeking to own, develop and invest in real estate.",
    bullets: [
      "Land acquisition & property sales",
      "Estate & property development",
      "Real estate investment",
    ],
    href: "/real-estate",
    cta: "Explore real estate",
    image: REAL_ESTATE_IMAGE,
  },
];

const principles = [
  "Client-focused guidance",
  "Attention to compliance",
  "Transparent communication",
  "End-to-end support",
];

const reasons = [
  {
    title: "Professional service",
    body: "A considered, client-focused approach to every enquiry, from first contact through to the next step.",
  },
  {
    title: "Regulatory awareness",
    body: "Careful attention to regulatory requirements across export documentation and property transactions.",
  },
  {
    title: "Development experience",
    body: "Practical involvement in property development, from planning and infrastructure to delivery.",
  },
  {
    title: "Clear guidance",
    body: "Transparent communication that helps clients understand requirements, options and processes.",
  },
  {
    title: "International outlook",
    body: "Support that recognises the realities of cross-border trade, documentation and opportunity.",
  },
  {
    title: "Built around opportunity",
    body: "A commitment to connecting people and businesses with opportunities for growth.",
  },
];

const processSteps = [
  {
    step: "01",
    title: "Discover",
    body: "We begin by understanding your needs, goals and the opportunity you are exploring.",
  },
  {
    step: "02",
    title: "Explore",
    body: "We identify suitable services, properties or development opportunities.",
  },
  {
    step: "03",
    title: "Engage",
    body: "We provide guidance and facilitate the required process on your behalf.",
  },
  {
    step: "04",
    title: "Progress",
    body: "We support you through the next steps with clear, consistent communication.",
  },
];

const marqueeItems = [
  "Export Documentation",
  "Real Estate",
  "Land Development",
  "Property Acquisition",
  "International Trade",
  "National",
];

export default async function HomePage() {
  const [featuredProjects, featuredProperties, articles, settings] =
    await Promise.all([
      getPublishedProjects({ featured: true, limit: 3 }),
      getPublishedProperties({ featured: true, limit: 3 }),
      getPublishedArticles(3),
      getSiteSettings(),
    ]);

  const developments = featuredProjects.length
    ? featuredProjects
    : await getPublishedProjects({ limit: 3 });
  const properties = featuredProperties.length
    ? featuredProperties
    : await getPublishedProperties({ limit: 3 });

  return (
    <>
      <section className="relative isolate flex min-h-[94vh] flex-col justify-end overflow-hidden bg-forest-deep text-white">
        <Image
          src={HERO_IMAGE}
          alt="Lagos Island skyline, Nigeria"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-deep via-forest-deep/75 to-forest-deep/35" />
        <div className="absolute inset-0 bg-gradient-to-r from-forest-deep/98 via-forest-deep/50 to-transparent" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-12 pt-32 md:px-8 md:pb-16">
          <div className="max-w-4xl animate-rise">
            <div className="flex items-center gap-4 text-[0.64rem] font-semibold uppercase tracking-[0.28em] text-white/65">
              <span className="h-px w-8 bg-gold" />
              International Trade · Real Estate · Development
            </div>
            <h1 className="mt-7 font-display text-[3.1rem] font-medium leading-[0.96] tracking-[-0.02em] sm:text-[4.2rem] md:text-[5rem] lg:text-[5.6rem] text-white">
              Building opportunities.
              <span className="mt-1 block italic text-gold">
                Creating possibilities.
              </span>
            </h1>
            <p className="mt-7 max-w-xl text-[0.98rem] leading-[1.85] text-white/80">
              From international trade and export services to property
              acquisition and real estate development, Planet Synergy Homes
              connects people and businesses with opportunities for growth.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/real-estate" variant="gold" size="lg">
                Explore our divisions <ArrowRight className="h-4 w-4" />
              </ButtonLink>
              <ButtonLink href="#film" variant="outline-light" size="lg">
                <Play className="h-3.5 w-3.5" /> Watch the film
              </ButtonLink>
            </div>
          </div>
        </div>

        <div className="relative z-10 border-t border-white/10">
          <div className="mx-auto grid max-w-7xl gap-6 px-5 py-6 sm:grid-cols-3 md:px-8">
            {[
              { k: "Rooted in", v: "Nigeria" },
              { k: "Built around", v: "Two divisions" },
              { k: "Guided by", v: "One standard" },
            ].map((item) => (
              <div key={item.k} className="flex flex-col">
                <span className="text-[0.58rem] font-semibold uppercase tracking-[0.24em] text-gold">
                  {item.k}
                </span>
                <span className="mt-1 font-display text-xl text-white/85">
                  {item.v}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="overflow-hidden border-b border-line bg-white py-3.5">
        <div className="flex w-max animate-marquee">
          {[0, 1].map((copy) => (
            <div
              key={copy}
              className="flex shrink-0 items-center"
              aria-hidden={copy === 1}
            >
              {marqueeItems.map((item) => (
                <span
                  key={`${copy}-${item}`}
                  className="flex items-center gap-7 px-7 text-[0.64rem] font-semibold uppercase tracking-[0.24em] text-navy/60"
                >
                  {item}
                  <span className="h-1 w-1 rotate-45 bg-gold" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <Section className="bg-paper">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-32">
                <span className="eyebrow">01 — Who we are</span>
                <h2 className="mt-6 font-display text-[2.4rem] font-medium leading-[1.05] text-navy sm:text-[2.8rem]">
                  A house of two disciplines.
                </h2>
                <p className="mt-5 max-w-sm text-[0.92rem] leading-[1.85] text-ink/60">
                  Opportunities across borders. Foundations for the future.
                  Held to one standard of care.
                </p>
                <div className="mt-10 hidden h-28 w-px bg-line lg:block" />
              </div>
            </div>
            <div className="lg:col-span-7 lg:col-start-6">
              <p className="font-display text-[1.7rem] leading-[1.35] text-navy md:text-[2.1rem]">
                {settings.homeIntro ||
                  "Planet Synergy Homes is a company operating across international trade and real estate. We help individuals and businesses access opportunities through export assistance, property acquisition and development."}
              </p>
              <div className="mt-10 grid gap-x-8 gap-y-4 border-t border-line pt-7 sm:grid-cols-2">
                {principles.map((item, i) => (
                  <div
                    key={item}
                    className="flex items-baseline gap-3 text-[0.86rem] text-ink/75"
                  >
                    <span className="font-display text-sm text-gold">
                      0{i + 1}
                    </span>
                    {item}
                  </div>
                ))}
              </div>
              <figure className="relative mt-12">
                <div
                  aria-hidden
                  className="absolute -left-3 -top-3 h-full w-full border border-gold/40"
                />
                <div className="relative aspect-[16/11] overflow-hidden">
                  <Image
                    src={INTRO_IMAGE}
                    alt="Modern building in Victoria Island, Lagos"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-3 text-[0.6rem] uppercase tracking-[0.18em] text-ink/45">
                  Victoria Island, Lagos — Nigeria
                </figcaption>
              </figure>
              <div className="mt-8">
                <ButtonLink href="/about" variant="ghost">
                  More about us <ArrowRight className="h-4 w-4" />
                </ButtonLink>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <section className="bg-white">
        <Container className="py-20 md:py-28">
          <div className="max-w-2xl">
            <SectionHeading
              eyebrow="02 — Our divisions"
              title="Two divisions. A shared commitment to opportunity."
              description="Planet Synergy Homes operates across international trade and real estate, supporting clients at every stage of their journey."
            />
          </div>
        </Container>
        <div className="border-y border-line">
          <div className="mx-auto max-w-7xl">
            {divisions.map((division, i) => (
              <div
                key={division.key}
                className={cn(
                  "grid lg:grid-cols-2",
                  i > 0 && "border-t border-line",
                )}
              >
                <div
                  className={cn(
                    "relative min-h-[22rem] overflow-hidden lg:min-h-[34rem]",
                    i % 2 === 1 && "lg:order-2",
                  )}
                >
                  <Image
                    src={division.image}
                    alt={division.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-[1400ms] hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/70 via-transparent to-forest-deep/20" />
                  <span className="absolute left-6 top-5 font-display text-5xl text-white/85">
                    {division.index}
                  </span>
                  <span className="absolute bottom-5 left-6 text-[0.6rem] font-semibold uppercase tracking-[0.22em] text-white/75">
                    {division.label}
                  </span>
                </div>
                <div className="flex flex-col justify-center bg-white px-6 py-12 sm:px-10 lg:px-14 lg:py-16">
                  <span className="eyebrow">{division.kicker}</span>
                  <h3 className="mt-5 font-display text-[2rem] font-medium leading-[1.1] text-navy sm:text-[2.3rem]">
                    {division.title}
                  </h3>
                  <p className="mt-4 max-w-md text-[0.94rem] leading-[1.8] text-ink/65">
                    {division.description}
                  </p>
                  <ul className="mt-7 border-t border-line">
                    {division.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-center justify-between gap-4 border-b border-line py-3 text-[0.86rem] text-ink/75"
                      >
                        <span>{bullet}</span>
                        <span className="h-1 w-1 shrink-0 bg-gold" />
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={division.href}
                    className="mt-8 inline-flex items-center gap-2 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-navy transition-colors hover:text-brand-blue"
                  >
                    {division.cta}
                    <ArrowUpRight className="h-4 w-4 text-gold" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="film"
        className="relative overflow-hidden bg-forest-deep py-20 text-white md:py-28"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 hairline-grid opacity-[0.12]"
        />
        <Container className="relative">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="eyebrow eyebrow-gold">03 — The field film</span>
              <h2 className="mt-5 font-display text-[2.3rem] font-medium leading-[1.04] sm:text-[3.1rem]">
                Land, made ready.
              </h2>
            </div>
            <p className="max-w-sm text-[0.92rem] leading-[1.85] text-white/55">
              A short film from our estate development work — the ground, the
              works, and the possibility that follows.
            </p>
          </div>
          <div className="mt-12 border border-gold/30 p-2 md:p-3">
            <div className="relative">
              <video
                className="aspect-video w-full bg-black object-cover"
                controls
                playsInline
                preload="metadata"
                poster={VIDEO_POSTER}
              >
                <source src="/estate-sales.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
              <div className="pointer-events-none absolute left-0 top-0 flex items-center gap-2 bg-forest-deep/85 px-3 py-2 text-[0.56rem] font-semibold uppercase tracking-[0.2em] text-gold backdrop-blur">
                <Play className="h-3 w-3" /> Development showcase
              </div>
            </div>
          </div>
          <div className="mt-4 flex flex-col justify-between gap-2 text-[0.6rem] uppercase tracking-[0.18em] text-white/35 sm:flex-row">
            <span>Estate development · Nigeria</span>
            <span>Planet Synergy Homes — field film</span>
          </div>
        </Container>
      </section>

      <Section className="bg-paper">
        <Container>
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="04 — Selected work"
              title="Developments & property opportunities."
              description="A look at current developments and property opportunities. New listings are added by our team as they become available."
            />
            <ButtonLink href="/real-estate" variant="ghost">
              View all properties <ArrowRight className="h-4 w-4" />
            </ButtonLink>
          </div>

          {developments.length || properties.length ? (
            <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {developments.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
              {properties.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          ) : (
            <div className="mt-12 border border-line bg-white">
              <div className="grid items-center gap-10 p-8 md:grid-cols-[1.2fr_1fr] md:p-12">
                <div>
                  <span className="inline-flex h-12 w-12 items-center justify-center border border-gold/40 text-brand-blue">
                    <Building2 className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 font-display text-[1.8rem] text-navy">
                    Developments will be published here.
                  </h3>
                  <p className="mt-3 max-w-md text-[0.92rem] leading-[1.8] text-ink/65">
                    Our team is preparing verified project and property
                    information. In the meantime, please contact us to discuss
                    current opportunities.
                  </p>
                  <div className="mt-6">
                    <ButtonLink href="/contact" variant="primary">
                      Enquire about opportunities
                      <ArrowRight className="h-4 w-4" />
                    </ButtonLink>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-px bg-line">
                  {["Upcoming", "In Progress", "Completed", "Available plots"].map(
                    (label, i) => (
                      <div
                        key={label}
                        className="bg-white p-5 text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-navy/75"
                      >
                        <span className="mb-2 block font-display text-3xl text-brand-blue">
                          0{i + 1}
                        </span>
                        {label}
                      </div>
                    ),
                  )}
                </div>
              </div>
            </div>
          )}
        </Container>
      </Section>

      <Section className="bg-white">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-32">
                <SectionHeading
                  eyebrow="05 — Why Planet Synergy"
                  title="A professional partner for important decisions."
                  description="We bring clarity, care and consistency to the opportunities our clients are pursuing."
                />
              </div>
            </div>
            <div className="lg:col-span-7 lg:col-start-6">
              <ul className="border-t border-line">
                {reasons.map((reason, i) => (
                  <li
                    key={reason.title}
                    className="grid gap-2 border-b border-line py-6 sm:grid-cols-[2.5rem_11rem_1fr] sm:gap-6"
                  >
                    <span className="font-display text-lg text-gold">
                      0{i + 1}
                    </span>
                    <h3 className="text-[0.76rem] font-semibold uppercase tracking-[0.12em] text-navy">
                      {reason.title}
                    </h3>
                    <p className="text-[0.9rem] leading-[1.8] text-ink/65">
                      {reason.body}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="bg-mist">
        <Container>
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="06 — The process"
              title="A clear process, from first conversation to progress."
              description="Our approach is designed to help you understand where you are, what is required and what happens next."
            />
          </div>
          <div className="mt-12 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step) => (
              <div key={step.step} className="bg-mist p-7 md:p-8">
                <span className="font-display text-4xl leading-none text-navy/20">
                  {step.step}
                </span>
                <div className="mt-8 h-px w-8 bg-gold" />
                <h3 className="mt-4 font-display text-[1.6rem] text-navy">
                  {step.title}
                </h3>
                <p className="mt-2 text-[0.88rem] leading-[1.75] text-ink/65">
                  {step.body}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="bg-white">
        <Container>
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="07 — Latest insights"
              title="Perspectives on trade, property and development."
              description="Practical articles on export opportunities, documentation, property acquisition and real estate investment."
            />
            <ButtonLink href="/insights" variant="ghost">
              All insights <ArrowRight className="h-4 w-4" />
            </ButtonLink>
          </div>

          {articles.length ? (
            <div className="mt-12 grid gap-x-8 gap-y-10 md:grid-cols-3">
              {articles.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          ) : (
            <div className="mt-12 border border-line bg-paper p-10 text-center">
              <FileCheck2 className="mx-auto h-7 w-7 text-brand-blue" />
              <h3 className="mt-4 font-display text-2xl text-navy">
                Insights are on the way.
              </h3>
              <p className="mx-auto mt-2 max-w-md text-[0.9rem] leading-[1.8] text-ink/65">
                Our team is preparing articles on export documentation, trade
                and real estate. Check back soon, or get in touch with a
                question.
              </p>
              <div className="mt-6">
                <ButtonLink href="/contact" variant="primary" size="sm">
                  Ask a question
                </ButtonLink>
              </div>
            </div>
          )}
        </Container>
      </Section>

      <CtaBand whatsapp={settings.whatsappNumber} />
    </>
  );
}
