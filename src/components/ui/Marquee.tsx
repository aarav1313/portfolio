import { cn } from "@/lib/utils";

interface MarqueeProps {
  items: string[];
  /** Seconds for one full loop. */
  duration?: number;
  reverse?: boolean;
  className?: string;
  separator?: string;
}

/**
 * Infinite horizontal ticker. The item list is rendered twice so the
 * -50% translate loop is seamless; hovering pauses it.
 */
export function Marquee({
  items,
  duration = 34,
  reverse = false,
  className,
  separator = "✦",
}: MarqueeProps) {
  const row = [...items, ...items];

  return (
    <div className={cn("marquee-wrap relative overflow-hidden mask-fade-x", className)}>
      <div
        className={cn("marquee-track", reverse && "marquee-track-reverse")}
        style={{ ["--marquee-duration" as string]: `${duration}s` }}
      >
        {row.map((item, i) => (
          <span key={i} className="flex shrink-0 items-center gap-6 pr-6">
            <span className="whitespace-nowrap">{item}</span>
            <span aria-hidden className="opacity-40">
              {separator}
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
