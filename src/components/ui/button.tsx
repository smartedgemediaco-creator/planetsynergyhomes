import Link from "next/link";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "gold" | "outline-light";
type Size = "sm" | "md" | "lg";

const base =
  "group/btn inline-flex items-center justify-center gap-2.5 rounded-none border text-[0.75rem] font-semibold uppercase tracking-[0.18em] transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary:
    "border-brand-blue bg-brand-blue text-white hover:border-navy hover:bg-navy",
  secondary: "border-navy bg-navy text-white hover:border-brand-blue hover:bg-brand-blue",
  gold: "border-gold bg-gold text-navy hover:border-gold-dark hover:bg-gold-dark",
  ghost:
    "border-line bg-transparent text-navy hover:border-brand-blue hover:text-brand-blue",
  "outline-light":
    "border-white/30 bg-transparent text-white hover:border-gold hover:text-gold",
};

const sizes: Record<Size, string> = {
  sm: "px-5 py-3 text-[0.68rem]",
  md: "px-7 py-3.5",
  lg: "px-10 py-5",
};

export function buttonClasses(variant: Variant = "primary", size: Size = "md") {
  return cn(base, variants[variant], sizes[size]);
}

export function Button({
  children,
  variant = "primary",
  size = "md",
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  size?: Size;
}) {
  return (
    <button className={cn(buttonClasses(variant, size), className)} {...props}>
      {children}
    </button>
  );
}

export function ButtonLink({
  children,
  href,
  variant = "primary",
  size = "md",
  className,
  external,
}: {
  children: React.ReactNode;
  href: string;
  variant?: Variant;
  size?: Size;
  className?: string;
  external?: boolean;
}) {
  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(buttonClasses(variant, size), className)}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cn(buttonClasses(variant, size), className)}>
      {children}
    </Link>
  );
}
