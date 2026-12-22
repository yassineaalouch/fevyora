import Link from "next/link";
import { ProductCard } from "@/components/catalog/ProductCard";
import { Container } from "@/components/ui/Container";
import { signaturePicks } from "@/lib/home";

export function SignatureSection() {
  return (
    <section className="py-14 lg:py-24" aria-labelledby="signature-title">
      <Container>
        <div className="mb-7 flex items-baseline justify-between gap-4 lg:mb-10">
          <h2 id="signature-title" className="font-serif text-3xl text-ink lg:text-5xl">
            Nos pièces signature
          </h2>
          <Link href="/boutique" className="shrink-0 text-sm text-burgundy underline underline-offset-4">
            Tout voir
          </Link>
        </div>
        <ul className="grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-5 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-14">
          {signaturePicks.map((pick) => (
            <li key={pick.group.id}>
              <ProductCard group={pick.group} preferredSlug={pick.preferredSlug} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
