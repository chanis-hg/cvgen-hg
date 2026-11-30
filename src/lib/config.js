export const PORTFOLIO_URL = import.meta.env.VITE_PORTFOLIO_URL || "https://gaiuschanis.vercel.app";
export const WHATSAPP_URL = import.meta.env.VITE_WHATSAPP_URL || "";
export const AUTHOR = "Gaïus Chanis HONTONWAKOU";
export const CONTACT_EMAIL = import.meta.env.VITE_CONTACT_EMAIL || "";
export const HELP_URL =
  WHATSAPP_URL ||
  (CONTACT_EMAIL ? `mailto:${CONTACT_EMAIL}` : "https://github.com/chanis-hg/cvgen-hg/issues");
