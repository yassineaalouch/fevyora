import { catalogColors } from "@/lib/data";
import type { Product } from "@/lib/types";

export type ProductGroup = {
  id: string;
  name: string;
  variants: Product[];
};

const families: { id: string; name: string; match: (slug: string) => boolean }[] = [
  { id: "cape", name: "Cape", match: (slug) => slug.startsWith("cape-") },
  { id: "manteau-cuir", name: "Manteau cuir", match: (slug) => slug.startsWith("manteau-cuir-") },
  { id: "manteau-long", name: "Manteau long", match: (slug) => slug.startsWith("manteau-long-") },
  { id: "robe-capuche", name: "Robe à capuche", match: (slug) => slug.startsWith("robe-capuche-") },
  {
    id: "manteau",
    name: "Manteau",
    match: (slug) => slug === "manteau-vert" || slug === "manteau-bleu" || slug === "manteau-bordeaux" || slug === "manteau-camel",
  },
  { id: "veste-cuir", name: "Veste cuir", match: (slug) => slug.startsWith("veste-cuir-") },
  { id: "gilet", name: "Gilet", match: (slug) => slug.startsWith("gilet-") },
  {
    id: "ensemble-saharienne",
    name: "Ensemble saharienne",
    match: (slug) => slug.startsWith("ensemble-saharienne-"),
  },
  {
    id: "ensemble-veste-jupe",
    name: "Ensemble veste et jupe",
    match: (slug) => slug.startsWith("ensemble-veste-jupe-"),
  },
  {
    id: "polo-maille",
    name: "Polo",
    match: (slug) => slug === "polo-ivoire" || slug === "polo-marine" || slug === "polo-bordeaux",
  },
  {
    id: "polo-court",
    name: "Polo manches courtes",
    match: (slug) => slug === "polo-ciel" || slug === "polo-taupe" || slug === "polo-marron",
  },
  { id: "pull-raye", name: "Pull rayé", match: (slug) => slug.startsWith("pull-raye-") },
  {
    id: "pull-manches",
    name: "Pull manches courtes",
    match: (slug) => slug.startsWith("pull-manches-courtes-"),
  },
  { id: "jupe-tartan", name: "Jupe tartan", match: (slug) => slug.startsWith("jupe-tartan-") },
];

export function familyOf(product: Product) {
  return families.find((family) => family.match(product.slug)) ?? { id: product.slug, name: product.name };
}

function isBordeaux(product: Product) {
  return product.colors?.includes("bordeaux") || product.slug.includes("bordeaux");
}

/** Bordeaux d'abord quand la pièce existe dans cette couleur. Sinon, l'ordre du catalogue reste. */
export function preferBordeaux(variants: Product[]) {
  const index = variants.findIndex(isBordeaux);
  if (index <= 0) return variants;
  const next = [...variants];
  const [bordeaux] = next.splice(index, 1);
  next.unshift(bordeaux);
  return next;
}

export function groupProducts(products: Product[]): ProductGroup[] {
  const groups: ProductGroup[] = [];
  const index = new Map<string, ProductGroup>();

  for (const product of products) {
    const family = familyOf(product);
    const existing = index.get(family.id);
    if (existing) {
      existing.variants.push(product);
      continue;
    }
    const group: ProductGroup = { id: family.id, name: family.name, variants: [product] };
    index.set(family.id, group);
    groups.push(group);
  }

  return groups.map((group) => {
    const variants = preferBordeaux(group.variants);
    return variants.length === 1 ? { ...group, name: variants[0].name, variants } : { ...group, variants };
  });
}

export function siblingsOf(product: Product, catalog: Product[]) {
  const family = familyOf(product);
  const variants = catalog.filter((item) => familyOf(item).id === family.id);
  return preferBordeaux(variants.length > 0 ? variants : [product]);
}

export function swatchFor(product: Product) {
  const id = product.colors?.[0];
  const known = catalogColors.find((color) => color.id === id);
  return {
    id: id ?? product.slug,
    label: known?.label ?? product.name,
    hex: known?.hex ?? "#c8b8ae",
  };
}
