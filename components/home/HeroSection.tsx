"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { heroSlides } from "@/lib/data";
import type { HeroSlide } from "@/lib/types";

function pad(value: number) {
  return String(value).padStart(2, "0");
}

function HeroCopy({ slide }: { slide: HeroSlide }) {
  return (
    <div key={slide.id} className="animate-rise">
      <p className="flex items-center gap-3 text-[11px] tracking-[0.36em] text-ink uppercase">
        <span className="h-px w-8 bg-ink/35" aria-hidden="true" />
        {slide.eyebrow}
        <span className="h-px w-8 bg-ink/35" aria-hidden="true" />
      </p>
      <h1 className="mt-4 font-serif text-[3.15rem] leading-[0.92] font-medium tracking-[-0.02em] text-[#3c2422] sm:text-6xl lg:text-[4rem]">
        <span className="block">{slide.title[0]}</span>
        <span className="block">{slide.title[1]}</span>
      </h1>
      <p className="mt-4 max-w-xs font-serif text-lg leading-snug text-ink/80 italic whitespace-pre-line lg:text-xl">
        {slide.description}
      </p>
      <Link
        href={slide.href}
        className="mt-6 inline-flex items-center gap-2 rounded-[10px] bg-burgundy px-5 py-3 text-sm text-ivory transition hover:bg-wine"
      >
        {slide.cta}
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    </div>
  );
}

function HeroControls({
  index,
  onPrev,
  onNext,
  className = "",
}: {
  index: number;
  onPrev: () => void;
  onNext: () => void;
  className?: string;
}) {
  return (
    <div className={`flex items-center gap-3 text-sm text-ink ${className}`}>
      <span className="tracking-[0.16em] tabular-nums">
        {pad(index + 1)} — {pad(heroSlides.length)}
      </span>
      <button
        type="button"
        className="grid h-9 w-9 place-items-center rounded-full border border-ink/15 bg-white/80 transition hover:bg-white"
        aria-label="Image précédente"
        onClick={onPrev}
      >
        <ChevronLeft className="h-4 w-4" />
      </button>
      <button
        type="button"
        className="grid h-9 w-9 place-items-center rounded-full border border-ink/15 bg-white/80 transition hover:bg-white"
        aria-label="Image suivante"
        onClick={onNext}
      >
        <ChevronRight className="h-4 w-4" />
      </button>
    </div>
  );
}

export function HeroSection() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const slide = heroSlides[index];

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches || paused || heroSlides.length < 2) return;

    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % heroSlides.length);
    }, 7000);

    return () => window.clearInterval(timer);
  }, [paused, index]);

  const go = (direction: -1 | 1) => {
    setIndex((current) => (current + direction + heroSlides.length) % heroSlides.length);
  };

  return (
    <section
      className="bg-cream"
      aria-roledescription="carousel"
      aria-label="Nouvelle collection FEVYORA"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative">
        <div className="relative h-[480px] overflow-hidden sm:h-[540px] lg:h-[min(700px,76vh)]">
          {heroSlides.map((item, itemIndex) => {
            const active = itemIndex === index;
            return (
              <Image
                key={item.id}
                src={item.image}
                alt={active ? item.imageAlt : ""}
                fill
                {...(itemIndex === 0 ? { preload: true as const } : {})}
                sizes="100vw"
                className={`object-cover object-[70%_center] transition-opacity duration-700 lg:object-[center_40%] ${
                  active ? "opacity-100" : "opacity-0"
                }`}
                aria-hidden={!active}
              />
            );
          })}
          <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-[50%] bg-gradient-to-r from-[#f6efe8]/85 via-[#f6efe8]/40 to-transparent lg:block" />
        </div>
        <Container className="relative py-7 lg:absolute lg:inset-0 lg:flex lg:items-center lg:py-0">
          <div className="max-w-[26rem]">
            <HeroCopy slide={slide} />
          </div>
          <HeroControls
            index={index}
            onPrev={() => go(-1)}
            onNext={() => go(1)}
            className="mt-6 lg:absolute lg:bottom-7 lg:left-10 lg:mt-0"
          />
        </Container>
      </div>
    </section>
  );
}
