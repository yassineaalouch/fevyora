import Link from "next/link";
import type { Metadata } from "next";
import { ContactForm } from "@/components/forms/ContactForm";
import { SocialIcon } from "@/components/icons/BrandIcons";
import { Container } from "@/components/ui/Container";
import { socialLinks } from "@/lib/data";
import { whatsappDisplay, whatsappHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Une question de taille, de commande ou de livraison ? Écrivez à FEVYORA.",
  alternates: { canonical: "/contact/" },
};

export default function ContactPage() {
  return (
    <Container className="pt-8 pb-16 lg:pt-14 lg:pb-24">
      <h1 className="font-serif text-4xl text-ink lg:text-6xl">Nous écrire</h1>
      <p className="mt-2 max-w-lg text-[15px] leading-relaxed text-muted">
        Une question de taille, de commande ou de livraison ? Laissez-nous un message.
      </p>
      <div className="mt-8 grid gap-12 lg:mt-12 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-20">
        <ContactForm />
        <aside>
          <h2 className="font-serif text-2xl text-ink">WhatsApp</h2>
          <p className="mt-2 text-sm text-muted">Réponse rapide pour les tailles et le suivi.</p>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="btn-secondary mt-3 w-full"
          >
            WhatsApp · {whatsappDisplay}
          </a>
          <h2 className="mt-8 font-serif text-2xl text-ink">Sur les réseaux</h2>
          <ul className="mt-3 border-t border-ink/10">
            {socialLinks.map((item) => (
              <li key={item.name} className="border-b border-ink/10">
                <a href={item.href} target="_blank" rel="noreferrer" className="flex h-13 items-center gap-3 text-sm text-ink hover:text-burgundy">
                  <SocialIcon name={item.icon} className="h-[18px] w-[18px]" />
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
          <Link href="/livraison" className="mt-6 inline-block text-sm text-burgundy underline underline-offset-4">
            Livraison et paiement
          </Link>
        </aside>
      </div>
    </Container>
  );
}
