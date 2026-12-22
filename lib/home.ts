import { groupProducts, type ProductGroup } from "@/lib/families";
import { products } from "@/lib/data";

export type HomeCategory = {
  name: string;
  href: string;
  image: string;
  imageAlt: string;
};

export type BestSellerPick = {
  group: ProductGroup;
  preferredSlug: string;
  badge?: string;
};

function productBySlug(slug: string) {
  const product = products.find((item) => item.slug === slug);
  if (!product) throw new Error(`Produit introuvable : ${slug}`);
  return product;
}

function category(name: string, href: string, slug: string): HomeCategory {
  const product = productBySlug(slug);
  return { name, href, image: product.image, imageAlt: product.imageAlt };
}

export const homeCategories: HomeCategory[] = [
  category("Manteaux", "/collections/vestes-manteaux", "manteau-bordeaux"),
  category("Ensembles", "/collections/ensembles", "ensemble-saharienne-marron"),
  category("Jupes", "/collections/jupes-tops", "jupe-tartan-marron"),
  category("Nouveautés", "/boutique", "cape-noire"),
];

const featured: { slug: string; badge?: string }[] = [
  { slug: "cape-ivoire", badge: "Best Seller" },
  { slug: "manteau-vert" },
  { slug: "ensemble-saharienne-ivoire" },
  { slug: "polo-ivoire" },
];

const groups = groupProducts(products);

export const bestSellerPicks: BestSellerPick[] = featured.flatMap((item) => {
  const group = groups.find((entry) => entry.variants.some((variant) => variant.slug === item.slug));
  if (!group) return [];
  return [{ group, preferredSlug: item.slug, badge: item.badge }];
});
