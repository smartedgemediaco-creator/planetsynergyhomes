import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function PageHero({
  eyebrow,
  title,
  description,
  image,
  crumbs = [],
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  image?: string;
  crumbs?: { label: string; href?: string }[];
}) {
  return (
    <section className="relative isolate overflow-hidden bg-forest-deep text-white">
      <Image
        src={
          image ??
          "https://upload.wikimedia.org/wikipedia/commons/thumb/2/25/Lagos_Island_City_Scape.jpg/1920px-Lagos_Island_City_Scape.jpg"
        }
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover opacity-55"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-forest-deep via-forest-deep/85 to-forest-deep/30" />
      <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/90 via-transparent to-forest-deep/40" />
      <div className="relative mx-auto max-w-7xl px-5 pb-20 pt-14 md:px-8 md:pb-28 md:pt-16">
        {crumbs.length ? (
          <nav
            aria-label="Breadcrumb"
            className="mb-12 flex flex-wrap items-center gap-1.5 text-[0.62rem] uppercase tracking-[0.2em] text-white/45"
          >
            <Link href="/" className="transition-colors hover:text-gold">
              Home
            </Link>
            {crumbs.map((crumb) => (
              <span key={crumb.label} className="flex items-center gap-1.5">
                <ChevronRight className="h-3 w-3 text-gold/60" />
                {crumb.href ? (
                  <Link
                    href={crumb.href}
                    className="transition-colors hover:text-gold"
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-white/75">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
        ) : null}
        {eyebrow ? (
          <span className="eyebrow eyebrow-gold">{eyebrow}</span>
        ) : null}
        <span className="inline-block h-[2px] w-20 bg-gold mt-4 mb-8" />
        <h1
          className={cn(
            "mt-6 max-w-[46ch] font-display text-[2.9rem] font-medium leading-[1.02] tracking-[-0.02em] sm:text-7xl md:text-[5.2rem]",
          )}
        >
          {title}
        </h1>
        {description ? (
          <p className="mt-8 max-w-2xl text-[1rem] leading-[1.9] text-white/70">
            {description}
          </p>
        ) : null}
      </div>
      <div className="h-px w-full bg-white/10" />
    </section>
  );
}
