"use client";

import { useState } from "react";
import type { ListingImage } from "@/types/listing";

interface GalleryProps {
  images: readonly ListingImage[];
}

export function Gallery({ images }: GalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = images[activeIndex] ?? images[0];

  if (!active) return null;

  return (
    <div className="overflow-hidden rounded-lg border border-border bg-surface">
      <div className="border-b border-border bg-surface-muted">
        <img
          src={active.src}
          alt={active.alt}
          width={800}
          height={500}
          className="aspect-[16/10] w-full object-cover"
        />
      </div>

      <div className="flex flex-col gap-3 p-4">
        <p className="text-xs text-ink-muted">{active.caption}</p>

        {images.length > 1 && (
          <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4" role="group" aria-label="Select gallery image">
            {images.map((img, idx) => {
              const selected = idx === activeIndex;
              return (
                <button
                  key={img.src}
                  type="button"
                  aria-pressed={selected}
                  aria-label={`Show image ${idx + 1}: ${img.caption}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`min-h-[44px] overflow-hidden rounded-md border p-0.5 transition-colors ${
                    selected
                      ? "border-2 border-bronze-dark bg-surface-muted"
                      : "border-border-strong bg-surface hover:bg-surface-muted"
                  }`}
                >
                  <img
                    src={img.src}
                    alt=""
                    aria-hidden="true"
                    width={200}
                    height={125}
                    className="aspect-[16/10] w-full rounded-sm object-cover"
                  />
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
