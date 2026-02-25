"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface ImageGalleryProps {
  images: string[];
  title?: string;
}

export function ImageGallery({ images, title = "Image" }: ImageGalleryProps) {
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
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
        {images.map((src, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setExpandedIndex(i)}
            className="group relative w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-foreground/20 focus-visible:ring-offset-2 rounded-lg overflow-hidden"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border-2 border-foreground/15 bg-muted/20 shadow-sm transition-all duration-300 group-hover:shadow-md group-hover:-translate-y-0.5 cursor-pointer">
              <Image
                src={src}
                alt={`${title} ${i + 1}`}
                fill
                className="object-contain"
                sizes="(max-width: 640px) 100vw, 50vw"
              />
            </div>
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
            className="relative flex items-center justify-center w-[85vw] h-[90vh] max-w-[85vw] max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={images[expandedIndex]}
              alt={`${title} ${expandedIndex + 1}`}
              fill
              className="object-contain rounded-lg shadow-2xl"
              sizes="85vw"
              onClick={(e) => e.stopPropagation()}
            />
          </div>
        </div>
      )}
    </>
  );
}
