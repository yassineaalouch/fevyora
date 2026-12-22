import { ProductCard } from "@/components/catalog/ProductCard";
import { Container } from "@/components/ui/Container";
import { lookPicks } from "@/lib/home";

export function LookSection() {
  return (
    <section className="py-14 lg:py-24" aria-labelledby="look-title">
      <Container className="lg:grid lg:grid-cols-[1fr_1.4fr] lg:items-center lg:gap-16">
        <div className="mb-7 lg:mb-0">
          <h2 id="look-title" className="font-serif text-3xl text-ink lg:text-5xl">
            À porter ensemble
          </h2>
          <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-muted">
            Un polo en maille claire, une jupe tartan. Deux pièces vendues séparément, dans la couleur et la taille que
            vous choisissez.
          </p>
        </div>
        <ul className="grid grid-cols-2 gap-3 sm:gap-6">
          {lookPicks.map((pick) => (
            <li key={pick.group.id}>
              <ProductCard group={pick.group} preferredSlug={pick.preferredSlug} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
