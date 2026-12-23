"use client";

import { useRef, useState } from "react";
import { DiscountBadge } from "@/components/catalog/DiscountBadge";
import { FillImage } from "@/components/catalog/FillImage";
import { PhotoNote } from "@/components/catalog/PhotoNote";
import { useLiveProducts } from "@/lib/live";

/** Mobile : photos à faire glisser. Ordinateur : grille de deux colonnes. */
export function ProductGallery({
  images,
  alt,
  slug,
  price,
  compareAt,
}: {
  images: string[];
  alt: string;
  slug?: string;
  price?: number;
  compareAt?: number;
}) {
  const catalog = useLiveProducts();
  const live = slug ? catalog.find((item) => item.slug === slug) : undefined;
  const shownPrice = live?.price ?? price;
  const shownCompareAt = live?.compareAt ?? compareAt;
  const shots = images.filter(Boolean);
  const trackRef = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);
  if (shots.length === 0) return null;

  return (
    <div className="-mx-5 sm:mx-0">
      <ul
        ref={trackRef}
        tabIndex={0}
        aria-label="Photos de la pièce"
        onScroll={(event) => {
          const track = event.currentTarget;
          setIndex(Math.round(track.scrollLeft / track.clientWidth));
        }}
        className="scrollbar-none flex snap-x snap-mandatory overflow-x-auto lg:grid lg:grid-cols-2 lg:gap-3 lg:overflow-visible"
      >
        {shots.map((src, shot) => (
          <li
            key={src}
            className="relative aspect-[3/4] w-full shrink-0 snap-center overflow-hidden bg-cream-deep sm:rounded-[6px]"
          >
            <FillImage
              src={src}
              alt={shot === 0 ? alt : `${alt}, photo ${shot + 1}`}
              sizes="(min-width: 1024px) 30vw, 100vw"
              preload={shot === 0}
            />
            {shot === 0 && shownPrice ? (
              <DiscountBadge price={shownPrice} compareAt={shownCompareAt} />
            ) : null}
          </li>
        ))}
      </ul>
      <PhotoNote className="mt-2 px-5 sm:px-0" />
      {shots.length > 1 ? (
        <div className="flex justify-center lg:hidden">
          {shots.map((src, shot) => (
            <button
              key={src}
              type="button"
              aria-label={`Voir la photo ${shot + 1}`}
              aria-current={shot === index ? "true" : undefined}
              onClick={() => {
                const track = trackRef.current;
                track?.scrollTo({ left: shot * track.clientWidth, behavior: "smooth" });
              }}
              className="grid h-11 w-11 place-items-center"
            >
              <span className={`h-0.5 w-7 ${shot === index ? "bg-burgundy" : "bg-ink/20"}`} />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
