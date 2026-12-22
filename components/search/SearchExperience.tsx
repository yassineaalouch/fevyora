"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ProductGrid } from "@/components/catalog/ProductGrid";
import { groupProducts } from "@/lib/families";
import { useLiveProducts } from "@/lib/live";
import { metaSearch } from "@/lib/meta";

export function SearchExperience() {
  const params = useSearchParams();
  const router = useRouter();
  const query = params.get("q") ?? "";
  const [value, setValue] = useState(query);
  const catalog = useLiveProducts();
  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const list = needle
      ? catalog.filter((product) => `${product.name} ${product.detail} ${product.collection}`.toLowerCase().includes(needle))
      : catalog;
    return groupProducts(list);
  }, [catalog, query]);

  useEffect(() => {
    setValue(query);
  }, [query]);

  useEffect(() => {
    if (query.trim()) metaSearch(query);
  }, [query]);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next = value.trim();
    router.push(next ? `/recherche?q=${encodeURIComponent(next)}` : "/recherche");
  };

  return (
    <div>
      <form onSubmit={onSubmit} role="search" className="mb-10 flex flex-col gap-3 sm:flex-row">
        <label htmlFor="search-page" className="sr-only">
          Rechercher un article
        </label>
        <input
          id="search-page"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder="Rechercher un article..."
          className="h-12 flex-1 rounded-[6px] border border-beige bg-ivory px-5 text-base outline-none"
        />
        <button
          type="submit"
          className="h-12 rounded-[6px] bg-burgundy px-6 text-sm text-ivory transition hover:bg-wine"
        >
          Rechercher
        </button>
      </form>
      <p className="mb-6 text-sm text-muted">
        {query
          ? `${results.length} résultat${results.length > 1 ? "s" : ""} pour « ${query} »`
          : "Toutes les pièces de la saison"}
      </p>
      <ProductGrid products={results.flatMap((group) => group.variants)} />
    </div>
  );
}
