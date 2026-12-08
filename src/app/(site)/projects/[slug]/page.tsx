import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  MapPin,
  MessageCircle,
} from "lucide-react";
import { Container, Section } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ButtonLink } from "@/components/ui/button";
import { Gallery } from "@/components/site/gallery";
import { ProjectCard } from "@/components/site/cards";
import { EnquiryForm } from "@/components/forms/enquiry-form";
import {
  getProjectBySlug,
  getPublishedProjects,
  getSiteSettings,
} from "@/lib/data";
import {
  projectStatusLabels,
  whatsappLink,
  siteConfig,
} from "@/lib/site";
import { truncate } from "@/lib/utils";
import { cn } from "@/lib/utils";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return { title: "Project not found" };
  const description = truncate(
    project.overview ||
      project.description ||
      `Estate development in ${project.location} by Planet Synergy Homes.`,
    160,
  );
  return {
    title: project.name,
    description,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: project.name,
      description,
      images: project.images[0]?.url
        ? [{ url: project.images[0].url }]
        : undefined,
    },
  };
}

const statusStyles: Record<string, string> = {
  upcoming: "bg-brand-blue text-white",
  "in-progress": "bg-gold text-navy",
  completed: "bg-emerald-600 text-white",
};

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) notFound();

  const [all, settings] = await Promise.all([
    getPublishedProjects({ limit: 4 }),
    getSiteSettings(),
  ]);
  const related = all.filter((p) => p.id !== project.id).slice(0, 3);

  const wa = settings.whatsappNumber
    ? whatsappLink(
        settings.whatsappNumber,
        `Hello Planet Synergy Homes, I am interested in the ${project.name} development in ${project.location}. Please share more details.`,
      )
    : null;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Residence",
    name: project.name,
    description: truncate(project.description || project.overview || project.name, 300),
    image: project.images.map((i) => i.url),
    address: {
      "@type": "PostalAddress",
      addressLocality: project.location,
      addressCountry: "NG",
    },
    brand: { "@type": "Brand", name: siteConfig.name },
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
          <Link href="/projects" className="hover:text-brand-blue">
            Our Projects
          </Link>
          <span>/</span>
          <span className="text-navy">{project.name}</span>
        </Container>
      </div>

      <Section className="bg-white">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr]">
            <div>
              <Gallery
                images={project.images.map((i) => ({ url: i.url, alt: i.alt }))}
                alt={project.name}
              />
            </div>
            <div className="lg:sticky lg:top-28 lg:self-start">
              <span
                className={cn(
                  "inline-flex px-3 py-1 text-[0.68rem] font-bold uppercase tracking-wider",
                  statusStyles[project.status] ?? "bg-brand-blue text-white",
                )}
              >
                {projectStatusLabels[project.status] ?? project.status}
              </span>
              <h1 className="mt-4 font-display text-3xl leading-tight text-navy md:text-4xl">
                {project.name}
              </h1>
              <p className="mt-3 flex items-center gap-2 text-sm text-ink/65">
                <MapPin className="h-4 w-4 text-gold" />
                {project.location}
              </p>
              {project.overview ? (
                <p className="mt-5 text-[0.96rem] leading-relaxed text-ink/70">
                  {project.overview}
                </p>
              ) : null}

              {project.propertyTypes.length ? (
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.propertyTypes.map((type) => (
                    <span
                      key={type}
                      className="border border-line bg-mist px-3 py-1 text-xs font-medium text-navy/70"
                    >
                      {type}
                    </span>
                  ))}
                </div>
              ) : null}

              <div className="mt-6 flex flex-col gap-3">
                <ButtonLink href="#enquire" variant="primary" size="lg">
                  Enquire about this project <ArrowRight className="h-4 w-4" />
                </ButtonLink>
                {wa ? (
                  <ButtonLink href={wa} variant="ghost" size="lg" external>
                    <MessageCircle className="h-4 w-4 text-[#1f9d55]" />
                    WhatsApp about this project
                  </ButtonLink>
                ) : null}
              </div>
            </div>
          </div>

          <div className="mt-14 grid gap-12 lg:grid-cols-[1.5fr_1fr]">
            <div className="space-y-10">
              <div>
                <h2 className="font-display text-2xl text-navy">
                  Project overview
                </h2>
                <div className="mt-4 space-y-4 text-[0.98rem] leading-relaxed text-ink/75">
                  {project.description ? (
                    project.description.split("\n").map((para, i) =>
                      para.trim() ? <p key={i}>{para}</p> : null,
                    )
                  ) : (
                    <p>
                      For full project details, including available property
                      types and inspection arrangements, please contact our team.
                    </p>
                  )}
                </div>
              </div>

              {project.features.length ? (
                <div>
                  <h2 className="font-display text-2xl text-navy">
                    Project features
                  </h2>
                  <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                    {project.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-[0.94rem] text-ink/75"
                      >
                        <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-gold" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {project.facilities.length ? (
                <div>
                  <h2 className="font-display text-2xl text-navy">
                    Facilities & infrastructure
                  </h2>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    {project.facilities.map((facility) => (
                      <div
                        key={facility}
                        className="border border-line bg-mist/50 p-3.5 text-sm text-navy/80"
                      >
                        {facility}
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>

            <div id="enquire" className="rounded-xl2 border border-line bg-white p-6 shadow-card md:p-8">
              <h2 className="font-display text-2xl text-navy">
                Enquire about this project
              </h2>
              <p className="mt-2 text-sm text-ink/65">
                Our team will follow up with project details and available
                options.
              </p>
              <div className="mt-5">
                <EnquiryForm
                  kind="property"
                  projectId={project.id}
                  projectLabel={project.name}
                  propertyLabel={`${project.name} — ${project.location}`}
                  defaultType="estate"
                  compact
                  defaultMessage={`I would like more information about the ${project.name} development in ${project.location}.`}
                />
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {related.length ? (
        <Section className="bg-mist">
          <Container>
            <SectionHeading eyebrow="More projects" title="Explore other developments." />
            <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <ProjectCard key={item.id} project={item} />
              ))}
            </div>
            <Link
              href="/projects"
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-brand-blue hover:text-navy"
            >
              <ArrowLeft className="h-4 w-4" /> Back to all projects
            </Link>
          </Container>
        </Section>
      ) : null}
    </>
  );
}
