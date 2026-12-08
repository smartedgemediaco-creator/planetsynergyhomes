import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import type { Article } from "@/db/schema";
import type { ProjectWithImages, PropertyWithImages } from "@/lib/data";
import { primaryImage } from "@/lib/data";
import {
  projectStatusLabels,
  propertyStatusLabels,
  propertyTypeLabels,
} from "@/lib/site";
import { cn, formatDate, formatPrice, truncate } from "@/lib/utils";

const FALLBACK =
  "https://upload.wikimedia.org/wikipedia/commons/thumb/d/dc/Building-in-victoria-island-lagos.jpg/1920px-Building-in-victoria-island-lagos.jpg";

const statusStyles: Record<string, string> = {
  available: "bg-brand-blue text-white",
  "under-offer": "bg-gold text-navy",
  sold: "bg-navy text-white",
  unavailable: "bg-ink/70 text-white",
  upcoming: "bg-brand-blue text-white",
  "in-progress": "bg-gold text-navy",
  completed: "bg-navy text-white",
};

export function PropertyCard({ property }: { property: PropertyWithImages }) {
  return (
    <Link
      href={`/real-estate/${property.slug}`}
      className="group flex flex-col overflow-hidden border border-line bg-white transition-colors duration-500 hover:border-brand-blue"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={primaryImage(property.images, FALLBACK)}
          alt={property.images?.[0]?.alt || property.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-[1200ms] group-hover:scale-105"
        />
        <div className="absolute inset-x-0 top-0 h-[2px] bg-gold/60 group-hover:bg-brand-blue" />
        <div className="absolute left-0 top-0 flex">
          <span className="bg-paper/95 px-3 py-1.5 text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-navy backdrop-blur">
            {propertyTypeLabels[property.type] ?? property.type}
          </span>
        </div>
        <span
          className={cn(
            "absolute right-0 top-0 px-3 py-1.5 text-[0.6rem] font-semibold uppercase tracking-[0.18em]",
            statusStyles[property.status] ?? "bg-navy text-white",
          )}
        >
          {propertyStatusLabels[property.status] ?? property.status}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-[1.5rem] font-medium leading-snug text-navy transition-colors group-hover:text-brand-blue">
          {property.title}
        </h3>
        <p className="mt-2 flex items-center gap-1.5 text-[0.72rem] uppercase tracking-[0.12em] text-ink/55">
          <MapPin className="h-3.5 w-3.5 text-gold" />
          {property.location}
        </p>
        <p className="mt-4 text-[0.9rem] leading-[1.75] text-ink/65">
          {truncate(property.description || "", 110)}
        </p>
        <div className="mt-auto flex items-end justify-between border-t border-line pt-5">
          <span className="font-logo text-[0.95rem] font-bold tracking-tight text-brand-blue">
            {property.priceOnRequest
              ? "Price on request"
              : formatPrice(property.price)}
          </span>
          <span className="inline-flex h-9 w-9 items-center justify-center border border-line text-navy transition-colors group-hover:border-brand-blue group-hover:bg-brand-blue group-hover:text-white">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
      </div>
    </Link>
  );
}

export function ProjectCard({ project }: { project: ProjectWithImages }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group relative flex min-h-[24rem] flex-col justify-end overflow-hidden bg-forest-deep p-7 text-white"
    >
      <Image
        src={primaryImage(project.images, FALLBACK)}
        alt={project.images?.[0]?.alt || project.name}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        className="object-cover opacity-85 transition-all duration-[1200ms] group-hover:scale-105 group-hover:opacity-70"
      />
      <div className="absolute inset-x-0 top-0 h-[2px] bg-gold/60 group-hover:bg-brand-blue" />
      <div className="absolute inset-0 bg-gradient-to-t from-forest-deep via-forest-deep/45 to-transparent" />
      <div className="relative">
        <span
          className={cn(
            "inline-flex px-2.5 py-1 text-[0.58rem] font-semibold uppercase tracking-[0.18em]",
            statusStyles[project.status] ?? "bg-brand-blue text-white",
          )}
        >
          {projectStatusLabels[project.status] ?? project.status}
        </span>
        <h3 className="mt-4 font-display text-[1.9rem] font-medium leading-tight">
          {project.name}
        </h3>
        <p className="mt-2 flex items-center gap-1.5 text-[0.72rem] uppercase tracking-[0.12em] text-white/60">
          <MapPin className="h-3.5 w-3.5 text-gold" />
          {project.location}
        </p>
        {project.propertyTypes?.length ? (
          <div className="mt-5 flex flex-wrap gap-2 border-t border-white/15 pt-4">
            {project.propertyTypes.slice(0, 3).map((type) => (
              <span
                key={type}
                className="text-[0.6rem] uppercase tracking-[0.16em] text-white/65"
              >
                {type}
              </span>
            ))}
          </div>
        ) : null}
      </div>
    </Link>
  );
}

export function ArticleCard({ article }: { article: Article }) {
  return (
    <Link
      href={`/insights/${article.slug}`}
      className="group flex flex-col border-t-2 border-gold/60 border-b border-line pt-6 transition-colors"
    >
      <div className="flex items-center justify-between text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-brand-blue">
        <span>{article.category}</span>
        {article.publishedAt ? (
          <span className="text-ink/40">{formatDate(article.publishedAt)}</span>
        ) : null}
      </div>
      <h3 className="mt-4 font-display text-[1.6rem] font-medium leading-snug text-navy transition-colors group-hover:text-brand-blue">
        {article.title}
      </h3>
      <p className="mt-3 text-[0.9rem] leading-[1.75] text-ink/65">
        {article.excerpt}
      </p>
      <span className="mt-5 inline-flex items-center gap-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-navy">
        Read article
        <ArrowUpRight className="h-3.5 w-3.5 text-gold transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </span>
    </Link>
  );
}
