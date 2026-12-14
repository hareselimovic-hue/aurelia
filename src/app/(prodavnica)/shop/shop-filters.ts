// Čista logika filtriranja/sortiranja/URL-parsinga za shop stranicu (src/app/shop/page.tsx +
// src/app/shop/filters.tsx). CLAUDE_aurelia.md §5-03 je "tehnički najosjetljiviji dio cijelog
// projekta" — filteri rade isključivo preko URL search parametara, nikad preko JS state-a bez
// promjene URL-a, pa ova logika mora biti čista funkcija (raw searchParams -> proizvodi /
// robots / canonical), bez React hooks-a, da je koriste i generateMetadata (server) i UI
// komponenta (client) na isti način.
//
// Namjerno odvojeno od page.tsx: generateMetadata i default export dijele ovu logiku, a
// filters.tsx (client, zbog Sheet drawera na mobilnom) je uvozi za gradnju href-ova i aktivnih
// stanja bez duplirane implementacije.

import type { Proizvod } from "@/lib/products";

/** Next.js 16 (page.js API ref, node_modules/next/dist/docs) prosljeđuje searchParams kao
 * Promise koji se resolvuje u ovaj oblik — svaki ključ može biti string, string[] (ponovljen
 * parametar u URL-u) ili undefined. */
export type RawSearchParams = { [key: string]: string | string[] | undefined };

/** Normalizovan oblik — svaki filter/sort parametar je najviše jedna vrijednost. */
export type ShopParams = {
  vrsta?: string;
  materijal?: string;
  dimenzija?: string;
  boja?: string;
  cijena?: string;
  sort?: string;
  /** Pretraga iz menija u headeru (03.12.2026) — isti URL koji najavljuje WebSite SearchAction
   * schema na početnoj (`/shop/?q=…`). Nije FilterKey: ne broji se u filtere, a stranica s
   * rezultatima je uvijek noindex (vidi izracunajRobots). */
  q?: string;
};

// Filteri iz CLAUDE_aurelia.md §5-03 (materijal, dimenzija, boja, cijena) + "vrsta" dodan po
// eksplicitnoj uputi orkestratora ("Proizvodi imaju kategorije: string[] polje ... i materijal
// polje — koristi ih za filtere"): stvaran asortiman miješa posteljinu/peškire/čaršafe u istom
// shop gridu (nepoznato kad je §5-03 pisan), pa je filter po vrsti proizvoda neophodan da grid
// ostane upotrebljiv. "sort" NIJE u ovoj listi — ima strože, zasebno noindex pravilo ispod.
const FILTER_KEYS = ["vrsta", "materijal", "dimenzija", "boja", "cijena"] as const;
export type FilterKey = (typeof FILTER_KEYS)[number];
const SVI_KLJUCEVI = [...FILTER_KEYS, "sort"] as const;

function prviParam(value: string | string[] | undefined): string | undefined {
  const jedna = Array.isArray(value) ? value[0] : value;
  return jedna ? jedna : undefined;
}

/** Pretvara sirovi (await searchParams) rezultat u normalizovan ShopParams oblik. */
export function normalizeSearchParams(raw: RawSearchParams): ShopParams {
  return {
    vrsta: prviParam(raw.vrsta),
    materijal: prviParam(raw.materijal),
    dimenzija: prviParam(raw.dimenzija),
    boja: prviParam(raw.boja),
    cijena: prviParam(raw.cijena),
    sort: prviParam(raw.sort),
    q: prviParam(raw.q)?.trim().slice(0, 80) || undefined,
  };
}

/** Mala slova + bez dijakritike, da "carsaf", "Čaršaf" i "čaršaf" daju isti rezultat. */
function normalizujTekst(tekst: string): string {
  return tekst
    .toLowerCase()
    .replace(/đ/g, "dj")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[×x]/g, "x");
}

/** Pretraga: svaka upisana riječ mora se pojaviti negdje u proizvodu (naziv, opis, materijal,
 * boja, dimenzije, kategorije, specifikacije). Bez ovoga "bracna posteljina" bi vratila i peškire. */
export function pretraziProizvode(products: Proizvod[], upit: string | undefined): Proizvod[] {
  if (!upit) return products;
  // Grubi "korijen" riječi: dužim riječima se skida završni samoglasnik, da padeži/množina
  // ("posteljine", "jastucnice", "peskiri") nađu "posteljina", "jastucnica", "peskir".
  const rijeci = normalizujTekst(upit)
    .split(/\s+/)
    .filter(Boolean)
    .map((r) => (r.length > 4 ? r.replace(/[aeiou]$/, "") : r));
  if (rijeci.length === 0) return products;
  // Relevantnost: prvo proizvodi kojima su sve riječi u NAZIVU (npr. "peškir" → Peškir 140×70),
  // pa oni gdje se riječ nalazi samo u opisu/sastavu (npr. puni set koji sadrži peškire).
  const uNazivu = (p: Proizvod) => {
    const naziv = normalizujTekst(p.naziv);
    return rijeci.every((r) => naziv.includes(r)) ? 0 : 1;
  };
  return products
    .filter((p) => {
      const tekst = normalizujTekst(
        [
          p.naziv,
          p.opisKratki,
          p.materijal,
          p.boja,
          ...p.dimenzije,
          ...p.kategorije,
          vrstaProizvoda(p),
          ...p.specifikacije.map((s) => `${s.kljuc} ${s.vrijednost}`),
        ].join(" ")
      );
      return rijeci.every((r) => tekst.includes(r));
    })
    .sort((a, b) => uNazivu(a) - uNazivu(b));
}

/** Broj istovremeno aktivnih filtera (BEZ sort-a — sort ima sopstveno, strože pravilo ispod). */
export function brojAktivnihFiltera(params: ShopParams): number {
  return FILTER_KEYS.filter((key) => Boolean(params[key])).length;
}

/**
 * CLAUDE_aurelia.md §5-03, blokirajuća pravila:
 * - 2 ili više istovremeno aktivnih filtera -> `noindex,follow`
 * - sortiranje aktivno (eksplicitna `sort` vrijednost u URL-u) -> UVIJEK `noindex,follow`,
 *   nezavisno od broja filtera (čak i sort + 0 filtera je noindex — "sortiranje nikad ne smije
 *   biti indeksirano ako je eksplicitno postavljeno u URL-u")
 * - inače (0 ili 1 filter, bez sort parametra) -> `index,follow`
 *
 * Canonical NIJE dio ove funkcije — on je konstantan (`/shop/`) u SVIM slučajevima, računa se
 * direktno u generateMetadata (page.tsx).
 */
export function izracunajRobots(params: ShopParams): { index: boolean; follow: boolean } {
  const sortAktivan = Boolean(params.sort);
  const dvaPlusFiltera = brojAktivnihFiltera(params) >= 2;
  // Rezultati pretrage se nikad ne indeksiraju (beskonačno mnogo ?q= varijanti iste stranice).
  const pretraga = Boolean(params.q);
  return { index: !sortAktivan && !dvaPlusFiltera && !pretraga, follow: true };
}

/** Izvodi "vrstu" proizvoda iz `kategorije` polja (products.ts) — koristi se za filter i za
 * grupisanje u SEO tabeli. Redoslijed provjera je namjeran: "damast"/"bracna" su pod-kategorije
 * posteljine, pa padaju u "posteljina" granu preko `return` na kraju. */
export function vrstaProizvoda(
  p: Proizvod
): "posteljina" | "peskiri" | "carsafi" | "jastuci-i-jorgani" {
  if (p.kategorije.includes("peskiri")) return "peskiri";
  if (p.kategorije.includes("carsafi")) return "carsafi";
  if (p.kategorije.includes("jastuci-i-jorgani")) return "jastuci-i-jorgani";
  return "posteljina";
}

// "posteljina" NEMA pilulu/filter-URL (SEO odluka 29.08.2026) — /shop/ je sama po sebi već
// fokusirana na posteljinu (H1 "Posteljina od pamučnog damasta"), pa ne treba zaseban
// ?vrsta=posteljina URL koji bi samo duplirao istu stranicu. Peškiri i čaršafi imaju prave
// kategorijske stranice (/shop/peskiri/, /shop/carsafi/) na koje njihove pilule vode — vidi
// vrstaHref() u ./filters.tsx.
export const VRSTA_OPCIJE: { value: string; label: string }[] = [
  { value: "peskiri", label: "Peškiri" },
  { value: "carsafi", label: "Čaršafi" },
  // 14.12.2026: jastuk Medico prvi artikal. Za sada filter `/shop/?vrsta=jastuci-i-jorgani`
  // (1 filter = index, canonical /shop/); vlastita stranica kad budu 4+ artikla (§12).
  { value: "jastuci-i-jorgani", label: "Jastuci i jorgani" },
];

// Cijena kao opisni raspon (bucket) umjesto slobodnog min/max unosa — jednostavnije za URL i
// dovoljno za 8 proizvoda iz faze 1. Granice pokrivaju stvaran raspon cijena (3-55 KM) sa
// rezervom za buduće, skuplje artikle (bucket "50-plus").
export const CIJENA_OPCIJE: {
  value: string;
  label: string;
  test: (cijena: number) => boolean;
}[] = [
  { value: "do-10", label: "do 10 KM", test: (c) => c <= 10 },
  { value: "10-20", label: "10–20 KM", test: (c) => c > 10 && c <= 20 },
  { value: "20-50", label: "20–50 KM", test: (c) => c > 20 && c <= 50 },
  { value: "50-plus", label: "50 KM i više", test: (c) => c > 50 },
];

export function materijalOpcije(products: Proizvod[]): string[] {
  return Array.from(new Set(products.map((p) => p.materijal))).sort();
}

export function dimenzijaOpcije(products: Proizvod[]): string[] {
  return Array.from(new Set(products.flatMap((p) => p.dimenzije))).sort();
}

export function bojaOpcije(products: Proizvod[]): string[] {
  return Array.from(new Set(products.map((p) => p.boja))).sort();
}

/** Kozmetičko formatiranje dimenzije za prikaz ("140x200 cm" -> "140×200 cm"). Vrijednost
 * korištena za filtriranje/URL ostaje sirova (iz products.ts) — samo label se formatira. */
export function formatDimenzija(dimenzija: string): string {
  return dimenzija.replace(/(\d)\s*x\s*(\d)/gi, "$1×$2");
}

export function filtrirajProizvode(products: Proizvod[], params: ShopParams): Proizvod[] {
  return products.filter((p) => {
    if (params.vrsta && vrstaProizvoda(p) !== params.vrsta) return false;
    if (params.materijal && p.materijal !== params.materijal) return false;
    if (params.dimenzija && !p.dimenzije.includes(params.dimenzija)) return false;
    if (params.boja && p.boja !== params.boja) return false;
    if (params.cijena) {
      const opcija = CIJENA_OPCIJE.find((o) => o.value === params.cijena);
      if (opcija && !opcija.test(p.cijena)) return false;
    }
    return true;
  });
}

export const SORT_OPCIJE: { value: string; label: string }[] = [
  { value: "novo", label: "Novo" },
  { value: "cijena-asc", label: "Cijena ↑" },
  { value: "cijena-desc", label: "Cijena ↓" },
];

/** "novo" je zadano (prirodni redoslijed iz products.ts) i NIKAD ne ide u URL kao `sort=novo` —
 * vidi hrefSortiranja u filters.tsx. Ovdje se i dalje tretira kao validna eksplicitna vrijednost
 * radi robusnosti (npr. ručno ukucan URL). */
export function sortirajProizvode(products: Proizvod[], sort: string | undefined): Proizvod[] {
  if (sort === "cijena-asc") return [...products].sort((a, b) => a.cijena - b.cijena);
  if (sort === "cijena-desc") return [...products].sort((a, b) => b.cijena - a.cijena);
  return products;
}

/** Gradi `/shop/` href sa izmijenjenim jednim parametrom, čuvajući ostale trenutno aktivne.
 * `value: undefined` uklanja taj parametar (koristi se i za toggle-off klik na već aktivnu
 * opciju, i za "Sve"/"Novo" linkove). */
export function hrefSaIzmjenom(
  current: ShopParams,
  key: FilterKey | "sort",
  value: string | undefined
): string {
  const usp = new URLSearchParams();
  for (const k of SVI_KLJUCEVI) {
    if (k === key) continue;
    const v = current[k];
    if (v) usp.set(k, v);
  }
  if (value) usp.set(key, value);
  const qs = usp.toString();
  return `/shop/${qs ? `?${qs}` : ""}`;
}
