import { discountPercent } from "@/lib/discount";

/** Rectangle rouge en haut à gauche de la photo, avec le pourcentage retiré. */
export function DiscountBadge({
  price,
  compareAt,
  className = "",
}: {
  price: number;
  compareAt?: number;
  className?: string;
}) {
  const percent = discountPercent(price, compareAt);
  if (!percent) return null;

  return (
    <span
      className={`pointer-events-none absolute top-2.5 left-2.5 z-10 bg-burgundy px-2 py-1 text-[11px] font-medium leading-none tracking-[0.06em] text-ivory ${className}`}
      aria-label={`Remise de ${percent} %`}
    >
      −{percent}%
    </span>
  );
}
