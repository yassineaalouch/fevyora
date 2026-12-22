import type { Metadata } from "next";
import { Cormorant_Garamond, Great_Vibes, Outfit } from "next/font/google";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { LaunchGate } from "@/components/launch/LaunchGate";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MobileTabBar } from "@/components/layout/MobileTabBar";
import { MetaPixel } from "@/components/track/MetaPixel";
import { VisitTracker } from "@/components/track/VisitTracker";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin", "latin-ext"],
  variable: "--font-outfit",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const script = Great_Vibes({
  subsets: ["latin", "latin-ext"],
  weight: "400",
  variable: "--font-great-vibes",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "FEVYORA | More than fashion.",
    template: "%s | FEVYORA",
  },
  description:
    "FEVYORA, maison de mode modeste moderne pour femmes au Maroc. Abayas, robes, ensembles, jupes et manteaux. Élégance, confort et confiance.",
  openGraph: {
    title: "FEVYORA | More than fashion.",
    description:
      "Mode modeste premium, contemporaine et élégante. Livraison partout au Maroc.",
    locale: "fr_MA",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      data-scroll-behavior="smooth"
      className={`${outfit.variable} ${cormorant.variable} ${script.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-cream text-ink">
        <LaunchGate>
          <a
            href="#contenu"
            className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-ivory focus:px-4 focus:py-2"
          >
            Aller au contenu
          </a>
          <AnnouncementBar />
          <Header />
          <main id="contenu" className="flex-1 pb-[calc(4.25rem+env(safe-area-inset-bottom))] lg:pb-0">
            {children}
          </main>
          <Footer />
          <MobileTabBar />
          <CartDrawer />
          <VisitTracker />
        </LaunchGate>
        <MetaPixel />
      </body>
    </html>
  );
}
