import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ProductCard } from "@/components/catalog/ProductCard";
import { ProductGallery } from "@/components/catalog/ProductGallery";
import { ProductPurchase } from "@/components/catalog/ProductPurchase";
import { Container } from "@/components/ui/Container";
import { getCollection, getProduct, products } from "@/lib/data";
import { familyOf, groupProducts } from "@/lib/families";
import { siteUrl } from "@/lib/site";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Pièce" };
  const description = `${product.detail}. Livraison gratuite partout au Maroc, paiement à la livraison.`;
  return {
    title: product.name,
    description,
    alternates: { canonical: `/produit/${product.slug}/` },
    openGraph: {
      title: `${product.name} | FEVYORA`,
      description,
      url: `/produit/${product.slug}/`,
      locale: "fr_MA",
      type: "website",
      images: [{ url: product.image, alt: product.imageAlt }],
    },
    twitter: { card: "summary_large_image", images: [product.image] },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const collection = getCollection(product.collection);
  const family = familyOf(product).id;
  const others = groupProducts(products).filter((group) => group.id !== family);
  const related = [
    ...others.filter((group) => group.variants[0].collection !== product.collection),
    ...others.filter((group) => group.variants[0].collection === product.collection),
  ].slice(0, 4);

  const structured = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.detail,
    image: (product.gallery ?? [product.image]).map((src) => `${siteUrl}${src}`),
    sku: product.slug,
    brand: { "@type": "Brand", name: "FEVYORA" },
    offers: {
      "@type": "Offer",
      price: product.price,
      priceCurrency: "MAD",
      url: `${siteUrl}/produit/${product.slug}/`,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structured).replace(/</g, "\\u003c") }}
      />
      <Container className="pt-4 pb-14 lg:pt-8 lg:pb-24">
        <nav aria-label="Fil d'Ariane" className="mb-4 flex flex-wrap gap-2 text-sm text-muted lg:mb-6">
          <Link href="/boutique" className="hover:text-ink">
            Boutique
          </Link>
          {collection ? (
            <>
              <span aria-hidden="true">/</span>
              <Link href={`/collections/${collection.slug}`} className="hover:text-ink">
                {collection.name}
              </Link>
            </>
          ) : null}
        </nav>
        <div className="lg:grid lg:grid-cols-[1.15fr_1fr] lg:items-start lg:gap-16">
          <ProductGallery
            images={product.gallery ?? [product.image]}
            alt={product.imageAlt}
            slug={product.slug}
            price={product.price}
            compareAt={product.compareAt}
          />
          <div className="lg:sticky lg:top-32">
            <ProductPurchase product={product} />
          </div>
        </div>
        <section className="mt-16 lg:mt-28" aria-labelledby="related-title">
          <h2 id="related-title" className="mb-7 font-serif text-3xl text-ink lg:text-4xl">
            À découvrir aussi
          </h2>
          <ul className="grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-5 lg:grid-cols-4 lg:gap-x-6">
            {related.map((group) => (
              <li key={group.id}>
                <ProductCard group={group} />
              </li>
            ))}
          </ul>
        </section>
      </Container>
    </>
  );
}
