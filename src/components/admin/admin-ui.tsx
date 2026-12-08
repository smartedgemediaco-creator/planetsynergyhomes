import Link from "next/link";
import { cn } from "@/lib/utils";

export function AdminPageHeader({
  title,
  description,
  actions,
}: {
  title: string;
  description?: string;
  actions?: React.ReactNode;
}) {
  return (
    <div className="mb-7 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
      <div>
        <h1 className="font-display text-2xl text-navy md:text-3xl">{title}</h1>
        {description ? (
          <p className="mt-1.5 max-w-2xl text-sm text-ink/60">{description}</p>
        ) : null}
      </div>
      {actions ? <div className="flex flex-wrap gap-2">{actions}</div> : null}
    </div>
  );
}

export function StatCard({
  label,
  value,
  hint,
  icon: Icon,
  accent,
  href,
}: {
  label: string;
  value: number | string;
  hint?: string;
  icon: React.ComponentType<{ className?: string }>;
  accent?: "blue" | "gold" | "navy" | "emerald";
  href?: string;
}) {
  const accents: Record<string, string> = {
    blue: "bg-brand-blue/10 text-brand-blue",
    gold: "bg-gold/15 text-gold-dark",
    navy: "bg-navy/10 text-navy",
    emerald: "bg-emerald-500/10 text-emerald-600",
  };
  const body = (
    <div className="rounded-xl2 border border-line bg-white p-5 transition-all hover:-translate-y-0.5 hover:shadow-card">
      <div className="flex items-start justify-between">
        <span
          className={cn(
            "inline-flex h-10 w-10 items-center justify-center rounded-full",
            accents[accent ?? "blue"],
          )}
        >
          <Icon className="h-5 w-5" />
        </span>
      </div>
      <p className="mt-4 font-display text-3xl text-navy">{value}</p>
      <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-ink/45">
        {label}
      </p>
      {hint ? <p className="mt-1 text-xs text-ink/50">{hint}</p> : null}
    </div>
  );
  return href ? <Link href={href}>{body}</Link> : body;
}

const badgeStyles: Record<string, string> = {
  new: "bg-rose-100 text-rose-700",
  contacted: "bg-sky-100 text-sky-700",
  "in-progress": "bg-amber-100 text-amber-700",
  completed: "bg-emerald-100 text-emerald-700",
  closed: "bg-slate-200 text-slate-600",
  available: "bg-emerald-100 text-emerald-700",
  "under-offer": "bg-amber-100 text-amber-700",
  sold: "bg-rose-100 text-rose-700",
  unavailable: "bg-slate-200 text-slate-600",
  upcoming: "bg-sky-100 text-sky-700",
  published: "bg-emerald-100 text-emerald-700",
  draft: "bg-slate-200 text-slate-600",
};

export function Badge({
  status,
  label,
}: {
  status: string;
  label?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex rounded-full px-2.5 py-0.5 text-[0.66rem] font-bold uppercase tracking-wider",
        badgeStyles[status] ?? "bg-slate-200 text-slate-600",
      )}
    >
      {label ?? status}
    </span>
  );
}

export function AdminEmpty({
  icon: Icon,
  title,
  description,
  action,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="rounded-xl2 border border-dashed border-line bg-white p-10 text-center md:p-14">
      <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-mist text-brand-blue">
        <Icon className="h-6 w-6" />
      </span>
      <h2 className="mt-4 font-display text-xl text-navy">{title}</h2>
      <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ink/60">
        {description}
      </p>
      {action ? <div className="mt-6 flex justify-center">{action}</div> : null}
    </div>
  );
}

export const tableClasses = {
  wrap: "overflow-hidden rounded-xl2 border border-line bg-white",
  table: "w-full min-w-[42rem] border-collapse text-left text-sm",
  thead: "bg-mist/70 text-[0.68rem] uppercase tracking-wider text-ink/50",
  th: "px-4 py-3 font-semibold",
  td: "border-t border-line px-4 py-3 align-middle",
  row: "transition-colors hover:bg-mist/40",
};
