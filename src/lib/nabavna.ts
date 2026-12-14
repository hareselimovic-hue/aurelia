// Nabavne cijene i zarada po narudžbi (korisnik, 05.12.2026).
//
// Nabavne se čuvaju u bazi (tabela NabavnaCijena) i mijenjaju u /admin/nabavne/ — kad stigne roba
// po drugoj cijeni, mijenja se samo tamo. Svaka nova narudžba u trenutku kupovine kopira nabavnu u
// svoje stavke (`nabavnaPoKomadu`, src/app/api/narudzbe/route.ts), pa kasnija promjena NE mijenja
// zaradu već postojećih narudžbi. Narudžbe od prije ove funkcije nemaju kopiju — za njih se zarada
// računa po trenutnoj nabavnoj i označava kao procjena.

import type { NarudzbaStavka } from "@/app/api/narudzbe/types";
import { prisma } from "@/lib/prisma";
import { getAllProducts, getProductBySlug, type Proizvod } from "@/lib/products";

export type MapaNabavnih = Map<string, number>;

/** Ključ za pojedinačni komad iz seta (opcija koja nije "Kompletan set" i nema svoj proizvod). */
export function kljucOpcije(slug: string, nazivOpcije: string): string {
  return `${slug}::${nazivOpcije}`;
}

export async function ucitajNabavne(): Promise<MapaNabavnih> {
  const redovi = await prisma.nabavnaCijena.findMany();
  return new Map(redovi.map((r) => [r.kljuc, Number(r.cijena)]));
}

function zbirKomponenti(
  komponente: { slug: string; kolicina: number }[],
  mapa: MapaNabavnih
): number | null {
  let zbir = 0;
  for (const k of komponente) {
    const n = nabavnaProizvoda(getProductBySlug(k.slug), mapa);
    if (n === null) return null;
    zbir += n * k.kolicina;
  }
  return Math.round(zbir * 100) / 100;
}

/** Nabavna cijelog proizvoda (bez opcije): set s komponentama = zbir komponenti, inače vlastiti red. */
export function nabavnaProizvoda(proizvod: Proizvod | undefined, mapa: MapaNabavnih): number | null {
  if (!proizvod) return null;
  if (proizvod.komponente && proizvod.komponente.length > 0) {
    return zbirKomponenti(proizvod.komponente, mapa);
  }
  return mapa.get(proizvod.slug) ?? null;
}

/**
 * Nabavna po komadu za stavku korpe. `dimenzija` = naziv odabrane opcije (damast glat komadi);
 * "Kompletan set" (prva opcija) ide u korpu bez dimenzije, pa pada na nabavnu proizvoda.
 */
export function nabavnaStavke(
  slug: string,
  dimenzija: string | undefined,
  mapa: MapaNabavnih
): number | null {
  const proizvod = getProductBySlug(slug);
  // Proizvod izbačen iz kataloga (npr. stari "carsaf-240x260") — nabavna po slugu ako je unesena.
  if (!proizvod) return mapa.get(slug) ?? null;
  const opcija = dimenzija ? proizvod.opcije?.find((o) => o.naziv === dimenzija) : undefined;
  // Veličine (jastuk Medico): svaka veličina, i prva, ima svoj red `slug::veličina`.
  if (proizvod.opcijeSuVelicine) {
    const o = opcija ?? proizvod.opcije?.[0];
    return o ? (mapa.get(kljucOpcije(slug, o.naziv)) ?? null) : null;
  }
  if (opcija && opcija !== proizvod.opcije?.[0]) {
    if (opcija.komponente && opcija.komponente.length > 0) {
      return zbirKomponenti(opcija.komponente, mapa);
    }
    return mapa.get(kljucOpcije(slug, opcija.naziv)) ?? null;
  }
  return nabavnaProizvoda(proizvod, mapa);
}

/** Redovi koje vlasnik uređuje u /admin/nabavne/ (sve što nije izvedeno iz komponenti). */
export function redoviZaUredjivanje(): { kljuc: string; naziv: string; prodajna: number }[] {
  const redovi: { kljuc: string; naziv: string; prodajna: number }[] = [];
  for (const p of getAllProducts()) {
    if (p.komponente && p.komponente.length > 0) continue;
    if (p.opcijeSuVelicine) {
      for (const o of p.opcije ?? []) {
        redovi.push({ kljuc: kljucOpcije(p.slug, o.naziv), naziv: `${p.naziv} ${o.naziv}`, prodajna: o.cijena });
      }
      continue;
    }
    redovi.push({ kljuc: p.slug, naziv: p.naziv, prodajna: p.cijena });
    for (const o of p.opcije?.slice(1) ?? []) {
      if (o.komponente && o.komponente.length > 0) continue; // npr. čaršaf = zaseban proizvod
      redovi.push({ kljuc: kljucOpcije(p.slug, o.naziv), naziv: `${p.naziv} — samo ${o.naziv}`, prodajna: o.cijena });
    }
  }
  return redovi;
}

export type ZaradaNarudzbe = {
  /** Prihod od robe: naplaćeno bez dostave (popust je već oduzet). */
  prihod: number;
  nabavna: number;
  zarada: number;
  /** Marža = zarada / nabavna (isti način kao docs/cijene-aurelia.md). */
  marza: number | null;
  /** Neka stavka nema zamrznutu nabavnu — korištena trenutna (narudžbe prije 05.12.2026). */
  procjena: boolean;
  /** Neka stavka nema nabavnu ni sada — zarada se ne može izračunati. */
  nepotpuno: boolean;
  stavke: { naziv: string; kolicina: number; cijena: number; nabavna: number | null }[];
};

export function izracunajZaradu(
  narudzba: { stavke: unknown; ukupnaCijena: unknown; cijenaDostave: unknown },
  mapa: MapaNabavnih
): ZaradaNarudzbe {
  const stavke = (narudzba.stavke as NarudzbaStavka[]) ?? [];
  let nabavna = 0;
  let procjena = false;
  let nepotpuno = false;
  const detalji = stavke.map((s) => {
    let n: number | null;
    if (typeof s.nabavnaPoKomadu === "number") {
      n = s.nabavnaPoKomadu;
    } else {
      n = nabavnaStavke(s.slug, s.dimenzija, mapa);
      procjena = true;
    }
    if (n === null) nepotpuno = true;
    else nabavna += n * s.kolicina;
    return {
      naziv: s.dimenzija ? `${s.naziv} (${s.dimenzija})` : s.naziv,
      kolicina: s.kolicina,
      cijena: s.cijenaPoKomadu,
      nabavna: n,
    };
  });
  const prihod = Math.round((Number(narudzba.ukupnaCijena) - Number(narudzba.cijenaDostave)) * 100) / 100;
  nabavna = Math.round(nabavna * 100) / 100;
  const zarada = Math.round((prihod - nabavna) * 100) / 100;
  return {
    prihod,
    nabavna,
    zarada,
    marza: nabavna > 0 ? zarada / nabavna : null,
    procjena,
    nepotpuno,
    stavke: detalji,
  };
}
