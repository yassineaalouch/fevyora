import type { Product } from "@/lib/types";

const fallbackSizes = ["S", "M", "L", "XL"];

export function sizesOf(product: Product) {
  return product.sizes?.length ? product.sizes : fallbackSizes;
}
