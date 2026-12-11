"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface ProjectImageGalleryProps {
  images: string[];
  titles?: string[];
  projectTitle: string;
  /** CSS aspect-ratio for each tile, e.g. "9 / 16". Defaults to a phone screen. */
  aspect?: string;
  /** "phone" = narrow portrait tiles (default). "wide" = two big landscape tiles. */
  layout?: "phone" | "wide";
}

export function ProjectImageGallery({
  images,
  titles,
  projectTitle,
  aspect = "393 / 852",
  layout = "phone",
}: ProjectImageGalleryProps) {
  const wide = layout === "wide";
  // Keep the row full: 3 shots get 3 columns, not 4 with a hole in it.
  const phoneColumns =
    images.length <= 1
      ? "sm:grid-cols-1"
      : images.length === 2
        ? "sm:grid-cols-2"
        : images.length === 3
          ? "sm:grid-cols-3"
          : "sm:grid-cols-4";
  const columns = wide ? "sm:grid-cols-2" : phoneColumns;

  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const goPrev = useCallback(() => {
    if (expandedIndex === null) return;
    setExpandedIndex((i) => (i === null ? 0 : i === 0 ? images.length - 1 : i - 1));
  }, [expandedIndex, images.length]);

  const goNext = useCallback(() => {
    if (expandedIndex === null) return;
    setExpandedIndex((i) => (i === null ? 0 : i === images.length - 1 ? 0 : i + 1));
  }, [expandedIndex, images.length]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (expandedIndex === null) return;
      if (e.key === "Escape") setExpandedIndex(null);
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };
    if (expandedIndex !== null) {
      document.addEventListener("keydown", handleKey);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [expandedIndex, goPrev, goNext]);

  return (
    <>
      <div
        className={`grid ${wide ? "grid-cols-1" : "grid-cols-2"} ${columns} gap-6 sm:gap-8 md:gap-10 justify-items-center`}
      >
        {images.map((src, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setExpandedIndex(i)}
            className={`group relative w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-foreground/20 focus-visible:ring-offset-2 rounded-lg ${
              wide ? "" : "max-w-[240px] sm:max-w-[280px] md:max-w-[320px]"
            }`}
          >
            <div
              style={{ aspectRatio: aspect }}
              className="relative w-full overflow-hidden rounded-2xl border border-border shadow-[0_25px_50px_-18px_rgba(0,0,0,0.3)] dark:shadow-[0_25px_50px_-12px_rgba(0,0,0,0.6)] transition-all duration-500 group-hover:shadow-[0_34px_64px_-18px_rgba(0,0,0,0.4)] group-hover:-translate-y-1.5 cursor-pointer"
            >
              <Image
                src={src}
                alt={titles?.[i] ?? `${projectTitle} screen ${i + 1}`}
                fill
                className="object-cover"
                sizes="(max-width: 640px) 240px, (max-width: 768px) 280px, 320px"
              />
            </div>
            {titles?.[i] && (
              <p className="mt-3 text-center font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                {titles[i]}
              </p>
            )}
          </button>
        ))}
      </div>

      {expandedIndex !== null && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4"
          onClick={() => setExpandedIndex(null)}
          aria-modal="true"
          role="dialog"
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              goPrev();
            }}
            className="absolute left-2 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-white/10 text-white hover:bg-white/25 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            aria-label="Previous image"
          >
            <ChevronLeft className="h-8 w-8 sm:h-10 sm:w-10" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              goNext();
            }}
            className="absolute right-2 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-white/10 text-white hover:bg-white/25 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            aria-label="Next image"
          >
            <ChevronRight className="h-8 w-8 sm:h-10 sm:w-10" />
          </button>

          <div
            className="relative flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="relative rounded-lg shadow-2xl overflow-hidden"
              style={{
                aspectRatio: aspect,
                maxWidth: "85vw",
                maxHeight: "90vh",
                height: "90vh",
              }}
            >
              <Image
                src={images[expandedIndex]}
                alt={titles?.[expandedIndex] ?? `${projectTitle} screen ${expandedIndex + 1}`}
                fill
                className="object-contain rounded-lg"
                sizes="85vw"
                onClick={(e) => e.stopPropagation()}
              />
            </div>
            {titles?.[expandedIndex] && (
              <p className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-sm text-white/90 font-medium whitespace-nowrap">
                {titles[expandedIndex]}
              </p>
            )}
          </div>
        </div>
      )}
    </>
  );
}
