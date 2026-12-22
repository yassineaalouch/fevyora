import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ProductGrid } from "@/components/catalog/ProductGrid";
import { MetaViewCategory } from "@/components/track/MetaViewCategory";
import { Container } from "@/components/ui/Container";
import { collections, getCollection, getProductsByCollection } from "@/lib/data";

type CollectionPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return collections.map((collection) => ({ slug: collection.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: CollectionPageProps): Promise<Metadata> {
  const { slug } = await params;
  const collection = getCollection(slug);
  if (!collection) return { title: "Collection" };
  return {
    title: collection.name,
    description: collection.description,
    alternates: { canonical: `/collections/${slug}/` },
    openGraph: {
      title: `${collection.name} | FEVYORA`,
      description: collection.description,
      url: `/collections/${slug}/`,
      locale: "fr_MA",
      type: "website",
      images: [{ url: collection.image, alt: collection.imageAlt }],
    },
  };
}

export default async function CollectionPage({ params }: CollectionPageProps) {
  const { slug } = await params;
  const collection = getCollection(slug);
  if (!collection) notFound();

  const pieces = getProductsByCollection(collection.slug);

  return (
    <Container className="pt-8 pb-16 lg:pt-14 lg:pb-24">
      <MetaViewCategory name={collection.name} slugs={pieces.map((piece) => piece.slug)} />
      <h1 className="font-serif text-4xl text-ink lg:text-6xl">{collection.name}</h1>
      <p className="mt-2 max-w-lg text-[15px] leading-relaxed text-muted">{collection.description}</p>
      <nav
        aria-label="Collections"
        className="scrollbar-none -mx-5 mt-5 mb-7 flex gap-6 overflow-x-auto border-b border-ink/10 px-5 sm:mx-0 sm:px-0 lg:mb-10"
      >
        {collections.map((item) => (
          <Link
            key={item.slug}
            href={`/collections/${item.slug}`}
            aria-current={item.slug === slug ? "page" : undefined}
            className={`flex h-11 shrink-0 items-center border-b text-sm whitespace-nowrap ${
              item.slug === slug ? "border-burgundy text-burgundy" : "border-transparent text-muted hover:text-ink"
            }`}
          >
            {item.name}
          </Link>
        ))}
      </nav>
      <ProductGrid products={pieces} />
    </Container>
  );
}
