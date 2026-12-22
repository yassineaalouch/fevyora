"use client";

import { FormEvent, useState } from "react";
import { apiBase } from "@/lib/api";
import { metaTrack } from "@/lib/meta";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactForm() {
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const [pending, setPending] = useState(false);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const value = (name: string) => String(data.get(name) ?? "").trim();
    const name = value("name");
    const contact = value("contact");
    const message = value("message");
    setSent(false);

    if (name.length < 2) return setError("Indiquez votre nom.");
    if (!emailPattern.test(contact) && contact.replace(/\D/g, "").length < 8) {
      return setError("Indiquez un téléphone ou un email valide.");
    }
    if (message.length < 5) return setError("Écrivez votre message.");

    setError("");
    setPending(true);
    try {
      const response = await fetch(`${apiBase()}/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, contact, message, website: value("website") }),
      });
      if (!response.ok) throw new Error("contact");
      metaTrack("Contact", {}, emailPattern.test(contact) ? { email: contact, firstName: name } : { firstName: name });
      setSent(true);
      form.reset();
    } catch {
      setError("Votre message n'est pas parti. Écrivez-nous sur Instagram, nous y répondons aussi.");
    } finally {
      setPending(false);
    }
  };

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-4">
      <label className="grid gap-1.5 text-sm text-ink">
        Nom
        <input name="name" autoComplete="name" maxLength={80} className="field" />
      </label>
      <label className="grid gap-1.5 text-sm text-ink">
        Téléphone ou email
        <input name="contact" maxLength={120} className="field" />
      </label>
      <label className="grid gap-1.5 text-sm text-ink">
        Message
        <textarea name="message" rows={5} maxLength={1500} className="field" />
      </label>
      <label className="hidden" aria-hidden="true">
        Ne pas remplir
        <input name="website" tabIndex={-1} autoComplete="off" />
      </label>
      {error ? (
        <p role="alert" className="text-sm text-burgundy">
          {error}
        </p>
      ) : null}
      {sent ? (
        <p role="status" className="text-sm text-ink">
          Merci, nous avons bien reçu votre message.
        </p>
      ) : null}
      <button type="submit" disabled={pending} className="btn-primary justify-self-start disabled:opacity-60">
        {pending ? "Envoi..." : "Envoyer"}
      </button>
    </form>
  );
}
