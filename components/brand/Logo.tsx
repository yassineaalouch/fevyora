import type { CSSProperties } from "react";

type LogoProps = {
  tone?: "dark" | "light";
  size?: "lg" | "md" | "sm";
};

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

export function Logo({ tone = "dark", size = "md" }: LogoProps) {
  const color = tone === "light" ? "text-ivory" : "text-ink";
  const word = {
    sm: "text-[1.2rem] tracking-[0.2em]",
    md: "text-[1.45rem] tracking-[0.22em] sm:text-[1.65rem]",
    lg: "text-[1.7rem] tracking-[0.22em] sm:text-[1.9rem] sm:tracking-[0.26em] lg:text-[2.15rem] lg:tracking-[0.28em]",
  }[size];
  const mark = {
    sm: "mb-1 h-5 w-5",
    md: "mb-1.5 h-6 w-6 sm:h-7 sm:w-7",
    lg: "mb-1.5 h-8 w-8 sm:h-9 sm:w-9",
  }[size];
  const tag =
    size === "lg"
      ? "mt-1.5 text-[8px] tracking-[0.42em] sm:text-[9px] sm:tracking-[0.48em]"
      : "mt-1 text-[8px] tracking-[0.38em] sm:text-[9px]";

  return (
    <span className={`inline-flex flex-col items-center leading-none ${color}`}>
      <span className={`block bg-current ${mark}`} style={markMaskStyle} aria-hidden="true" />
      <span className={`font-serif font-medium uppercase ${word}`}>FEVYORA</span>
      <span className={`font-medium uppercase ${tag}`}>More than fashion</span>
    </span>
  );
}
