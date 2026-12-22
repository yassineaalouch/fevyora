"use client";

import { useState } from "react";
import { FillImage } from "@/components/catalog/FillImage";

export function ProductGallery({ images, alt }: { images: string[]; alt: string }) {
  const shots = images.filter(Boolean);
  const [index, setIndex] = useState(0);
  const current = shots[index] ?? shots[0];
  if (!current) return null;

  return (
    <div>
      <div className="relative aspect-[3/4] overflow-hidden rounded-[28px] bg-beige">
        <FillImage
          src={current}
          alt={alt}
          sizes="(min-width: 1024px) 50vw, 100vw"
          preload={index === 0}
        />
      </div>
      {shots.length > 1 ? (
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
          {shots.map((src, shot) => (
            <button
              key={src}
              type="button"
              aria-label={`Photo ${shot + 1}`}
              aria-pressed={shot === index}
              onClick={() => setIndex(shot)}
              className={`relative h-20 w-16 shrink-0 overflow-hidden rounded-xl bg-beige ${
                shot === index ? "ring-2 ring-burgundy" : "opacity-80"
              }`}
            >
              <FillImage src={src} alt="" sizes="64px" />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
