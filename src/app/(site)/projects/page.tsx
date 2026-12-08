import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Building2, CheckCircle2, Layers } from "lucide-react";
import { Container, Section } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ButtonLink } from "@/components/ui/button";
import { PageHero } from "@/components/site/page-hero";
import { CtaBand } from "@/components/site/cta-band";
import { ProjectCard } from "@/components/site/cards";
import { getPublishedProjects, getSiteSettings } from "@/lib/data";
import { projectStatuses } from "@/lib/site";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Our Projects",
  description:
    "Explore estate development projects by Planet Synergy Homes — upcoming, ongoing and completed developments with available plots and houses.",
  alternates: { canonical: "/projects" },
};

export const dynamic = "force-dynamic";

export default async function ProjectsPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const params = await searchParams;
  const [projects, settings] = await Promise.all([
    getPublishedProjects({ status: params.status }),
    getSiteSettings(),
  ]);

  return (
    <>
      <PageHero
        eyebrow="Our Projects"
        title="Developments built around possibility."
        description="Explore upcoming, ongoing and completed estate developments. Each project is managed and published by our team."
        crumbs={[{ label: "Our Projects" }]}
        image="https://upload.wikimedia.org/wikipedia/commons/thumb/d/d5/Lagos-Nigeria-Azuri-towers-IMG_7334b.jpg/1920px-Lagos-Nigeria-Azuri-towers-IMG_7334b.jpg"
      />

      <Section className="bg-white">
        <Container>
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="Estate development"
              title="A portfolio of current and future developments."
              description="From land acquisition to estate delivery, our projects reflect a practical approach to property development."
            />
            <ButtonLink href="/real-estate" variant="ghost">
              View properties <ArrowRight className="h-4 w-4" />
            </ButtonLink>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-2">
            <span className="mr-1 text-xs font-bold uppercase tracking-wider text-ink/45">
              Status
            </span>
            <Link
              href="/projects"
              className={cn(
                "border px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.08em] transition-colors",
                !params.status
                  ? "border-brand-blue bg-brand-blue text-white"
                  : "border-line bg-white text-navy/70 hover:border-brand-blue hover:text-brand-blue",
              )}
            >
              All
            </Link>
            {projectStatuses.map((status) => (
              <Link
                key={status.value}
                href={`/projects?status=${status.value}`}
                className={cn(
                  "border px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.08em] transition-colors",
                  params.status === status.value
                    ? "border-brand-blue bg-brand-blue text-white"
                    : "border-line bg-white text-navy/70 hover:border-brand-blue hover:text-brand-blue",
                )}
              >
                {status.label}
              </Link>
            ))}
          </div>

          {projects.length ? (
            <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
              {projects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          ) : (
            <div className="mt-10 overflow-hidden rounded-xl2 border border-dashed border-line bg-mist/60">
              <div className="grid items-center gap-8 p-8 md:grid-cols-[1.2fr_1fr] md:p-12">
                <div>
                  <span className="inline-flex h-12 w-12 items-center justify-center border border-line bg-white text-brand-blue">
                    <Building2 className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 font-display text-2xl text-navy">
                    {params.status
                      ? "No projects match this status."
                      : "Project profiles will be published here."}
                  </h3>
                  <p className="mt-3 max-w-md text-[0.95rem] leading-relaxed text-ink/70">
                    {params.status
                      ? "Try a different status, or contact us to discuss current and upcoming developments."
                      : "Our team is preparing verified development profiles. Please contact us to discuss upcoming, ongoing and completed projects."}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <ButtonLink href="/contact" variant="primary">
                      Discuss a project <ArrowRight className="h-4 w-4" />
                    </ButtonLink>
                    {params.status ? (
                      <ButtonLink href="/projects" variant="ghost">
                        Clear filter
                      </ButtonLink>
                    ) : null}
                  </div>
                </div>
                <div className="space-y-3">
                  {[
                    "Upcoming developments",
                    "Ongoing developments",
                    "Completed estates",
                    "Available plots & houses",
                  ].map((label) => (
                    <div
                      key={label}
                      className="flex items-center gap-3 rounded-xl border border-line bg-white p-4 text-sm font-medium text-navy/75"
                    >
                      <CheckCircle2 className="h-4 w-4 text-gold" />
                      {label}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </Container>
      </Section>

      <Section className="bg-mist">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div className="relative aspect-[16/11] overflow-hidden rounded-xl2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Lekki-ikoyi_link_bridge.jpg/1920px-Lekki-ikoyi_link_bridge.jpg"
                alt="Estate development site"
                className="h-full w-full object-cover"
              />
            </div>
            <div>
              <SectionHeading
                eyebrow="Development approach"
                title="From planning to delivery."
              />
              <div className="mt-5 space-y-4 text-[0.98rem] leading-relaxed text-ink/75">
                <p>
                  Our real estate division is involved in property development
                  from planning and development through construction and sales,
                  where applicable. Each project is approached with attention to
                  infrastructure, documentation and the experience of the people
                  who will own and use the space.
                </p>
                <p>
                  We publish project information as it becomes available,
                  including status, available property types and facilities.
                </p>
              </div>
              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                {[
                  "Upcoming developments",
                  "Ongoing developments",
                  "Completed estates",
                  "Available plots & houses",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2.5 border border-line bg-white p-3.5 text-sm text-navy/80"
                  >
                    <Layers className="h-4 w-4 text-gold" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <CtaBand
        title="Interested in a development?"
        description="Speak with our team about current projects, available plots and houses, or upcoming opportunities."
        whatsapp={settings.whatsappNumber}
      />
    </>
  );
}
