import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Logo } from "@/components/brand/Logo";

export function BrandStorySection() {
  return (
    <section className="bg-cream" aria-labelledby="story-title">
      <div className="grid lg:min-h-[560px] lg:grid-cols-2">
        <div className="relative h-[420px] sm:h-[500px] lg:h-auto">
          <Image
            src="/images/home/story-ivoire.jpg"
            alt="Femme en tenue ivoire et lunettes de soleil, dans une galerie d'arches"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover object-[center_20%]"
          />
        </div>
        <div className="flex items-center px-5 py-12 sm:px-10 lg:px-16 xl:px-20">
          <div className="max-w-md">
            <Logo size="sm" />
            <h2
              id="story-title"
              className="mt-6 font-serif text-[2.4rem] leading-[1.02] font-medium text-ink sm:text-5xl"
            >
              Plus qu&apos;une marque,
              <span className="block">une vision</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted sm:text-[15px]">
              Nous célébrons la féminité moderne à travers des pièces élégantes, confortables et
              intemporelles.
            </p>
            <Link
              href="/a-propos"
              className="mt-6 inline-flex items-center gap-2 rounded-[10px] bg-burgundy px-5 py-3 text-sm text-ivory transition hover:bg-wine"
            >
              Notre histoire
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
