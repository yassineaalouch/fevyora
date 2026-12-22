export const siteUrl = "https://fevyora.com";

export const whatsappDisplay = "06 37 28 93 06";
export const whatsappHref = "https://wa.me/212637289306";

export function whatsappUrl(message?: string) {
  if (!message) return whatsappHref;
  return `${whatsappHref}?text=${encodeURIComponent(message)}`;
}
