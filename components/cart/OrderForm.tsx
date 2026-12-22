"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { accessToken, getSession, listAddresses } from "@/lib/account";
import { apiBase } from "@/lib/api";
import { metaAddPaymentInfo, metaBrowserIds, metaPurchase, newMetaEventId } from "@/lib/meta";

type Line = {
  slug: string;
  quantity: number;
  size?: string;
};

export type PlacedOrder = { id: string | null; total: number; firstName: string; phone: string };

export function OrderForm({
  lines,
  coupon,
  onSuccess,
  value,
  blocked = "",
}: {
  lines: Line[];
  coupon?: string;
  onSuccess: (order: PlacedOrder) => void;
  value: number;
  blocked?: string;
}) {
  const formRef = useRef<HTMLFormElement>(null);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const profile = getSession()?.profile;
    const form = formRef.current;
    if (!profile || !form) return;
    const name = form.elements.namedItem("customerName");
    const phone = form.elements.namedItem("phone");
    if (name instanceof HTMLInputElement && !name.value) name.value = profile.fullName;
    if (phone instanceof HTMLInputElement && !phone.value) phone.value = profile.phone;
    listAddresses().then((addresses) => {
      const preferred = addresses.find((item) => item.isDefault) ?? addresses[0];
      if (!preferred || !formRef.current) return;
      const city = formRef.current.elements.namedItem("city");
      const address = formRef.current.elements.namedItem("address");
      if (city instanceof HTMLInputElement && !city.value) city.value = preferred.city;
      if (address instanceof HTMLInputElement && !address.value) address.value = preferred.address;
    }).catch(() => undefined);
  }, []);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(blocked);
    if (blocked) return;

    const endpoint = `${apiBase()}/orders`;
    if (!endpoint) {
      setError("Le service de commande n'est pas encore configuré.");
      return;
    }

    const form = new FormData(event.currentTarget);
    const eventId = newMetaEventId();
    const browserIds = metaBrowserIds();
    metaAddPaymentInfo(value);
    setPending(true);
    try {
      const token = await accessToken();
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({
          customerName: form.get("customerName"),
          phone: form.get("phone"),
          city: form.get("city"),
          address: form.get("address"),
          note: form.get("note"),
          coupon,
          items: lines,
          eventId,
          eventSourceUrl: window.location.href,
          fbp: browserIds.fbp,
          fbc: browserIds.fbc,
        }),
      });
      const payload = (await response.json()) as { error?: string; id?: string | null; total?: number };
      if (!response.ok) {
        setError(payload.error || "La commande n'a pas pu être envoyée.");
        return;
      }
      metaPurchase({
        eventId,
        value: typeof payload.total === "number" ? payload.total : value,
        items: lines,
      });
      onSuccess({
        id: payload.id ?? null,
        total: typeof payload.total === "number" ? payload.total : value,
        firstName: String(form.get("customerName") ?? "").trim().split(/\s+/)[0],
        phone: String(form.get("phone") ?? "").trim(),
      });
    } catch {
      setError("La connexion au service de commande a échoué.");
    } finally {
      setPending(false);
    }
  };

  return (
    <form ref={formRef} onSubmit={onSubmit} className="mt-6 grid gap-3">
      <label className="grid gap-1 text-sm">
        Nom
        <input name="customerName" required autoComplete="name" className="field" />
      </label>
      <label className="grid gap-1 text-sm">
        Téléphone
        <input name="phone" type="tel" required autoComplete="tel" className="field" />
      </label>
      <label className="grid gap-1 text-sm">
        Ville
        <input name="city" required autoComplete="address-level2" className="field" />
      </label>
      <label className="grid gap-1 text-sm">
        Adresse
        <input name="address" required autoComplete="street-address" className="field" />
      </label>
      <label className="grid gap-1 text-sm">
        Note
        <input name="note" placeholder="Facultatif" className="field" />
      </label>
      <button
        type="submit"
        disabled={pending}
        className="btn-primary mt-2 w-full disabled:opacity-60"
      >
        {pending ? "Envoi..." : "Confirmer la commande"}
      </button>
      {error ? <p role="alert" className="text-sm text-burgundy">{error}</p> : null}
    </form>
  );
}
