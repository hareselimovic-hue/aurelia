/**
 * Blog (od 28.11.2026). Svaki članak je jedan fajl u src/content/blog/<slug>.tsx koji izvozi
 * `clanak` (podaci ispod) i `Sadrzaj` (sam tekst kao JSX). Novi članak = novi fajl + jedan red
 * u CLANCI nizu na dnu ovog fajla.
 *
 * `status: "nacrt"` → članak se vidi samo lokalno (npm run dev), ne na produkciji, ne u sitemapu.
 */
import type { ComponentType } from "react";

import * as carsafNaGumuIliRavni from "@/content/blog/carsaf-na-gumu-ili-ravni";
import * as damastPosteljinaZaHotele from "@/content/blog/damast-posteljina-za-hotele-i-apartmane";
import * as damastRanforSatenPerkal from "@/content/blog/damast-ranfor-saten-perkal";
import * as dimenzijePosteljine from "@/content/blog/dimenzije-posteljine";
import * as odrzavanjePosteljine from "@/content/blog/odrzavanje-posteljine";
import * as kakoBijelaPosteljina from "@/content/blog/kako-bijela-posteljina-ostaje-bijela";
import * as kakoJeNastalaAurelia from "@/content/blog/kako-je-nastala-aurelia";
import * as kolikoPosteljineZaApartman from "@/content/blog/koliko-posteljine-za-apartman";

export type ClanakMeta = {
  slug: string; // bez dijakritike, crtice: "dimenzije-posteljine"
  naslov: string; // H1 i naslov kartice
  /** <title> ako treba drugačiji od naslova (bez " | Aurelia.ba", dodaje se automatski). */
  metaNaslov?: string;
  /** Meta description, max 155 znakova. */
  opis: string;
  /** "Ukratko" okvir na vrhu članka — 2–3 rečenice s direktnim odgovorom. */
  ukratko: string;
  kategorija: string; // eyebrow iznad naslova, npr. "Vodič"
  objavljeno: string; // "2026-12-01"
  azurirano?: string;
  minutaCitanja: number;
  slika: { url: string; alt: string };
  /** OG slika (1200×630 JPG iz public/og/); zadano = OG slika prvog povezanog proizvoda. */
  ogSlika?: string;
  /** Poglavlja za "Sadržaj" listu — id mora odgovarati id-u <h2> u tekstu. */
  poglavlja: { id: string; naslov: string }[];
  /** Slugovi proizvoda iz products.ts koji se prikazuju na dnu članka. */
  proizvodi: string[];
  status: "objavljeno" | "nacrt";
};

export type Clanak = ClanakMeta & { Sadrzaj: ComponentType };

const svi: Clanak[] = [dimenzijePosteljine, odrzavanjePosteljine, damastRanforSatenPerkal, kakoJeNastalaAurelia, kakoBijelaPosteljina, kolikoPosteljineZaApartman, carsafNaGumuIliRavni, damastPosteljinaZaHotele].map((m) => ({ ...m.clanak, Sadrzaj: m.Sadrzaj }));

const prikaziNacrte = process.env.NODE_ENV !== "production";

/** Vidljivi članci, najnoviji prvi. */
export function getClanci(): Clanak[] {
  return svi
    .filter((c) => c.status === "objavljeno" || prikaziNacrte)
    .sort((a, b) => b.objavljeno.localeCompare(a.objavljeno));
}

export function getClanak(slug: string): Clanak | undefined {
  return getClanci().find((c) => c.slug === slug);
}

/** "2026-12-01" → "1. decembra 2026." */
export function formatDatum(iso: string): string {
  const mjeseci = [
    "januara", "februara", "marta", "aprila", "maja", "juna",
    "jula", "augusta", "septembra", "oktobra", "novembra", "decembra",
  ];
  const [g, m, d] = iso.split("-").map(Number);
  return `${d}. ${mjeseci[m - 1]} ${g}.`;
}
