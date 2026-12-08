import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  light = false,
  className,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "left" | "center";
  light?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow ? (
        <>
          <span
            className={cn(
              "eyebrow",
              light && "eyebrow-gold",
              align === "center" && "justify-center",
            )}
          >
            {eyebrow}
          </span>
          <span className="inline-block h-[2px] w-20 bg-gold mt-3 mb-6" />
        </>
      ) : null}
      <h2
        className={cn(
          "mt-0 font-display text-[2.6rem] font-medium leading-[1.04] tracking-[-0.02em] sm:text-[3.5rem] md:text-5xl",
          light ? "text-white" : "text-navy",
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "mt-6 max-w-xl text-[0.96rem] leading-[1.8]",
            align === "center" && "mx-auto",
            light ? "text-white/65" : "text-ink/70",
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
