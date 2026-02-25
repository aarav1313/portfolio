"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface ProjectImageGalleryProps {
  images: string[];
  titles?: string[];
  projectTitle: string;
}

export function ProjectImageGallery({ images, titles, projectTitle }: ProjectImageGalleryProps) {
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
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8 md:gap-10 justify-items-center">
        {images.map((src, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setExpandedIndex(i)}
            className="group relative w-full max-w-[240px] sm:max-w-[280px] md:max-w-[320px] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-foreground/20 focus-visible:ring-offset-2 rounded-lg"
          >
            <div className="relative aspect-[393/852] w-full overflow-hidden rounded-lg border-2 border-foreground/15 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.15)] dark:shadow-[0_25px_50px_-12px_rgba(0,0,0,0.4)] transition-all duration-300 group-hover:shadow-[0_32px_64px_-12px_rgba(0,0,0,0.2)] dark:group-hover:shadow-[0_32px_64px_-12px_rgba(0,0,0,0.5)] group-hover:-translate-y-1 cursor-pointer">
              <Image
                src={src}
                alt={titles?.[i] ?? `${projectTitle} screen ${i + 1}`}
                fill
                className="object-cover"
                sizes="(max-width: 640px) 240px, (max-width: 768px) 280px, 320px"
              />
            </div>
            {titles?.[i] && (
              <p className="mt-2 text-center text-sm text-muted-foreground font-medium">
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
                width: "min(85vw, calc(90vh * 393 / 852))",
                height: "min(90vh, calc(85vw * 852 / 393))",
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
