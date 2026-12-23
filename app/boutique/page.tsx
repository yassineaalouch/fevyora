import type { Metadata } from "next";
import { BoutiqueCatalog } from "@/components/boutique/BoutiqueCatalog";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Boutique",
  description:
    "Robes, manteaux, capes, ensembles, jupes et maille FEVYORA. Livraison gratuite partout au Maroc, paiement à la livraison.",
};

export default function BoutiquePage() {
  return (
    <Container className="pt-8 pb-16 lg:pt-14 lg:pb-24">
      <h1 className="font-serif text-4xl text-ink lg:text-6xl">La boutique</h1>
      <p className="mt-2 mb-6 text-sm text-muted lg:mb-10">Livraison gratuite partout au Maroc, paiement à la réception.</p>
      <BoutiqueCatalog />
    </Container>
  );
}
