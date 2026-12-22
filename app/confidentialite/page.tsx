import Link from "next/link";
import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Confidentialité",
  description: "Les données que FEVYORA utilise pour traiter vos commandes et mesurer ses publicités.",
  alternates: { canonical: "/confidentialite/" },
};

const sections = [
  {
    title: "Votre commande",
    text: "Nous enregistrons votre nom, votre téléphone, votre ville, votre adresse et le contenu de la commande. Ces informations servent à vous appeler et à vous livrer.",
  },
  {
    title: "Votre compte et vos messages",
    text: "Si vous créez un compte, nous gardons votre email, vos adresses et vos favoris. Si vous nous écrivez, nous gardons votre message et vos coordonnées pour vous répondre.",
  },
  {
    title: "Mesure des visites et publicité",
    text: "Le site enregistre les pages vues et les ajouts au panier. Il utilise aussi les outils de Meta (Facebook et Instagram) : des informations sur votre visite et vos achats leur sont transmises pour mesurer nos publicités.",
  },
  {
    title: "Sur votre appareil",
    text: "Votre panier et vos favoris sont conservés dans votre navigateur. Vous pouvez les effacer en supprimant les données du site.",
  },
];

export default function PrivacyPage() {
  return (
    <Container className="pt-8 pb-16 lg:pt-14 lg:pb-24">
      <h1 className="font-serif text-4xl text-ink lg:text-6xl">Confidentialité</h1>
      <div className="mt-8 max-w-2xl space-y-8 lg:mt-12">
        {sections.map((section) => (
          <section key={section.title}>
            <h2 className="font-serif text-2xl text-ink">{section.title}</h2>
            <p className="mt-2 text-[15px] leading-relaxed text-muted">{section.text}</p>
          </section>
        ))}
        <p className="text-[15px] leading-relaxed text-muted">
          Pour consulter, corriger ou supprimer vos données,{" "}
          <Link href="/contact" className="text-burgundy underline underline-offset-4">
            écrivez-nous
          </Link>
          .
        </p>
      </div>
    </Container>
  );
}
