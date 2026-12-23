const KEY = "fevyora-coupon-uses";
export const COUPON_USE_LIMIT = 3;
export const COUPON_LIMIT_MESSAGE = "Ce coupon a atteint le nombre d'utilisations autorisé.";

type CouponUses = Record<string, number>;

function normalize(code: string) {
  return code.trim().toUpperCase();
}

function readUses(): CouponUses {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : {};
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};
    const next: CouponUses = {};
    for (const [code, value] of Object.entries(parsed as Record<string, unknown>)) {
      if (typeof value === "number" && Number.isFinite(value) && value > 0) {
        next[normalize(code)] = Math.floor(value);
      }
    }
    return next;
  } catch {
    return {};
  }
}

export function couponUseCount(code: string) {
  const normalized = normalize(code);
  if (!normalized) return 0;
  return readUses()[normalized] ?? 0;
}

export function couponUsesExhausted(code: string) {
  return couponUseCount(code) >= COUPON_USE_LIMIT;
}

/** Enregistre une utilisation réussie du code dans ce navigateur. */
export function rememberCouponUse(code: string) {
  const normalized = normalize(code);
  if (!normalized || typeof window === "undefined") return;
  const next = readUses();
  next[normalized] = (next[normalized] ?? 0) + 1;
  localStorage.setItem(KEY, JSON.stringify(next));
}
