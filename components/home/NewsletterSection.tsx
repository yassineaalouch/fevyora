"use client";

import { FormEvent, useState } from "react";
import { ArrowRight, Mail } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { metaTrack } from "@/lib/meta";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const value = email.trim();

    if (!value) {
      setSuccess("");
      setError("Veuillez entrer votre adresse email.");
      return;
    }

    if (!emailPattern.test(value)) {
      setSuccess("");
      setError("Veuillez entrer une adresse email valide.");
      return;
    }

    setError("");
    metaTrack("Lead", { content_name: "newsletter" }, { email: value });
    setSuccess("Merci. Vous êtes bien inscrite à la newsletter.");
    setEmail("");
  };

  return (
    <section className="bg-burgundy text-ivory" aria-labelledby="newsletter-title">
      <Container className="flex flex-col gap-5 py-7 sm:py-8 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
        <div className="flex items-center gap-3.5 lg:max-w-md">
          <Mail className="h-7 w-7 shrink-0" strokeWidth={1.4} aria-hidden="true" />
          <div>
            <h2 id="newsletter-title" className="font-serif text-[1.7rem] leading-none font-medium sm:text-[1.9rem]">
              Rejoignez notre univers
            </h2>
            <p className="mt-1.5 text-[13px] leading-snug text-ivory/80">
              Soyez la première à découvrir nos nouveautés et offres exclusives.
            </p>
          </div>
        </div>

        <form onSubmit={onSubmit} noValidate className="w-full lg:max-w-xl">
          <div className="flex flex-col gap-2.5 sm:flex-row">
            <label htmlFor="newsletter-email" className="sr-only">
              Adresse email
            </label>
            <input
              id="newsletter-email"
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder="Votre email"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                setError("");
                setSuccess("");
              }}
              aria-invalid={error ? true : undefined}
              aria-describedby={error ? "newsletter-error" : success ? "newsletter-success" : undefined}
              className="h-11 w-full rounded-[10px] bg-[#f6efe8] px-4 text-sm text-ink outline-none placeholder:text-[#a08d86]"
            />
            <button
              type="submit"
              className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-[10px] bg-[#f6efe8] px-5 text-sm text-ink transition hover:bg-white"
            >
              S&apos;inscrire
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
          {error ? (
            <p id="newsletter-error" role="alert" className="mt-2 text-sm text-[#f6d4d4]">
              {error}
            </p>
          ) : null}
          {success ? (
            <p id="newsletter-success" role="status" className="mt-2 text-sm text-ivory">
              {success}
            </p>
          ) : null}
        </form>
      </Container>
    </section>
  );
}
