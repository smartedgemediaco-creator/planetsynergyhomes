import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { Container, Section } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ButtonLink } from "@/components/ui/button";
import { PageHero } from "@/components/site/page-hero";
import { CtaBand } from "@/components/site/cta-band";
import { ArticleCard } from "@/components/site/cards";
import { getPublishedArticles, getSiteSettings } from "@/lib/data";
import { articleCategories } from "@/lib/site";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Insights on export opportunities, export documentation, international trade, real estate investment and estate development from Planet Synergy Homes.",
  alternates: { canonical: "/insights" },
};

export const dynamic = "force-dynamic";

export default async function InsightsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const params = await searchParams;
  const [allArticles, settings] = await Promise.all([
    getPublishedArticles(50),
    getSiteSettings(),
  ]);

  const articles = params.category
    ? allArticles.filter((a) => a.category === params.category)
    : allArticles;

  return (
    <>
      <PageHero
        eyebrow="Insights"
        title="Perspectives on trade, property and development."
        description="Practical articles on export opportunities, documentation, property acquisition, real estate investment and estate development."
        crumbs={[{ label: "Insights" }]}
        image="https://upload.wikimedia.org/wikipedia/commons/thumb/1/12/Lagos_skyline.jpg/1920px-Lagos_skyline.jpg"
      />

      <Section className="bg-white">
        <Container>
          <SectionHeading
            eyebrow="Latest articles"
            title="Knowledge for better decisions."
            description="Our team shares guidance on the topics that matter to exporters, property buyers and investors."
          />

          <div className="mt-8 flex flex-wrap items-center gap-2">
            <Link
              href="/insights"
              className={cn(
                "border px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.08em] transition-colors",
                !params.category
                  ? "border-brand-blue bg-brand-blue text-white"
                  : "border-line bg-white text-navy/70 hover:border-brand-blue hover:text-brand-blue",
              )}
            >
              All
            </Link>
            {articleCategories.map((category) => (
              <Link
                key={category}
                href={`/insights?category=${encodeURIComponent(category)}`}
                className={cn(
                  "border px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.08em] transition-colors",
                  params.category === category
                    ? "border-brand-blue bg-brand-blue text-white"
                    : "border-line bg-white text-navy/70 hover:border-brand-blue hover:text-brand-blue",
                )}
              >
                {category}
              </Link>
            ))}
          </div>

          {articles.length ? (
            <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
              {articles.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          ) : (
            <div className="mt-10 rounded-xl2 border border-dashed border-line bg-mist/60 p-10 text-center md:p-16">
              <span className="mx-auto inline-flex h-12 w-12 items-center justify-center border border-line bg-white text-brand-blue">
                <BookOpen className="h-5 w-5" />
              </span>
              <h3 className="mt-5 font-display text-2xl text-navy">
                {params.category
                  ? "No articles in this category yet."
                  : "Insights are on the way."}
              </h3>
              <p className="mx-auto mt-3 max-w-md text-[0.95rem] leading-relaxed text-ink/70">
                {params.category
                  ? "Try another category, or contact us with a question about this topic."
                  : "Our team is preparing articles on export documentation, international trade and real estate. Check back soon."}
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <ButtonLink href="/contact" variant="primary">
                  Ask a question <ArrowRight className="h-4 w-4" />
                </ButtonLink>
                {params.category ? (
                  <ButtonLink href="/insights" variant="ghost">
                    View all insights
                  </ButtonLink>
                ) : null}
              </div>
            </div>
          )}
        </Container>
      </Section>

      <CtaBand
        title="Have a question about trade or property?"
        description="Our team is happy to help you understand the requirements and opportunities relevant to your situation."
        whatsapp={settings.whatsappNumber}
      />
    </>
  );
}
