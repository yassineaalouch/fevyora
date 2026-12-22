import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionTitle } from "@/components/home/SectionTitle";
import { Container } from "@/components/ui/Container";
import { homeCategories } from "@/lib/home";

export function CategorySection() {
  return (
    <section className="bg-cream pt-14 pb-6 sm:pt-16" aria-labelledby="shop-category-title">
      <Container>
        <SectionTitle id="shop-category-title">Shop by category</SectionTitle>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
          {homeCategories.map((category) => (
            <Link
              key={category.name}
              href={category.href}
              className="group relative overflow-hidden rounded-2xl bg-[#efe8e1]"
            >
              <div className="relative aspect-[3/4]">
                <Image
                  src={category.image}
                  alt={category.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 22vw, 45vw"
                  className="object-cover object-top transition duration-700 ease-out group-hover:scale-[1.04]"
                />
                <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-ink/70 via-ink/25 to-transparent" />
                <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 sm:inset-x-4 sm:bottom-4">
                  <span className="font-serif text-xl leading-none text-white sm:text-2xl">{category.name}</span>
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white text-ink transition group-hover:bg-burgundy group-hover:text-ivory">
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
