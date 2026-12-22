import type { MetadataRoute } from "next";
import { collections, products } from "@/lib/data";
import { siteUrl } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/boutique/", "/collections/", "/a-propos/", "/contact/", "/livraison/", "/confidentialite/"];
  return [
    ...pages.map((path) => ({ url: `${siteUrl}${path}` })),
    ...collections.map((item) => ({ url: `${siteUrl}/collections/${item.slug}/` })),
    ...products.map((item) => ({ url: `${siteUrl}/produit/${item.slug}/`, images: [`${siteUrl}${item.image}`] })),
  ];
}
