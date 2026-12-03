/** Public site identity used for metadata, the sitemap, and structured data. */
export const SITE = {
  name: "Valence",
  title: "Valence: Periodic Table and Language Flashcards",
  description:
    "Memorize the periodic table or practice beginner German and Spanish vocabulary with free flashcards and spaced repetition.",
} as const;

/**
 * Absolute origin of the deployed site. Netlify sets `URL` at build time;
 * `NEXT_PUBLIC_SITE_URL` overrides it (e.g. for a custom domain).
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? process.env.URL ?? "http://localhost:4610").replace(/\/$/, "");

export function absoluteUrl(path = "/"): string {
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}
