"use client";

import { useEffect } from "react";
import { metaViewCategory } from "@/lib/meta";

export function MetaViewCategory({ name, slugs }: { name: string; slugs: string[] }) {
  useEffect(() => {
    metaViewCategory(name, slugs);
  }, [name, slugs]);
  return null;
}
