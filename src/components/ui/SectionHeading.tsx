import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  /** Small mono kicker above the title. */
  index?: string;
  kicker: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  className?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  index,
  kicker,
  title,
  description,
  className,
  align = "left",
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "mb-12 md:mb-16",
        align === "center" && "text-center mx-auto max-w-2xl",
        className
      )}
    >
      <div
        className={cn(
          "mb-5 flex items-center gap-3",
          align === "center" && "justify-center"
        )}
      >
        {index && (
          <span className="font-mono text-[11px] tracking-[0.2em] text-flame">{index}</span>
        )}
        <span className="label">{kicker}</span>
        <span
          aria-hidden
          className={cn("h-px flex-1 bg-border", align === "center" && "max-w-[4rem]")}
        />
      </div>

      <h2 className="font-display text-[2rem] leading-[1.05] font-semibold tracking-tight text-foreground sm:text-5xl md:text-[3.4rem] text-balance">
        {title}
      </h2>

      {description && (
        <p
          className={cn(
            "mt-5 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg",
            align === "center" && "mx-auto"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
