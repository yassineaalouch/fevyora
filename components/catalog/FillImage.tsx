"use client";

import Image from "next/image";
import { useState } from "react";

export function FillImage({
  src,
  alt,
  sizes,
  className = "",
  preload = false,
}: {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  preload?: boolean;
}) {
  const [failedSrc, setFailedSrc] = useState("");
  if (!src || failedSrc === src) return <span className="absolute inset-0 bg-beige" />;
  if (src.startsWith("http://") || src.startsWith("https://")) {
    return (
      <img
        src={src}
        alt={alt}
        className={`absolute inset-0 h-full w-full object-cover ${className}`}
        onError={() => setFailedSrc(src)}
      />
    );
  }
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      preload={preload}
      className={`object-cover ${className}`}
      onError={() => setFailedSrc(src)}
    />
  );
}
