import Link from "next/link";
import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Livraison et paiement",
  description: "Livraison gratuite partout au Maroc et paiement en espèces à la réception.",
  alternates: { canonical: "/livraison/" },
};

const steps = [
  { title: "Vous commandez", text: "Choisissez vos pièces et vos tailles, puis indiquez votre téléphone et votre adresse." },
  { title: "Nous vous appelons", text: "Nous confirmons avec vous les pièces, les tailles et l'adresse avant l'envoi." },
  { title: "Vous payez à la réception", text: "En espèces, au moment où vous recevez votre colis. La livraison est gratuite." },
];

export default function DeliveryPage() {
  return (
    <Container className="pt-8 pb-16 lg:pt-14 lg:pb-24">
      <h1 className="font-serif text-4xl text-ink lg:text-6xl">Livraison et paiement</h1>
      <ol className="mt-8 grid gap-8 border-t border-ink/10 pt-8 md:grid-cols-3 lg:mt-12">
        {steps.map((step, index) => (
          <li key={step.title}>
            <h2 className="font-serif text-2xl text-ink">
              {index + 1}. {step.title}
            </h2>
            <p className="mt-2 text-[15px] leading-relaxed text-muted">{step.text}</p>
          </li>
        ))}
      </ol>
      <p className="mt-12 max-w-xl text-[15px] leading-relaxed text-muted">
        Pour une question sur le délai dans votre ville, une taille ou un échange,{" "}
        <Link href="/contact" className="text-burgundy underline underline-offset-4">
          écrivez-nous
        </Link>{" "}
        avant de commander.
      </p>
    </Container>
  );
}
