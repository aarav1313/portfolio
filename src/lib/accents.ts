export type AccentKey = "flame" | "citrus" | "violet" | "mint";

export const ACCENTS: Record<
  AccentKey,
  {
    /** CSS var reference, usable in inline styles. */
    css: string;
    text: string;
    bgSoft: string;
    border: string;
    dot: string;
  }
> = {
  flame: {
    css: "var(--flame)",
    text: "text-flame",
    bgSoft: "bg-flame/10",
    border: "border-flame/35",
    dot: "bg-flame",
  },
  citrus: {
    css: "var(--citrus)",
    text: "text-citrus",
    bgSoft: "bg-citrus/10",
    border: "border-citrus/35",
    dot: "bg-citrus",
  },
  violet: {
    css: "var(--violet)",
    text: "text-violet",
    bgSoft: "bg-violet/10",
    border: "border-violet/35",
    dot: "bg-violet",
  },
  mint: {
    css: "var(--mint)",
    text: "text-mint",
    bgSoft: "bg-mint/10",
    border: "border-mint/35",
    dot: "bg-mint",
  },
};

export function accent(key: AccentKey = "flame") {
  return ACCENTS[key] ?? ACCENTS.flame;
}
