import { ProductCard } from "@/components/catalog/ProductCard";
import { groupProducts } from "@/lib/families";
import type { Product } from "@/lib/types";

export function ProductGrid({
  products,
  empty = "Aucune pièce ne correspond à votre recherche.",
}: {
  products: Product[];
  empty?: string;
}) {
  const groups = groupProducts(products);
  if (groups.length === 0) {
    return <p className="text-muted">{empty}</p>;
  }

  return (
    <ul className="grid grid-cols-2 gap-x-3 gap-y-10 sm:grid-cols-3 sm:gap-x-5 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-14">
      {groups.map((group) => (
        <li key={group.id}>
          <ProductCard group={group} />
        </li>
      ))}
    </ul>
  );
}
