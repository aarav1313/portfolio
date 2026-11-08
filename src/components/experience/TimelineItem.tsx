"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { accent, type AccentKey } from "@/lib/accents";

interface TimelineItemProps {
  company: string;
  role: string;
  impact: string;
  period?: string;
  blurb?: string;
  delay?: number;
  logo?: string;
  slug?: string;
  accentKey?: AccentKey;
  invertLogoOnDark?: boolean;
  isLast?: boolean;
}

const MotionLink = motion.create(Link);

export function TimelineItem({
  company,
  role,
  impact,
  period,
  blurb,
  delay = 0,
  logo,
  slug,
  accentKey = "flame",
  invertLogoOnDark,
  isLast,
}: TimelineItemProps) {
  const a = accent(accentKey);

  const body = (
    <>
      {/* rail */}
      {!isLast && (
        <span
          aria-hidden
          className="absolute left-[11px] top-9 bottom-0 w-px bg-gradient-to-b from-border to-transparent md:left-[15px]"
        />
      )}
      <span
        aria-hidden
        className="absolute left-0 top-6 flex h-6 w-6 items-center justify-center md:h-8 md:w-8"
      >
        <span
          className="h-2.5 w-2.5 rounded-full ring-4 ring-background transition-all duration-400 group-hover:scale-150"
          style={{ background: a.css }}
        />
        <span
          aria-hidden
          className="absolute h-6 w-6 rounded-full opacity-0 blur-md transition-opacity duration-400 group-hover:opacity-70 md:h-8 md:w-8"
          style={{ background: a.css }}
        />
      </span>

      <div
        className={cn(
          "ml-9 rounded-3xl border border-border bg-card/70 p-6 backdrop-blur-sm transition-all duration-500 md:ml-14 md:p-7",
          "group-hover:-translate-y-1 group-hover:bg-card group-hover:shadow-[0_28px_56px_-36px_rgba(0,0,0,0.55)]"
        )}
        style={{ ["--row-accent" as string]: a.css }}
      >
        <div className="flex flex-col gap-5 md:flex-row md:items-start md:gap-7">
          {/* logo tile */}
          <div
            className="relative flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-border md:h-20 md:w-20"
            style={{
              background: `color-mix(in srgb, ${a.css} 9%, var(--muted))`,
            }}
          >
            {logo ? (
              <Image
                src={logo}
                alt={company}
                fill
                className={cn(
                  "object-contain p-3 transition-transform duration-500 group-hover:scale-110",
                  invertLogoOnDark && "dark:invert"
                )}
                sizes="80px"
              />
            ) : null}
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h4 className="font-display text-xl font-semibold tracking-tight text-foreground md:text-2xl">
                {company}
              </h4>
              <span
                className="rounded-full px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em]"
                style={{
                  background: `color-mix(in srgb, ${a.css} 14%, transparent)`,
                  color: a.css,
                }}
              >
                {role}
              </span>
              {slug && (
                <ArrowUpRight className="ml-auto h-4 w-4 shrink-0 text-muted-foreground opacity-0 transition-all duration-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
              )}
            </div>

            {(period || blurb) && (
              <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                {period}
                {period && blurb ? "  ·  " : ""}
                <span className="normal-case tracking-normal">{blurb}</span>
              </p>
            )}

            <p className="mt-4 text-[0.95rem] leading-relaxed text-muted-foreground">{impact}</p>
          </div>
        </div>
      </div>
    </>
  );

  const base = "group relative block pb-6 md:pb-8";
  const anim = {
    initial: { opacity: 0, y: 18 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-60px" },
    transition: { duration: 0.5, delay, ease: "easeOut" as const },
  };

  if (slug) {
    return (
      <MotionLink href={`/experience/${slug}`} className={base} {...anim}>
        {body}
      </MotionLink>
    );
  }

  return (
    <motion.div className={base} {...anim}>
      {body}
    </motion.div>
  );
}
