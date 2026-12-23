import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { collections, getProductsByCollection } from "@/lib/data";
import { groupProducts } from "@/lib/families";

export const metadata: Metadata = {
  title: "Collections",
  description: "Robes, ensembles, jupes et tops, vestes et manteaux : les collections FEVYORA.",
};

export default function CollectionsPage() {
  return (
    <Container className="pt-8 pb-16 lg:pt-14 lg:pb-24">
      <h1 className="font-serif text-4xl text-ink lg:text-6xl">Collections</h1>
      <ul className="mt-8 grid gap-8 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4 lg:gap-6">
        {collections.map((collection, index) => {
          const count = groupProducts(getProductsByCollection(collection.slug)).length;
          return (
            <li key={collection.slug}>
              <Link href={`/collections/${collection.slug}`} className="group block">
                <span className="relative block aspect-[3/4] overflow-hidden rounded-[6px] bg-cream-deep">
                  <Image
                    src={collection.image}
                    alt={collection.imageAlt}
                    fill
                    loading={index === 0 ? "eager" : "lazy"}
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover object-top transition duration-700 group-hover:scale-[1.02]"
                  />
                </span>
                <span className="mt-4 flex items-baseline justify-between gap-4">
                  <span className="font-serif text-2xl text-ink group-hover:text-burgundy lg:text-3xl">{collection.name}</span>
                  <span className="shrink-0 text-sm text-muted">
                    {count} modèle{count > 1 ? "s" : ""}
                  </span>
                </span>
                <span className="mt-1 block text-sm leading-relaxed text-muted">{collection.description}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </Container>
  );
}
