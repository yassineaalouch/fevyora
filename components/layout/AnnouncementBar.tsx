import Link from "next/link";
import { Truck } from "lucide-react";

export function AnnouncementBar() {
  return (
    <div className="relative z-50 bg-burgundy text-[11px] text-ivory sm:text-xs">
      <div className="relative mx-auto flex h-9 max-w-[1440px] items-center justify-center px-4">
        <p className="inline-flex items-center gap-2">
          <Truck className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
          Livraison gratuite partout au Maroc
        </p>
        <div className="absolute top-1/2 right-4 hidden -translate-y-1/2 items-center gap-3 sm:flex">
          <Link href="/contact" className="transition hover:text-white">
            Aide
          </Link>
        </div>
      </div>
    </div>
  );
}
