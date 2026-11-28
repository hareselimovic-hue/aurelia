import type { Metadata } from "next";

import { OG_PROIZVODI } from "./og-slike";

export const SITE_URL = "https://aurelia.ba";

/** Zadana OG slika (1200×630) — generiše je scripts/og-slike.ts. */
export const OG_ZADANA = "/og/aurelia.jpg";

/** OG slika proizvoda ako je skripta napravila, inače zadana (novi proizvod prije pokretanja skripte). */
export function ogSlikaProizvoda(slug: string): string {
  return OG_PROIZVODI.has(slug) ? `/og/proizvodi/${slug}.jpg` : OG_ZADANA;
}

/**
 * Title, description, canonical i Open Graph/Twitter za jednu stranicu (SEO audit 27.11.2026).
 *
 * Zašto helper: Next.js NE nasljeđuje og:title/og:description iz `title`/`description` — stranica
 * bez vlastitog `openGraph` dobija og:title root layouta, pa bi svaki podijeljen link pokazivao
 * isti naslov. Ovako svaka ruta dobija svoj naslov, opis i sliku iz jednog poziva.
 */
export function metaStranice({
  title,
  description,
  path,
  slika = OG_ZADANA,
  ogNaslov,
  type = "website",
}: {
  title: string;
  description: string;
  /** Putanja s trailing slashom, npr. "/shop/peskiri/" ili "/" za početnu. */
  path: string;
  /** Putanja do JPG-a 1200×630 u public/, npr. "/og/kategorije/peskiri.jpg". */
  slika?: string;
  /** Naslov za karticu linka; zadano = `title` bez sufiksa " | Aurelia.ba". */
  ogNaslov?: string;
  type?: "website" | "article";
}): Metadata {
  const url = `${SITE_URL}${path}`;
  const naslov = ogNaslov ?? title.replace(/\s*\|\s*Aurelia\.ba$/, "");
  const slikaUrl = `${SITE_URL}${slika}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: naslov,
      description,
      url,
      siteName: "Aurelia",
      locale: "bs_BA",
      type,
      images: [{ url: slikaUrl, width: 1200, height: 630, alt: naslov }],
    },
    twitter: {
      card: "summary_large_image",
      title: naslov,
      description,
      images: [slikaUrl],
    },
  };
}
