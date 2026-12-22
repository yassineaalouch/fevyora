import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { SocialIcon } from "@/components/icons/BrandIcons";
import { Container } from "@/components/ui/Container";
import { socialLinks } from "@/lib/data";
import { whatsappDisplay, whatsappHref } from "@/lib/site";

const usefulLinks = [
  { href: "/boutique", label: "Boutique" },
  { href: "/collections", label: "Collections" },
  { href: "/a-propos", label: "À propos" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="border-t border-ink/10 bg-cream pb-[calc(4.25rem+env(safe-area-inset-bottom))] text-ink lg:pb-0">
      <Container className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr_1fr] lg:gap-8 lg:py-14">
        <div>
          <Link href="/" aria-label="FEVYORA, accueil">
            <Logo />
          </Link>
        </div>

        <div>
          <p className="font-serif text-xl">Liens utiles</p>
          <ul className="mt-4 space-y-2.5 text-sm text-muted">
            {usefulLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="transition hover:text-ink">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-serif text-xl">Notre service</p>
          <ul className="mt-4 space-y-2.5 text-sm text-muted">
            <li>
              <Link href="/livraison" className="transition hover:text-ink">
                Livraison et paiement
              </Link>
            </li>
            <li>
              <Link href="/confidentialite" className="transition hover:text-ink">
                Confidentialité
              </Link>
            </li>
            <li>
              <a href={whatsappHref} target="_blank" rel="noreferrer" className="transition hover:text-ink">
                WhatsApp · {whatsappDisplay}
              </a>
            </li>
            <li>
              <Link href="/contact" className="transition hover:text-ink">
                Écrire au service client
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="font-serif text-xl">Suivez-nous</p>
          <ul className="mt-4 flex gap-2.5">
            {socialLinks.map((item) => (
              <li key={item.name}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={item.name}
                  className="grid h-9 w-9 place-items-center rounded-full border border-ink/15 text-ink transition hover:border-burgundy hover:text-burgundy"
                >
                  <SocialIcon name={item.icon} className="h-[16px] w-[16px]" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-serif text-xl">Paiement</p>
          <p className="mt-4 text-sm leading-relaxed text-muted">À la livraison, en espèces.</p>
        </div>
      </Container>

      <div className="border-t border-ink/10">
        <Container className="flex flex-col gap-2 py-4 text-xs text-muted sm:flex-row sm:items-center sm:justify-between sm:text-sm">
          <p>© {new Date().getFullYear()} FEVYORA. Tous droits réservés.</p>
          <p>Livraison gratuite partout au Maroc</p>
        </Container>
      </div>
    </footer>
  );
}
