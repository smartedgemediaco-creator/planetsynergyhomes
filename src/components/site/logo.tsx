import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({
  variant = "dark",
  className,
  href = "/",
}: {
  variant?: "dark" | "light";
  className?: string;
  href?: string;
}) {
  const isLight = variant === "light";
  return (
    <Link
      href={href}
      aria-label="Planet Synergy Homes — Home"
      className={cn("group inline-flex items-center gap-3.5", className)}
    >
      <LogoMark className="h-12 w-auto shrink-0 transition-opacity duration-500 group-hover:opacity-80" />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-logo text-[0.98rem] font-extrabold leading-[1.02] tracking-[-0.01em]",
            isLight ? "text-gold" : "text-brand-blue",
          )}
        >
          Planet
        </span>
        <span
          className={cn(
            "font-logo text-[0.98rem] font-extrabold leading-[1.02] tracking-[-0.01em]",
            isLight ? "text-white" : "text-navy",
          )}
        >
          Synergy
        </span>
        <span
          className={cn(
            "mt-1.5 hidden text-[0.46rem] font-semibold uppercase tracking-[0.26em] sm:block",
            isLight ? "text-white/45" : "text-ink/45",
          )}
        >
          Real Estate · Land Development · Export
        </span>
      </span>
    </Link>
  );
}

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="28 8 312 420"
      role="img"
      aria-label="Planet Synergy Homes emblem"
      className={className}
    >
      <path
        d="M42 18 H205 C276 18 322 63 322 130 C322 197 276 242 205 242 H122 V330 H42 Z
           M122 91 V169 H201 C226 169 241 155 241 130 C241 105 226 91 201 91 Z"
        fill="#075B3B"
        fillRule="evenodd"
      />
      <path
        d="M287 253 C258 224 219 216 180 229 C145 241 128 270 142 297
           C157 325 203 326 232 339 C260 351 267 375 247 394
           C224 416 177 412 143 389"
        fill="none"
        stroke="#C9A227"
        strokeWidth="22"
        strokeLinecap="round"
      />
      <path
        d="M54 382 H307"
        fill="none"
        stroke="#075B3B"
        strokeWidth="9"
        strokeLinecap="round"
      />
    </svg>
  );
}
