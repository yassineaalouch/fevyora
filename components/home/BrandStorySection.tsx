import Image from "next/image";
import Link from "next/link";
import { SocialIcon } from "@/components/icons/BrandIcons";
import { Container } from "@/components/ui/Container";
import { socialLinks } from "@/lib/data";
import { productBySlug } from "@/lib/home";

export function BrandStorySection() {
  const product = productBySlug("ensemble-saharienne-marron");
  const instagram = socialLinks.find((item) => item.icon === "instagram");

  return (
    <section className="border-t border-ink/10 py-14 lg:py-24" aria-labelledby="story-title">
      <Container className="grid items-center gap-8 lg:grid-cols-2 lg:gap-20">
        <div className="relative aspect-[3/4] overflow-hidden rounded-t-full bg-cream-deep">
          <Image
            src={product.image}
            alt={product.imageAlt}
            fill
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="object-contain object-center"
          />
        </div>
        <div className="max-w-md">
          <h2 id="story-title" className="font-serif text-4xl leading-tight text-ink lg:text-5xl">
            S&apos;habiller avec allure, sans en faire trop
          </h2>
          <p className="mt-5 text-[15px] leading-relaxed text-muted">
            FEVYORA est une marque marocaine. Nous choisissons des coupes longues, des tailles marquées et des couleurs
            faciles à associer, pour des tenues qui se portent souvent.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/a-propos" className="btn-primary">
              Notre histoire
            </Link>
            {instagram ? (
              <a href={instagram.href} target="_blank" rel="noreferrer" className="btn-secondary">
                <SocialIcon name="instagram" className="h-4 w-4" />
                Nous suivre sur Instagram
              </a>
            ) : null}
          </div>
        </div>
      </Container>
    </section>
  );
}
