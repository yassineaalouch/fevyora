"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { remainingMs, splitRemaining } from "@/lib/launch";

const markMaskStyle: CSSProperties = {
  WebkitMaskImage: "url(/images/logo/mark.webp)",
  maskImage: "url(/images/logo/mark.webp)",
  WebkitMaskSize: "contain",
  maskSize: "contain",
  WebkitMaskRepeat: "no-repeat",
  maskRepeat: "no-repeat",
  WebkitMaskPosition: "center",
  maskPosition: "center",
};

const UNITS = [
  { key: "days", label: "Jours" },
  { key: "hours", label: "Heures" },
  { key: "minutes", label: "Minutes" },
  { key: "seconds", label: "Secondes" },
] as const;

function pad(value: number) {
  return String(value).padStart(2, "0");
}

export function ComingSoon() {
  const [left, setLeft] = useState<{ days: number; hours: number; minutes: number; seconds: number } | null>(null);

  useEffect(() => {
    const tick = () => setLeft(splitRemaining(remainingMs()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;
    const previous = {
      htmlOverflow: html.style.overflow,
      bodyOverflow: body.style.overflow,
      htmlHeight: html.style.height,
      bodyHeight: body.style.height,
      htmlOverscroll: html.style.overscrollBehavior,
      bodyOverscroll: body.style.overscrollBehavior,
    };

    html.style.overflow = "hidden";
    body.style.overflow = "hidden";
    html.style.height = "100%";
    body.style.height = "100%";
    html.style.overscrollBehavior = "none";
    body.style.overscrollBehavior = "none";

    return () => {
      html.style.overflow = previous.htmlOverflow;
      body.style.overflow = previous.bodyOverflow;
      html.style.height = previous.htmlHeight;
      body.style.height = previous.bodyHeight;
      html.style.overscrollBehavior = previous.htmlOverscroll;
      body.style.overscrollBehavior = previous.bodyOverscroll;
    };
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden bg-[#f4e6dc] text-burgundy">
      <picture>
        <source media="(min-width: 768px)" srcSet="/images/launch/silk-ivory.jpg" />
        <img
          src="/images/launch/silk-ivory-mobile.jpg"
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
      </picture>

      <div className="relative z-10 flex h-full items-center justify-center p-[clamp(0.55rem,2vh,1.75rem)]">
        <div className="flex h-full w-full max-w-[1120px] flex-col items-center justify-center border border-burgundy/75 px-[clamp(0.7rem,3vw,2.5rem)] py-[clamp(0.7rem,2.6vh,3.25rem)] text-center">
          <span
            className="block h-[clamp(2.8rem,11vh,5.4rem)] w-[clamp(2.8rem,11vh,5.4rem)] bg-burgundy"
            style={markMaskStyle}
            aria-hidden="true"
          />
          <p className="mt-[clamp(0.4rem,1.4vh,1rem)] font-serif text-[clamp(1.35rem,4.6vh,2.85rem)] leading-none font-medium tracking-[0.28em] uppercase">
            FEVYORA
          </p>
          <p className="mt-[clamp(0.35rem,1.1vh,0.7rem)] flex items-center gap-[clamp(0.45rem,1.4vw,0.75rem)] text-[clamp(8px,1.45vh,11px)] tracking-[0.38em] uppercase">
            <span className="h-px w-[clamp(1.25rem,4vw,2.5rem)] bg-burgundy/70" aria-hidden="true" />
            More than fashion
            <span className="h-px w-[clamp(1.25rem,4vw,2.5rem)] bg-burgundy/70" aria-hidden="true" />
          </p>

          <h1 className="mt-[clamp(0.85rem,3.4vh,3rem)] font-serif text-[clamp(1.35rem,min(6.2vh,7.4vw),4.35rem)] leading-[1.12] font-medium">
            <span className="block whitespace-nowrap">La boutique ouvre</span>
            <span className="block whitespace-nowrap">très bientôt</span>
          </h1>

          <div
            className="mt-[clamp(0.85rem,3.4vh,3rem)] flex items-start justify-center gap-[clamp(0.25rem,1vw,0.75rem)]"
            role="timer"
            aria-atomic="true"
          >
            {UNITS.map((unit, index) => (
              <div key={unit.key} className="flex items-start gap-[clamp(0.25rem,1vw,0.75rem)]">
                {index > 0 ? (
                  <span
                    className="pt-[0.15em] font-serif text-[clamp(1.35rem,5.2vh,2.75rem)] leading-none"
                    aria-hidden="true"
                  >
                    :
                  </span>
                ) : null}
                <div className="flex min-w-[clamp(2.15rem,8vw,4.1rem)] flex-col items-center">
                  <span className="font-serif text-[clamp(1.55rem,6vh,3.35rem)] leading-none tracking-[0.04em]">
                    {left ? pad(left[unit.key]) : "--"}
                  </span>
                  <span className="mt-[clamp(0.3rem,1vh,0.5rem)] text-[clamp(7px,1.35vh,10px)] tracking-[0.22em] uppercase">
                    {unit.label}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-[clamp(0.85rem,3.4vh,2.5rem)] flex flex-wrap items-center justify-center gap-3">
            <a
              href="https://www.instagram.com/fevyora_officiel/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center rounded-[6px] bg-burgundy px-6 text-sm text-ivory"
            >
              Suivre l&apos;ouverture sur Instagram
            </a>
            <a
              href="https://wa.me/212637289306"
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center rounded-[6px] border border-burgundy/60 px-5 text-sm text-burgundy"
            >
              WhatsApp · 06 37 28 93 06
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
