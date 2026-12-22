export type NavLink = {
  href: string;
  label: string;
  children?: NavLink[];
};

export type Collection = {
  slug: string;
  name: string;
  description: string;
  image: string;
  imageAlt: string;
};

export type Product = {
  slug: string;
  name: string;
  price: number;
  compareAt?: number;
  collection: string;
  image: string;
  gallery?: string[];
  imageAlt: string;
  detail: string;
  badge?: string;
  rating?: number;
  reviews?: number;
  sizes?: string[];
  colors?: string[];
  popularity?: number;
};

export type Benefit = {
  title: string;
  text: string;
  icon: "truck" | "wallet" | "phone";
};
