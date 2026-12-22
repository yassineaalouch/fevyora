/** Ouverture publique du site. Avant cette heure, seule la page d'attente s'affiche. */
export const LAUNCH_AT = Date.parse("2026-12-23T21:00:00+01:00");

export function isLocalHost(hostname = "") {
  return hostname === "localhost" || hostname === "127.0.0.1" || hostname === "::1";
}

export function isLaunched(now = Date.now()) {
  return now >= LAUNCH_AT;
}

/** En local, le site reste ouvert pour le développement. En production, le compte à rebours s'applique. */
export function canOpenSite(hostname = "", now = Date.now()) {
  if (process.env.NODE_ENV === "development") return true;
  if (isLocalHost(hostname)) return true;
  return isLaunched(now);
}

export function remainingMs(now = Date.now()) {
  return Math.max(0, LAUNCH_AT - now);
}

export function splitRemaining(ms: number) {
  const total = Math.floor(ms / 1000);
  return {
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
  };
}
