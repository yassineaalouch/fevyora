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
    <div className="grid grid-cols-2 gap-3 sm:gap-8 lg:grid-cols-4">
      {groups.map((group) => (
        <ProductCard key={group.id} group={group} />
      ))}
    </div>
  );
}
