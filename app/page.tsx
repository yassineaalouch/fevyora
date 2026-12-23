import type { Metadata } from "next";
import { BenefitsSection } from "@/components/home/BenefitsSection";
import { BrandStorySection } from "@/components/home/BrandStorySection";
import { CategorySection } from "@/components/home/CategorySection";
import { FabricFilm } from "@/components/home/FabricFilm";
import { HeroSection } from "@/components/home/HeroSection";
import { LookSection } from "@/components/home/LookSection";
import { SignatureSection } from "@/components/home/SignatureSection";

export const metadata: Metadata = {
  description:
    "Robes, manteaux, capes, ensembles et jupes FEVYORA. Livraison gratuite partout au Maroc, paiement à la livraison.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <BenefitsSection />
      <SignatureSection />
      <CategorySection />
      <FabricFilm />
      <LookSection />
      <BrandStorySection />
    </>
  );
}
