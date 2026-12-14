// Zaliha po proizvodu — admin-only pregled (korisnik, 10.10.2026), namjerno NEPOVEZANO sa
// checkout/shop stranicama (ne blokira kupovinu, samo signal vlasniku u adminu). Jedina
// automatika je skidanje sa zalihe kad se narudžba označi poslano (src/app/admin/narudzbe/
// actions.ts) — ova funkcija je čista logika razlaganja stavki, bez pristupa bazi, da se može
// testirati nezavisno i koristiti i iz server akcije i (po potrebi) iz skripte/testa.

import { getAllProducts, getProductBySlug } from "@/lib/products";
import type { NarudzbaStavka } from "@/app/api/narudzbe/types";

/** Red zalihe za jednu veličinu artikla s `opcijeSuVelicine` — isti format kao kljucOpcije
 *  (src/lib/nabavna.ts), ponovljen ovdje jer ovaj fajl ne smije uvoziti prisma. */
export function kljucVelicine(slug: string, velicina: string): string {
  return `${slug}::${velicina}`;
}

/** Redovi za /admin/zaliha/: jedan po proizvodu, a za artikle s veličinama jedan po veličini. */
export function redoviZalihe(): { kljuc: string; naziv: string; jeBundle: boolean }[] {
  return getAllProducts().flatMap((p) =>
    p.opcijeSuVelicine && p.opcije?.length
      ? p.opcije.map((o) => ({ kljuc: kljucVelicine(p.slug, o.naziv), naziv: `${p.naziv} ${o.naziv}`, jeBundle: false }))
      : [{ kljuc: p.slug, naziv: p.naziv, jeBundle: Boolean(p.komponente && p.komponente.length > 0) }]
  );
}

/**
 * Pretvara stavke narudžbe u mapu (slug proizvoda -> količina za skidanje sa zalihe). "Puni set"
 * proizvodi (imaju `komponente` u products.ts) se razlažu na stvarne komponente umjesto da se
 * njihov vlastiti slug skida — set se ne drži kao zaseban fizički artikal na zalihi, sastavlja
 * se iz istih komada koji se prodaju i pojedinačno.
 */
export function izracunajSkidanjeZalihe(stavke: NarudzbaStavka[]): Map<string, number> {
  const skidanje = new Map<string, number>();

  function dodaj(slug: string, kolicina: number) {
    skidanje.set(slug, (skidanje.get(slug) ?? 0) + kolicina);
  }

  for (const stavka of stavke) {
    const proizvod = getProductBySlug(stavka.slug);
    // Pojedinačni komad iz seta (damast glat opcije, 17.11.2026) — skida se samo ono što ta
    // opcija stvarno jeste (npr. čaršaf → zasebni čaršaf proizvod), NE cijeli set.
    const opcija = proizvod?.opcije?.find((o) => o.naziv === stavka.dimenzija);
    // Veličine istog artikla (jastuk Medico, 14.12.2026): zaliha se vodi po veličini, red
    // `slug::veličina` (isti ključ kao nabavna, vidi redoviZalihe niže).
    if (proizvod?.opcijeSuVelicine) {
      const o = opcija ?? proizvod.opcije?.[0];
      dodaj(o ? kljucVelicine(proizvod.slug, o.naziv) : stavka.slug, stavka.kolicina);
      continue;
    }
    if (opcija) {
      for (const komponenta of opcija.komponente ?? []) {
        dodaj(komponenta.slug, komponenta.kolicina * stavka.kolicina);
      }
      continue;
    }
    if (proizvod?.komponente && proizvod.komponente.length > 0) {
      for (const komponenta of proizvod.komponente) {
        dodaj(komponenta.slug, komponenta.kolicina * stavka.kolicina);
      }
    } else {
      dodaj(stavka.slug, stavka.kolicina);
    }
  }

  return skidanje;
}
