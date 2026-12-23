import Image from "next/image";
import Link from "next/link";
import { productBySlug } from "@/lib/home";

export function HeroSection() {
  const coat = productBySlug("manteau-long-bordeaux");
  const cape = productBySlug("cape-ivoire");
  const capeHero =
    cape.gallery?.find((src) => src.includes("05%20poche")) ?? cape.image;

  return (
    <section className="relative bg-burgundy text-ivory" aria-labelledby="hero-title">
      <div className="lg:grid lg:min-h-[min(760px,calc(100svh-8rem))] lg:grid-cols-[1.05fr_1fr_1fr]">
        <div className="absolute inset-x-0 bottom-0 z-10 px-5 pb-7 sm:px-8 lg:static lg:flex lg:flex-col lg:justify-center lg:px-10 lg:py-16 xl:pl-[max(2.5rem,calc((100vw-1240px)/2+2.5rem))]">
          <h1 id="hero-title" className="font-serif text-[3.25rem] leading-[0.95] font-medium sm:text-7xl lg:text-[4.5rem] xl:text-[5.25rem]">
            L&apos;Édition
            <span className="block italic">Hiver</span>
          </h1>
          <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-ivory/90 lg:mt-6">
            Manteaux ceinturés, capes et ensembles accordés. Livraison gratuite, vous payez à la réception.
          </p>
          <Link
            href="/boutique"
            className="mt-5 inline-flex h-12 items-center justify-center self-start rounded-[6px] bg-ivory px-7 text-sm text-burgundy transition hover:bg-cream-deep lg:mt-8"
          >
            Découvrir la collection
          </Link>
        </div>
        <div className="relative h-[calc(100svh-11.5rem)] max-h-[720px] min-h-[430px] lg:h-auto lg:max-h-none">
          <Image
            src={coat.image}
            alt={coat.imageAlt}
            fill
            loading="eager"
            fetchPriority="high"
            sizes="(min-width: 1024px) 34vw, 100vw"
            className="object-cover object-[center_8%]"
          />
          <div className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-burgundy via-burgundy/75 to-transparent lg:hidden" />
        </div>
        <div className="relative hidden border-l border-burgundy lg:block">
          <Image
            src={capeHero}
            alt={cape.imageAlt}
            fill
            sizes="34vw"
            className="object-cover object-[center_8%]"
          />
        </div>
      </div>
    </section>
  );
}
