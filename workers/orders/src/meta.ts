interface MetaEnv {
  META_PIXEL_ID?: string;
  META_CAPI_TOKEN?: string;
  META_TEST_EVENT_CODE?: string;
}

type BrowserEvent = {
  eventName?: unknown;
  eventId?: unknown;
  eventSourceUrl?: unknown;
  fbp?: unknown;
  fbc?: unknown;
  customData?: unknown;
  user?: unknown;
};

type PurchaseInput = {
  eventId: string;
  eventSourceUrl: string;
  customerName: string;
  phone: string;
  city: string;
  email?: string;
  externalId?: string;
  fbp?: string;
  fbc?: string;
  value: number;
  items: { slug: string; quantity: number }[];
};

const ALLOWED_EVENTS = new Set([
  "PageView",
  "ViewContent",
  "Search",
  "AddToCart",
  "AddToWishlist",
  "InitiateCheckout",
  "AddPaymentInfo",
  "Lead",
  "Contact",
  "CompleteRegistration",
]);

const ALLOWED_ORIGINS = [
  "https://fevyora.com",
  "https://www.fevyora.com",
  "http://localhost:3000",
  "http://127.0.0.1:3000",
];

function text(value: unknown, max: number) {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
}

function allowedOrigin(request: Request) {
  const origin = request.headers.get("Origin") ?? "";
  if (!origin) return true;
  return ALLOWED_ORIGINS.includes(origin);
}

async function sha256(value: string) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

function normalizeEmail(value: string) {
  return value.trim().toLowerCase();
}

function normalizePhone(value: string) {
  let digits = value.replace(/\D/g, "");
  if (digits.startsWith("00")) digits = digits.slice(2);
  if (digits.startsWith("0")) digits = `212${digits.slice(1)}`;
  if (digits.length === 9) digits = `212${digits}`;
  return digits;
}

function normalizeName(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z]/g, "");
}

function normalizeCity(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z]/g, "");
}

function splitName(fullName: string) {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  return {
    firstName: parts[0] ?? "",
    lastName: parts.slice(1).join(" "),
  };
}

async function hashed(value: string) {
  return value ? [await sha256(value)] : undefined;
}

async function userData(
  request: Request,
  input: {
    email?: string;
    phone?: string;
    firstName?: string;
    lastName?: string;
    city?: string;
    externalId?: string;
    fbp?: string;
    fbc?: string;
  },
) {
  const email = normalizeEmail(input.email ?? "");
  const phone = normalizePhone(input.phone ?? "");
  const firstName = normalizeName(input.firstName ?? "");
  const lastName = normalizeName(input.lastName ?? "");
  const city = normalizeCity(input.city ?? "");
  const data: Record<string, unknown> = {
    client_ip_address: request.headers.get("CF-Connecting-IP") || request.headers.get("X-Forwarded-For") || "",
    client_user_agent: request.headers.get("User-Agent") || "",
  };
  const em = await hashed(email.includes("@") ? email : "");
  const ph = await hashed(phone.length >= 11 ? phone : "");
  const fn = await hashed(firstName);
  const ln = await hashed(lastName);
  const ct = await hashed(city);
  const country = await hashed("ma");
  const externalId = await hashed(text(input.externalId, 80));
  if (em) data.em = em;
  if (ph) data.ph = ph;
  if (fn) data.fn = fn;
  if (ln) data.ln = ln;
  if (ct) data.ct = ct;
  if (country) data.country = country;
  if (externalId) data.external_id = externalId;
  if (input.fbp) data.fbp = input.fbp;
  if (input.fbc) data.fbc = input.fbc;
  return data;
}

function customData(value: unknown) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};
  const source = value as Record<string, unknown>;
  const next: Record<string, unknown> = {};
  for (const [key, item] of Object.entries(source)) {
    if (typeof item === "string" || typeof item === "number") next[key] = item;
    if (Array.isArray(item)) next[key] = item.slice(0, 20);
  }
  return next;
}

async function postMeta(env: MetaEnv, event: Record<string, unknown>) {
  const pixelId = env.META_PIXEL_ID || "1673954704511898";
  const token = env.META_CAPI_TOKEN || "";
  if (!token) return;
  const body: Record<string, unknown> = { data: [event] };
  if (env.META_TEST_EVENT_CODE) body.test_event_code = env.META_TEST_EVENT_CODE;
  await fetch(`https://graph.facebook.com/v21.0/${pixelId}/events?access_token=${encodeURIComponent(token)}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}

export async function sendBrowserEvent(request: Request, env: MetaEnv, payload: BrowserEvent) {
  if (!allowedOrigin(request)) return;
  const eventName = text(payload.eventName, 40);
  const eventId = text(payload.eventId, 80);
  if (!ALLOWED_EVENTS.has(eventName) || !eventId) return;
  const user = payload.user && typeof payload.user === "object" ? (payload.user as Record<string, unknown>) : {};
  const names = splitName(`${text(user.firstName, 40)} ${text(user.lastName, 40)}`.trim());
  await postMeta(env, {
    event_name: eventName,
    event_time: Math.floor(Date.now() / 1000),
    event_id: eventId,
    event_source_url: text(payload.eventSourceUrl, 300) || "https://fevyora.com/",
    action_source: "website",
    user_data: await userData(request, {
      email: text(user.email, 120),
      phone: text(user.phone, 20),
      firstName: names.firstName,
      lastName: names.lastName,
      city: text(user.city, 80),
      fbp: text(payload.fbp, 200),
      fbc: text(payload.fbc, 200),
    }),
    custom_data: customData(payload.customData),
  });
}

export async function sendPurchaseEvent(request: Request, env: MetaEnv, input: PurchaseInput) {
  const names = splitName(input.customerName);
  await postMeta(env, {
    event_name: "Purchase",
    event_time: Math.floor(Date.now() / 1000),
    event_id: input.eventId,
    event_source_url: input.eventSourceUrl || "https://fevyora.com/panier/",
    action_source: "website",
    user_data: await userData(request, {
      email: input.email,
      phone: input.phone,
      firstName: names.firstName,
      lastName: names.lastName,
      city: input.city,
      externalId: input.externalId,
      fbp: input.fbp,
      fbc: input.fbc,
    }),
    custom_data: {
      currency: "MAD",
      value: input.value,
      content_ids: input.items.map((item) => item.slug),
      contents: input.items.map((item) => ({ id: item.slug, quantity: item.quantity })),
      content_type: "product",
      num_items: input.items.reduce((sum, item) => sum + item.quantity, 0),
      order_id: input.eventId,
    },
  });
}
