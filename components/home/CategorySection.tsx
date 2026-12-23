import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { collections } from "@/lib/data";

export function CategorySection() {
  return (
    <section className="pb-14 lg:pb-24" aria-labelledby="categories-title">
      <Container>
        <h2 id="categories-title" className="mb-7 font-serif text-3xl text-ink lg:mb-10 lg:text-5xl">
          Les collections
        </h2>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {collections.map((collection) => (
            <li key={collection.slug}>
              <Link
                href={`/collections/${collection.slug}`}
                className="group relative block aspect-[4/3] overflow-hidden rounded-[6px] bg-cream-deep sm:aspect-[3/4]"
              >
                <Image
                  src={collection.image}
                  alt=""
                  fill
                  sizes="(min-width: 640px) 33vw, 100vw"
                  className="object-cover object-[center_12%] transition duration-700 group-hover:scale-[1.02]"
                />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/75 to-transparent px-4 pt-16 pb-4 font-serif text-2xl text-ivory lg:px-6 lg:pb-5 lg:text-3xl">
                  {collection.name}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
