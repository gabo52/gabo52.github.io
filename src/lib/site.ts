// Datos globales del sitio. Si conectas un dominio propio, cambia SITE_URL.
export const SITE_URL = "https://gabo52.github.io";

export const LINKS = {
  email: "gabrielduranruiz@gmail.com",
  linkedin: "https://linkedin.com/in/gabrielduranr",
  github: "https://github.com/gabo52",
  cvEs: "/cv/CV_Gabriel_Duran_2026.pdf",
  cvEn: "/cv/CV_Gabriel_Duran_2026_English.pdf",
  scrumCert: "/certs/Scrum_Fundamentals_Certified_1070013.pdf",
  awsBadge: "https://www.credly.com/badges/27444180-881a-44a1-9cfc-13461abb79be/public_url",
} as const;

/** Marca de dato faltante. Búscalo con: grep -rn "PENDIENTE" src */
export const PENDING = "[PENDIENTE]";

/**
 * false: el sitio oculta todo lo pendiente (enlaces sin URL, métricas y textos [PENDIENTE…]).
 * true: lo muestra resaltado, útil mientras completas los datos.
 */
export const SHOW_PENDING = false;

const PENDING_FRAGMENT = /\s*\[PENDIENTE[^\]]*\]/g;

/** Texto sin las marcas pendientes (vacío si solo era una marca). */
export function withoutPending(text: string) {
  return text.replace(PENDING_FRAGMENT, "").trim();
}

export function isPending(text: string | null | undefined) {
  return text == null || withoutPending(text) === "";
}
