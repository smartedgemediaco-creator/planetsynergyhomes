import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays, Clock, User } from "lucide-react";
import { Container, Section } from "@/components/ui/container";
import { CtaBand } from "@/components/site/cta-band";
import { ArticleCard } from "@/components/site/cards";
import {
  getArticleBySlug,
  getPublishedArticles,
  getSiteSettings,
} from "@/lib/data";
import { formatDate, truncate } from "@/lib/utils";
import { siteConfig } from "@/lib/site";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) return { title: "Article not found" };
  const description = truncate(article.excerpt || article.content, 160);
  return {
    title: article.title,
    description,
    alternates: { canonical: `/insights/${article.slug}` },
    openGraph: {
      type: "article",
      title: article.title,
      description,
      publishedTime: article.publishedAt?.toISOString(),
      images: article.coverImage ? [{ url: article.coverImage }] : undefined,
    },
  };
}

function readingTime(content: string) {
  const words = content.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

function ArticleBody({ content }: { content: string }) {
  const blocks = content.split(/\n{2,}/);
  return (
    <div className="space-y-5 text-[1.02rem] leading-relaxed text-ink/80">
      {blocks.map((block, i) => {
        const trimmed = block.trim();
        if (!trimmed) return null;
        if (trimmed.startsWith("### ")) {
          return (
            <h3 key={i} className="pt-2 font-display text-xl text-navy">
              {trimmed.replace(/^###\s+/, "")}
            </h3>
          );
        }
        if (trimmed.startsWith("## ") || trimmed.startsWith("# ")) {
          return (
            <h2 key={i} className="pt-4 font-display text-2xl text-navy">
              {trimmed.replace(/^#{1,2}\s+/, "")}
            </h2>
          );
        }
        if (trimmed.startsWith("> ")) {
          return (
            <blockquote
              key={i}
              className="border-l-4 border-gold bg-mist/60 px-5 py-3 italic text-navy/80"
            >
              {trimmed.replace(/^>\s+/, "")}
            </blockquote>
          );
        }
        if (/^[-*]\s+/m.test(trimmed)) {
          const items = trimmed
            .split("\n")
            .map((line) => line.replace(/^[-*]\s+/, "").trim())
            .filter(Boolean);
          return (
            <ul key={i} className="space-y-2 pl-1">
              {items.map((item, j) => (
                <li key={j} className="flex gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          );
        }
        return <p key={i}>{trimmed}</p>;
      })}
    </div>
  );
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) notFound();

  const [all, settings] = await Promise.all([
    getPublishedArticles(4),
    getSiteSettings(),
  ]);
  const related = all.filter((a) => a.id !== article.id).slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    image: article.coverImage ? [article.coverImage] : undefined,
    datePublished: article.publishedAt?.toISOString(),
    dateModified: article.updatedAt.toISOString(),
    author: { "@type": "Organization", name: article.author || siteConfig.name },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      logo: {
        "@type": "ImageObject",
        url: `${siteConfig.url}/planet-synergy-homes-logo.png`,
      },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article>
        <header className="bg-navy text-white">
          <Container size="narrow" className="py-16 md:py-20">
            <Link
              href="/insights"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-white/50 transition-colors hover:text-gold"
            >
              <ArrowLeft className="h-4 w-4" /> Back to insights
            </Link>
            <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-gold">
              {article.category}
            </p>
            <h1 className="mt-4 font-display text-3xl leading-tight sm:text-4xl md:text-[2.9rem]">
              {article.title}
            </h1>
            {article.excerpt ? (
              <p className="mt-5 max-w-2xl text-[1.02rem] leading-relaxed text-white/65">
                {article.excerpt}
              </p>
            ) : null}
            <div className="mt-7 flex flex-wrap items-center gap-5 text-xs text-white/55">
              <span className="flex items-center gap-1.5">
                <User className="h-4 w-4" /> {article.author}
              </span>
              {article.publishedAt ? (
                <span className="flex items-center gap-1.5">
                  <CalendarDays className="h-4 w-4" />
                  {formatDate(article.publishedAt)}
                </span>
              ) : null}
              <span className="flex items-center gap-1.5">
                <Clock className="h-4 w-4" />
                {readingTime(article.content)} min read
              </span>
            </div>
          </Container>
        </header>

        {article.coverImage ? (
          <Container className="-mt-0">
            <div className="relative mx-auto -mt-1 aspect-[16/8] max-w-5xl overflow-hidden rounded-xl2 shadow-lift md:mt-8">
              <Image
                src={article.coverImage}
                alt={article.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 900px"
                className="object-cover"
              />
            </div>
          </Container>
        ) : null}

        <Section className="bg-white">
          <Container size="narrow">
            {article.content ? (
              <ArticleBody content={article.content} />
            ) : (
              <p className="text-ink/70">
                This article is being prepared. Please check back soon.
              </p>
            )}

            <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-xl2 border border-line bg-mist/50 p-6">
              <div>
                <p className="font-display text-lg text-navy">
                  Have a question about this topic?
                </p>
                <p className="mt-1 text-sm text-ink/65">
                  Our team can help you understand the requirements.
                </p>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-brand-blue px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy"
              >
                Contact us
              </Link>
            </div>
          </Container>
        </Section>
      </article>

      {related.length ? (
        <Section className="bg-mist">
          <Container>
            <h2 className="font-display text-2xl text-navy">
              Related insights
            </h2>
            <div className="mt-8 grid gap-7 md:grid-cols-3">
              {related.map((item) => (
                <ArticleCard key={item.id} article={item} />
              ))}
            </div>
          </Container>
        </Section>
      ) : null}

      <CtaBand whatsapp={settings.whatsappNumber} />
    </>
  );
}
