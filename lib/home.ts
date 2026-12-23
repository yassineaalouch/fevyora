import { products } from "@/lib/data";
import { groupProducts, type ProductGroup } from "@/lib/families";

export type SignaturePick = { group: ProductGroup; preferredSlug: string };

const groups = groupProducts(products);

function pick(slug: string): SignaturePick {
  const group = groups.find((entry) => entry.variants.some((variant) => variant.slug === slug));
  if (!group) throw new Error(`Produit introuvable : ${slug}`);
  return { group, preferredSlug: slug };
}

export function productBySlug(slug: string) {
  const product = products.find((item) => item.slug === slug);
  if (!product) throw new Error(`Produit introuvable : ${slug}`);
  return product;
}

/** Choix éditorial, sans lien avec un classement des ventes. */
export const signaturePicks = [
  "manteau-bordeaux",
  "ensemble-saharienne-ivoire",
  "cape-bordeaux",
  "jupe-tartan-bordeaux",
  "manteau-cuir-bordeaux",
  "polo-bordeaux",
  "ensemble-maille-bleu",
  "veste-cuir-bordeaux",
].map(pick);

/** Deux pièces vendues séparément, à porter ensemble. */
export const lookPicks = ["polo-bordeaux", "jupe-tartan-bordeaux"].map(pick);
