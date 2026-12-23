import type { Benefit, Collection, NavLink, Product } from "@/lib/types";
import { catalogProducts } from "@/lib/catalog";

function pageImage(filename: string) {
  return `/images/${encodeURIComponent("pages images")}/${encodeURIComponent(filename)}`;
}

/**
 * Visuels du dossier public/images/pages images.
 * Le nom de chaque fichier indique son emplacement.
 */
export const images = {
  hero: pageImage("home page hero section image.webp"),
  abayas: pageImage("home page nos collections image1.webp"),
  ensembles: pageImage("home page nos collections image2.webp"),
  jupes: pageImage("home page nos collections image3.webp"),
  manteaux: pageImage("home page nos collections image4.webp"),
  vision: pageImage("home page Une marque, une vision section image.webp"),
  boutiqueHero: pageImage("boutique page hero section image.webp"),
  boutiqueNewsletter: pageImage("boutique page Restez connect\u00e9c section image.webp"),
  fabric: pageImage("fabric.webp"),
  productSage: pageImage("boutique prodact image 1.webp"),
  productRuffle: pageImage("boutique prodact image 2.webp"),
  productCoat: pageImage("boutique prodact image3.webp"),
} as const;

export const benefits: Benefit[] = [
  { title: "Livraison gratuite", text: "Partout au Maroc", icon: "truck" },
  { title: "Paiement à la livraison", text: "En espèces, à la réception", icon: "wallet" },
  { title: "Commande confirmée par téléphone", text: "Nous vous appelons avant l'envoi", icon: "phone" },
];
function photoOf(slug: string) {
  const product = catalogProducts.find((item) => item.slug === slug);
  if (!product) throw new Error(`Produit introuvable : ${slug}`);
  return { image: product.image, imageAlt: product.imageAlt };
}

const allCollections: Collection[] = [
  {
    slug: "vestes-manteaux",
    name: "Vestes & Manteaux",
    description: "Manteaux ceinturés, capes à capuche, trenchs et vestes courtes.",
    ...photoOf("manteau-bordeaux"),
  },
  {
    slug: "ensembles",
    name: "Ensembles",
    description: "Une veste, une jupe ou un pantalon, déjà accordés.",
    ...photoOf("ensemble-saharienne-ivoire"),
  },
  {
    slug: "jupes-tops",
    name: "Jupes & Tops",
    description: "Jupes midi à carreaux, polos et pulls en maille.",
    ...photoOf("jupe-tartan-marron"),
  },
  {
    slug: "abayas-robes",
    name: "Abayas & Robes",
    description: "Des silhouettes longues et fluides.",
    ...photoOf("robe-capuche-bordeaux"),
  },
];

/** Une collection n'apparaît sur le site que si elle contient au moins une pièce. */
export const collections = allCollections.filter((collection) =>
  catalogProducts.some((product) => product.collection === collection.slug),
);
export const catalogColors = [
  { id: "noir", label: "Noir", hex: "#2a2422" },
  { id: "ivoire", label: "Ivoire", hex: "#f4e7da" },
  { id: "bordeaux", label: "Bordeaux", hex: "#6e2434" },
  { id: "olive", label: "Olive", hex: "#6d7344" },
  { id: "vert", label: "Vert", hex: "#1f4a38" },
  { id: "chocolat", label: "Chocolat", hex: "#6b4632" },
  { id: "sauge", label: "Sauge", hex: "#8ea396" },
  { id: "bleu", label: "Bleu", hex: "#2c3e5a" },
  { id: "rose", label: "Rose", hex: "#d7a7a8" },
  { id: "gris", label: "Gris", hex: "#8d8a86" },
  { id: "taupe", label: "Taupe", hex: "#a89880" },
  { id: "beige", label: "Beige", hex: "#bf9d84" },
  { id: "jaune", label: "Jaune", hex: "#c6a15b" },
  { id: "lavande", label: "Lavande", hex: "#a3a8be" },
] as const;

export const products: Product[] = catalogProducts;

export const boutiqueLinks: NavLink[] = [
  { href: "/boutique", label: "Toute la boutique" },
  ...collections.map((collection) => ({
    href: `/collections/${collection.slug}`,
    label: collection.name,
  })),
];

export const collectionLinks: NavLink[] = [
  { href: "/collections", label: "Toutes les collections" },
  ...collections.map((collection) => ({
    href: `/collections/${collection.slug}`,
    label: collection.name,
  })),
];

export const mainNav: NavLink[] = [
  { href: "/", label: "Accueil" },
  { href: "/boutique", label: "Boutique", children: boutiqueLinks },
  { href: "/collections", label: "Collections", children: collectionLinks },
  { href: "/a-propos", label: "À propos" },
  { href: "/contact", label: "Contact" },
];

export const socialLinks = [
  { name: "Facebook", href: "https://www.facebook.com/fevyora/", icon: "facebook" },
  { name: "Instagram", href: "https://www.instagram.com/fevyora_officiel/", icon: "instagram" },
  { name: "TikTok", href: "https://www.tiktok.com/@fevyora", icon: "tiktok" },
] as const;

export function getCollection(slug: string) {
  return collections.find((collection) => collection.slug === slug);
}

export function getProductsByCollection(slug: string) {
  return products.filter((product) => product.collection === slug);
}

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function searchProducts(query: string) {
  const needle = query.trim().toLocaleLowerCase("fr");
  if (!needle) return products;
  return products.filter((product) => {
    const collection = getCollection(product.collection);
    const haystack = [product.name, product.detail, collection?.name ?? ""]
      .join(" ")
      .toLocaleLowerCase("fr");
    return haystack.includes(needle);
  });
}
