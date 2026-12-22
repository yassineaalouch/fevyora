import type { Benefit, Collection, HeroSlide, NavLink, Product } from "@/lib/types";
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
  fabric: pageImage("fabric.jpg"),
  productSage: pageImage("boutique prodact image 1.webp"),
  productRuffle: pageImage("boutique prodact image 2.webp"),
  productCoat: pageImage("boutique prodact image3.webp"),
} as const;

export const heroSlides: HeroSlide[] = [
  {
    id: "burgundy",
    eyebrow: "New collection",
    title: ["Modern", "Modest Style"],
    description: "Élégance intemporelle,\npour une femme d'aujourd'hui.",
    cta: "Découvrir la collection",
    href: "/collections",
    image: "/images/home/hero-burgundy.jpg",
    imageAlt:
      "Femme en robe longue bordeaux et hijab assorti, sac crème, dans une galerie d'arches",
  },
  {
    id: "ivoire",
    eyebrow: "Les ensembles",
    title: ["Lumière", "Ivoire"],
    description: "Des silhouettes fluides,\npensées pour le quotidien.",
    cta: "Voir les ensembles",
    href: "/collections/ensembles",
    image: "/images/home/hero-ivoire.jpg",
    imageAlt: "Femme en robe longue ivoire et hijab assorti, dans une galerie d'arches",
  },
  {
    id: "olive",
    eyebrow: "Cette saison",
    title: ["Coupes", "Enveloppantes"],
    description: "Manteaux, capes et trenches,\nlivrés partout au Maroc.",
    cta: "Découvrir les manteaux",
    href: "/collections/vestes-manteaux",
    image: "/images/home/hero-olive.jpg",
    imageAlt: "Femme en robe longue olive et hijab assorti, dans une colonnade de pierre",
  },
];

export const benefits: Benefit[] = [
  {
    title: "Qualité Premium",
    text: "Des tissus d'exception",
    icon: "gem",
  },
  {
    title: "Livraison partout au Maroc",
    text: "Expédition vers toutes les villes",
    icon: "truck",
  },
  {
    title: "Paiement à la livraison",
    text: "En espèces",
    icon: "shield",
  },
  {
    title: "Service client dédié",
    text: "Toujours à votre écoute",
    icon: "headset",
  },
];

export const collections: Collection[] = [
  {
    slug: "abayas-robes",
    name: "Abayas & Robes",
    description:
      "Des silhouettes longues et fluides, avec des détails contemporains : volants, tombés amples et finitions soignées.",
    image: images.abayas,
    imageAlt:
      "Femme en hijab noir, blouse bordeaux à volants et longue jupe noire sous une arche",
  },
  {
    slug: "ensembles",
    name: "Ensembles",
    description:
      "Vestes courtes, jupes volumineuses et harmonies de tons pour une allure complète, élégante sans effort.",
    image: images.ensembles,
    imageAlt:
      "Femme en hijab ivoire, veste courte boutonnée et longue jupe chocolat",
  },
  {
    slug: "jupes-tops",
    name: "Jupes & Tops",
    description:
      "Des volumes doux et des hauts raffinés, à porter ensemble ou à composer selon le moment.",
    image: images.jupes,
    imageAlt:
      "Femme en hijab olive, blouse olive et longue jupe ivoire avec ceinture chaîne",
  },
  {
    slug: "vestes-manteaux",
    name: "Vestes & Manteaux",
    description:
      "Des coupes nettes et des matières enveloppantes pour prolonger la saison avec caractère.",
    image: images.manteaux,
    imageAlt:
      "Femme en hijab noir portant un long manteau bordeaux sur une robe noire",
  },
];

export const catalogColors = [
  { id: "noir", label: "Noir", hex: "#2a2422" },
  { id: "ivoire", label: "Ivoire", hex: "#f4e7da" },
  { id: "bordeaux", label: "Bordeaux", hex: "#6e2434" },
  { id: "olive", label: "Olive", hex: "#6d7344" },
  { id: "chocolat", label: "Chocolat", hex: "#6b4632" },
  { id: "sauge", label: "Sauge", hex: "#8ea396" },
  { id: "bleu", label: "Bleu", hex: "#2c3e5a" },
  { id: "rose", label: "Rose", hex: "#d7a7a8" },
  { id: "gris", label: "Gris", hex: "#8d8a86" },
  { id: "taupe", label: "Taupe", hex: "#a89880" },
  { id: "jaune", label: "Jaune", hex: "#c6a15b" },
  { id: "lavande", label: "Lavande", hex: "#a3a8be" },
] as const;

export const catalogSizes = ["XS", "S", "M", "L", "XL", "XXL"] as const;

export const products: Product[] = catalogProducts;

export const boutiqueLinks: NavLink[] = [
  { href: "/boutique", label: "Nouveautés" },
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
