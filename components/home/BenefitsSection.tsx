import { Gem, Headset, ShieldCheck, Truck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { benefits } from "@/lib/data";
import type { Benefit } from "@/lib/types";

const icons = {
  gem: Gem,
  truck: Truck,
  shield: ShieldCheck,
  headset: Headset,
} as const;

function BenefitItem({ benefit }: { benefit: Benefit }) {
  const Icon = icons[benefit.icon];

  return (
    <div className="flex items-center gap-2.5 lg:justify-center">
      <Icon className="h-[18px] w-[18px] shrink-0 text-ink" strokeWidth={1.3} aria-hidden="true" />
      <p className="text-[13px] leading-tight text-ink">{benefit.title}</p>
    </div>
  );
}

export function BenefitsSection() {
  return (
    <section className="border-y border-ink/10 bg-cream" aria-labelledby="benefits-title">
      <h2 id="benefits-title" className="sr-only">
        Nos engagements
      </h2>
      <Container className="grid grid-cols-2 gap-x-4 gap-y-4 py-5 lg:grid-cols-4 lg:py-6">
        {benefits.map((benefit) => (
          <BenefitItem key={benefit.title} benefit={benefit} />
        ))}
      </Container>
    </section>
  );
}
