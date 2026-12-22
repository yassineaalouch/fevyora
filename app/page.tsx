import type { Metadata } from "next";
import { BenefitsSection } from "@/components/home/BenefitsSection";
import { BestSellersSection } from "@/components/home/BestSellersSection";
import { BrandStorySection } from "@/components/home/BrandStorySection";
import { CategorySection } from "@/components/home/CategorySection";
import { HeroSection } from "@/components/home/HeroSection";
import { NewsletterSection } from "@/components/home/NewsletterSection";
import { bestSellerPicks } from "@/lib/home";

export const metadata: Metadata = {
  description:
    "FEVYORA présente une mode modeste moderne : manteaux, capes, ensembles et jupes. Élégance, confort et confiance, avec livraison partout au Maroc.",
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <BenefitsSection />
      <CategorySection />
      <BestSellersSection picks={bestSellerPicks} />
      <BrandStorySection />
      <NewsletterSection />
    </>
  );
}
