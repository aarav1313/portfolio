"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { accent, type AccentKey } from "@/lib/accents";

interface WorkCardProps {
  title: string;
  outcome: string;
  tags: string[];
  link?: string;
  image?: string;
  imagePosition?: string;
  imageFit?: "cover" | "contain";
  status?: string;
  kicker?: string;
  accentKey?: AccentKey;
  index: number;
}

const MotionLink = motion.create(Link);

export function WorkCard({
  title,
  outcome,
  tags,
  link,
  image,
  imagePosition,
  imageFit = "contain",
  status,
  kicker,
  accentKey = "flame",
  index,
}: WorkCardProps) {
  const a = accent(accentKey);
  const href = link || "#";

  return (
    <MotionLink
      href={href}
      className={cn(
        "group relative block w-full overflow-hidden rounded-[1.75rem] border border-border bg-card",
        "transition-[transform,box-shadow,border-color] duration-500 ease-[cubic-bezier(.2,.8,.2,1)]",
        "hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-32px_rgba(0,0,0,0.5)]"
      )}
      style={{ ["--card-accent" as string]: a.css }}
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, ease: [0.21, 0.47, 0.32, 0.98] }}
    >
      {/* accent hairline that fills in on hover */}
      <span
        aria-hidden
        className="absolute inset-x-0 top-0 z-20 h-[3px] origin-left scale-x-0 transition-transform duration-500 ease-[cubic-bezier(.2,.8,.2,1)] group-hover:scale-x-100"
        style={{ background: a.css }}
      />

      {/* media */}
      <div className="relative h-56 w-full overflow-hidden border-b border-border sm:h-64">
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background: `radial-gradient(120% 90% at 50% 0%, color-mix(in srgb, ${a.css} 26%, transparent), transparent 70%)`,
          }}
        />
        <div aria-hidden className="absolute inset-0 bg-dots opacity-70" />

        {image ? (
          <Image
            src={image}
            alt={title}
            fill
            className={cn(
              "transition-transform duration-[900ms] ease-[cubic-bezier(.2,.8,.2,1)] group-hover:scale-[1.06]",
              imageFit === "cover" ? "object-cover" : "object-contain p-8 sm:p-10"
            )}
            style={imagePosition ? { objectPosition: imagePosition } : undefined}
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        ) : null}

        {/* index chip */}
        <span
          aria-hidden
          className="absolute left-4 top-4 rounded-full border border-border/70 bg-background/70 px-2.5 py-1 font-mono text-[10px] tracking-[0.18em] text-muted-foreground backdrop-blur-md"
        >
          {String(index + 1).padStart(2, "0")}
        </span>

        {status && (
          <span
            className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] backdrop-blur-md"
            style={{
              borderColor: `color-mix(in srgb, ${a.css} 45%, transparent)`,
              background: `color-mix(in srgb, ${a.css} 14%, var(--card))`,
              color: a.css,
            }}
          >
            <span
              className="h-1.5 w-1.5 animate-pulse rounded-full"
              style={{ background: a.css }}
            />
            {status}
          </span>
        )}
      </div>

      {/* body */}
      <div className="flex flex-col gap-5 p-7 md:p-8">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            {kicker && (
              <p
                className="mb-2 font-mono text-[10px] uppercase tracking-[0.22em]"
                style={{ color: a.css }}
              >
                {kicker}
              </p>
            )}
            <h3 className="font-display text-[1.75rem] font-semibold leading-tight tracking-tight text-foreground">
              {title}
            </h3>
          </div>

          <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border text-muted-foreground transition-all duration-400 group-hover:border-transparent group-hover:text-background"
            style={{ ["--hover-bg" as string]: a.css }}
          >
            <span
              aria-hidden
              className="absolute h-10 w-10 scale-0 rounded-full transition-transform duration-400 group-hover:scale-100"
              style={{ background: a.css }}
            />
            <ArrowUpRight className="relative h-4 w-4 transition-transform duration-400 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </div>

        <p className="text-[0.975rem] leading-relaxed text-muted-foreground">{outcome}</p>

        <div className="flex flex-wrap gap-2 pt-1">
          {tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-border bg-muted/60 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground transition-colors duration-300 group-hover:border-foreground/15"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </MotionLink>
  );
}
