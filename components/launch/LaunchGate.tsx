"use client";

import { useEffect, useState, type ReactNode } from "react";
import { ComingSoon } from "@/components/launch/ComingSoon";
import { canOpenSite } from "@/lib/launch";

export function LaunchGate({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(() => canOpenSite());

  useEffect(() => {
    const tick = () => setOpen(canOpenSite(window.location.hostname));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  if (!open) return <ComingSoon />;
  return children;
}
