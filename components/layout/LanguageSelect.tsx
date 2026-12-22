"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

const languages = ["Français"] as const;

export function LanguageSelect({
  tone = "on-light",
  placement = "up",
  compact = false,
}: {
  tone?: "on-dark" | "on-light";
  placement?: "up" | "down";
  compact?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [language, setLanguage] = useState<(typeof languages)[number]>("Français");
  const rootRef = useRef<HTMLDivElement>(null);
  const listId = useId();
  const label = compact ? "FR" : language;

  useEffect(() => {
    if (!open) return;

    const onPointer = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        className={`inline-flex items-center gap-1.5 transition ${
          tone === "on-dark" ? "text-ivory hover:text-white" : "text-ink/80 hover:text-ink"
        }`}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((value) => !value)}
      >
        {label}
        <ChevronDown className={`h-3.5 w-3.5 transition ${open ? "rotate-180" : ""}`} aria-hidden="true" />
      </button>
      {open ? (
        <ul
          id={listId}
          role="listbox"
          aria-label="Langue"
          className={`absolute right-0 z-30 min-w-36 overflow-hidden rounded-xl border border-ink/10 bg-ivory py-1 text-ink shadow-lg ${
            placement === "down" ? "top-full mt-2" : "bottom-full mb-2"
          }`}
        >
          {languages.map((item) => (
            <li key={item} role="option" aria-selected={item === language}>
              <button
                type="button"
                className="flex w-full items-center justify-between px-3 py-2 text-left text-sm hover:bg-cream"
                onClick={() => {
                  setLanguage(item);
                  setOpen(false);
                }}
              >
                {item}
                {item === language ? <span aria-hidden="true">✓</span> : null}
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
