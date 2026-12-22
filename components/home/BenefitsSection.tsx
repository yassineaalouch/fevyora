import { Phone, Truck, Wallet } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { benefits } from "@/lib/data";

const icons = { truck: Truck, wallet: Wallet, phone: Phone } as const;

export function BenefitsSection() {
  return (
    <section className="border-b border-ink/10" aria-labelledby="benefits-title">
      <h2 id="benefits-title" className="sr-only">
        Nos engagements
      </h2>
      <Container className="py-5 lg:py-7">
        <ul className="grid gap-4 sm:grid-cols-3 sm:gap-6">
          {benefits.map((benefit) => {
            const Icon = icons[benefit.icon];
            return (
              <li key={benefit.title} className="flex items-center gap-3">
                <Icon className="h-5 w-5 shrink-0 text-burgundy" strokeWidth={1.3} aria-hidden="true" />
                <p className="text-sm leading-snug text-ink">
                  {benefit.title}
                  <span className="block text-muted">{benefit.text}</span>
                </p>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
