"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

/** Vidéos : Mixkit, Stock Video Free License (usage commercial autorisé). */
export function FabricFilm() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const stopped = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Le fichier n'est chargé qu'à l'approche de la section.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          video.pause();
          return;
        }
        if (calm || stopped.current) return;
        video.play().catch(() => undefined);
      },
      { rootMargin: "100px" },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    stopped.current = !video.paused;
    if (video.paused) video.play().catch(() => undefined);
    else video.pause();
  };

  return (
    <section className="relative overflow-hidden bg-burgundy text-ivory" aria-labelledby="film-title">
      <picture>
        <source media="(min-width: 768px)" srcSet="/videos/etoffe-large.webp" />
        <img src="/videos/etoffe-mobile.webp" alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
      </picture>
      <video
        ref={videoRef}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        tabIndex={-1}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="absolute inset-0 h-full w-full object-cover"
      >
        <source src="/videos/etoffe-large.mp4" type="video/mp4" media="(min-width: 768px)" />
        <source src="/videos/etoffe-mobile.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-burgundy/70" />
      <div className="relative mx-auto flex min-h-[440px] max-w-3xl flex-col items-center justify-center px-5 py-20 text-center lg:min-h-[560px]">
        <h2 id="film-title" className="font-serif text-4xl leading-tight lg:text-6xl">
          Le bordeaux, la couleur de la maison
        </h2>
        <Link
          href="/collections/vestes-manteaux"
          className="mt-8 inline-flex h-12 items-center rounded-[6px] bg-ivory px-7 text-sm text-burgundy transition hover:bg-cream-deep"
        >
          Voir les manteaux
        </Link>
      </div>
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Mettre la vidéo en pause" : "Lire la vidéo"}
        className="absolute right-3 bottom-3 grid h-11 w-11 place-items-center text-ivory"
      >
        {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
      </button>
    </section>
  );
}
