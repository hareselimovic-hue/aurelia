// Model podataka proizvoda — CLAUDE_aurelia.md §3 (obavezujuća specifikacija).
//
// Status (docs/product-data-raw.md, korisnik 22.08.2026): 8 od 15 proizvoda faze 1 ima stvarne
// podatke (cijena + dimenzija, iz cjenovnika). Fali još 7 da se dostigne cilj od 15 iz §1 — dodati
// ih ovdje kad korisnik pošalje ostatak asortimana. Boje i fotografije nedostaju za sve — vidi
// PLACEHOLDER_IMAGE i BOJA_PRIVREMENA niže.

/**
 * Minimalni shape proizvoda po CLAUDE_aurelia.md §3.
 *
 * Napomena o `materijal`: originalni union u specifikaciji je
 * "pamuk" | "ranforce" | "saten" | "mikrofiber". Proširen je sa "pamučni damast" jer stvarni
 * asortiman (posteljina od damasta, stavke #1-2 iz product-data-raw.md) koristi žakardno tkanje
 * koje ne odgovara nijednoj od te 4 vrijednosti.
 */
export type Proizvod = {
  slug: string; // "pamucna-posteljina-aurora" — malim slovima, crtica, bez dijakritike
  naziv: string; // "Pamučna posteljina Aurora 200x200"
  cijena: number; // 49.90
  cijenaStara?: number; // za prikaz sniženja
  materijal: "pamuk" | "ranforce" | "saten" | "mikrofiber" | "pamučni damast";
  dimenzije: string[]; // ["140x200 cm", "160x200 cm", "200x200 cm"]
  boja: string;
  opisKratki: string; // ~50 riječi, ide iznad preloma
  /** Meta description za Google (SEO audit 27.11.2026): ručno pisan, max 155 znakova. Kad ga
   *  nema, generateMetadata skraćuje `opisKratki` na cijelu rečenicu/riječ (src/lib/meta-opis.ts). */
  metaOpis?: string;
  opisDugi: string; // 150-250 riječi, JEDINSTVEN za svaki proizvod
  specifikacije: { kljuc: string; vrijednost: string }[];
  slike: { url: string; alt: string }[]; // min 4, prva je glavna
  naStanju: boolean;
  kategorije: string[]; // ["pamucna", "bracna"] — za filtere u fazi 1
  /** Kratak tekst za "traku"/bedž u uglu kartice, npr. "Ušteda 15%" (korisnik, 23.08.2026 — set
   *  proizvodi). Opciono, generičko polje — nije vezano samo za popuste. */
  bedz?: string;
  /**
   * Da li `dimenzije[]` predstavlja STVARAN izbor (kupac bira TAČNO JEDNU od ponuđenih veličina) —
   * default `false`/undefined. Kad je false (ili nedefinisano), `dimenzije[]` se i dalje prikazuje
   * na proizvodnoj stranici, ali kao INFORMATIVNA, neklikljiva lista (npr. komponente seta —
   * "Slifer 200x200", "Jastučnica 50x70 (2 kom)", "Čaršaf na gumu 220x240"... — sve se dobija
   * zajedno, biranje jedne stavke ne mijenja šta se kupuje). Postavi na `true` samo za proizvode
   * gdje kupac stvarno bira jednu od više alternativnih veličina istog artikla (trenutno nijedan
   * proizvod u katalogu ne treba ovo — korisnički feedback 23.08.2026: birač je bio klikljiv i za
   * setove i za damast bračnu posteljinu iako izbor ništa nije mijenjao, što je zbunjivalo kupce).
   */
  dimenzijeSuIzbor?: boolean;
  /**
   * Za "puni set" bundle proizvode: stvarni sastav u pojedinačnim proizvodima iz ovog istog
   * kataloga (slug + količina). Koristi se SAMO za automatsko skidanje zalihe kad se narudžba
   * označi poslano (src/lib/zaliha.ts) — `dimenzije[]` iznad ostaje čisto prikazni tekst na
   * stranici, ovo je mašinski čitljiva verzija istog sastava. Nedefinisano za proizvode koji
   * nisu bundle (zaliha im se skida direktno po vlastitom slugu).
   */
  komponente?: { slug: string; kolicina: number }[];
  /**
   * Opcije kupovine na proizvodnoj stranici (korisnik, 17.11.2026 — damast glat): kupac bira
   * kompletan set ILI jedan komad iz seta, cijena se mijenja po izboru. PRVA opcija je uvijek
   * kompletan set (cijena = `cijena` proizvoda) i u korpi ide BEZ `dimenzija` (kao i do sada).
   * Ostale opcije idu u korpu s `dimenzija` = `naziv` opcije — tako se vide u korpi, mailu i
   * adminu bez promjene modela narudžbe. `komponente` = šta se skida sa zalihe za tu opciju
   * (prazno/nedefinisano = ništa, jer taj komad nema vlastiti red na zalihi).
   */
  opcije?: { naziv: string; cijena: number; komponente?: { slug: string; kolicina: number }[] }[];
  /**
   * `opcije` su VELIČINE istog artikla, ne set + komadi (korisnik, 14.12.2026 — jastuk Medico
   * 50×70 / 60×80). Tada nema "Kompletan set": SVAKA opcija ide u korpu s `dimenzija` = naziv
   * opcije (i prva), nabavna i zaliha se vode po veličini (ključ `slug::naziv`, vidi
   * kljucOpcije u src/lib/nabavna.ts), a `cijena` proizvoda = cijena najmanje veličine ("od").
   */
  opcijeSuVelicine?: boolean;
};

/**
 * Sentinel vrijednost za nedostajuće fotografije proizvoda. Komponente koje renderuju sliku
 * (npr. `KarticaProizvoda`) provjeravaju `url === PLACEHOLDER_IMAGE` i u tom slučaju renderuju
 * `<PlaceholderImage>` (čist CSS/DOM, src/components/placeholder-image.tsx) umjesto `<img>`, jer
 * fajl na ovoj putanji stvarno ne postoji. Kad prave fotografije stignu, mijenja se samo ova
 * putanja (i alt tekst ostaje isti) — struktura modela se ne mijenja.
 */
export const PLACEHOLDER_IMAGE = "/placeholder/proizvod.jpg";

// Boja "Prema dogovoru" je privremena vrijednost za SVE proizvode — korisnik još nije potvrdio
// konkretne boje/varijante iz asortimana (docs/product-data-raw.md: "Nedostaje za sve: boje").
const BOJA_PRIVREMENA = "Prema dogovoru";

// Alt šablon iz CLAUDE_aurelia.md §3 je "{materijal} posteljina {boja} {dimenzija}", pisan prije
// nego što su peškiri/čaršafi ušli u katalog (sada dio istog Proizvod modela, CLAUDE.md pravilo:
// bez posebne SEO kategorije za njih u fazi 1). Da alt tekst ostane tačan i za njih, riječ
// "posteljina" se ovdje generiše iz stvarne vrste proizvoda umjesto da bude hardkodirana.
function vrstaZaAlt(kategorije: string[]): string {
  if (kategorije.includes("peskiri")) return "peškir";
  if (kategorije.includes("carsafi")) return "čaršaf";
  if (kategorije.includes("jastuci")) return "jastuk";
  if (kategorije.includes("jorgani")) return "jorgan";
  return "posteljina";
}

/** Alt tekst se generiše iz atributa proizvoda, NIKAD iz imena fajla (CLAUDE_aurelia.md §3, §10). */
function generisiAlt(
  materijal: Proizvod["materijal"],
  kategorije: string[],
  boja: string,
  dimenzija: string
): string {
  return `${materijal} ${vrstaZaAlt(kategorije)} ${boja} ${dimenzija}`.trim();
}

/**
 * Generiše min. 4 slike po proizvodu ("min 4, prva je glavna" — CLAUDE_aurelia.md §3).
 * `stvarneSlike` (Claude Design projekat "Posteljina za web shop", 24.08.2026) popunjava prve
 * pozicije galerije po redoslijedu — ostatak do `broj` ostaje placeholder dok ne stigne više
 * fotografija po proizvodu.
 */
function generisiSlike(
  materijal: Proizvod["materijal"],
  kategorije: string[],
  boja: string,
  dimenzija: string,
  stvarneSlike: string[] = [],
  broj = 4
): { url: string; alt: string }[] {
  const alt = generisiAlt(materijal, kategorije, boja, dimenzija);
  const slike = Array.from({ length: Math.max(broj, stvarneSlike.length) }, () => ({
    url: PLACEHOLDER_IMAGE,
    alt,
  }));
  stvarneSlike.forEach((url, i) => {
    slike[i] = { url, alt };
  });
  return slike;
}

/**
 * Slike za "puni set" proizvode (korisnik, 15.12.2026: "iste slike na svim punim setovima") —
 * isti raspored za sva 4 seta: složen set (glavna, 20.12.2026), set na krevetu s peškirima, posteljina na krevetu, detalj
 * posteljine, (dodatni komad seta, npr. čaršaf na gumu), veliki peškiri, mali peškiri, stopa.
 */
function slikeSeta(glavna: string, naKrevetu: string, posteljina: string[], dodatno: string[] = []): string[] {
  return [
    glavna,
    naKrevetu,
    ...posteljina,
    ...dodatno,
    "/images/products/peskiri-veliki.webp",
    "/images/products/peskiri-mali-85x45.webp",
    "/images/products/stopa-za-noge-1.webp",
  ];
}

export const PROIZVODI: Proizvod[] = [
  {
    slug: "posteljina-od-damasta-uska-linija",
    naziv: "Posteljina od damasta — uska linija (Slifer + 1 jastučnica)",
    // Cijena (korisnik, 26.11.2026): 34,90 → 39,90 KM (nabavna 18 KM, Word avgust 2026).
    // 05.12.2026: 39,90 → 43,90 KM (korisnik) — nova nabavna Damast Stripe 34,69 KM s PDV-om;
    // prvi korak, kasnije moguće 49,90 KM.
    cijena: 43.9,
    materijal: "pamučni damast",
    dimenzije: ["140x200 cm"],
    boja: BOJA_PRIVREMENA,
    // TODO copy: aurelia-copywriter — privremen tekst iz ranijeg razgovora s korisnikom, NIJE
    // finalni marketinški copy. Copywriter agent piše finalnu, jedinstvenu verziju za svih 15
    // proizvoda (CLAUDE_aurelia.md §7: "kopiranje opisa od dobavljača je najveća greška").
    opisKratki:
      "Posteljina od 100% češljanog pamučnog damasta, žakardno tkanje s blagim sjajem. Set: Slifer (poplun-navlaka) 140×200 cm + 1 jastučnica.",
    // TODO copy: aurelia-copywriter — privremen tekst, ne finalni ton/dužina (150-250 riječi, §3).
    opisDugi:
      "Posteljina izrađena od 100% češljanog pamučnog damasta sa žakardnim tkanjem koje daje blagi, prirodan sjaj tkanini. Set uska linija sadrži Slifer (navlaku za poplun) dimenzija 140×200 cm i jednu jastučnicu. Materijal je dugotrajan i izdržava pranje na temperaturi do 95°C, što ga čini praktičnim za svakodnevnu upotrebu i redovno održavanje.",
    specifikacije: [
      { kljuc: "Materijal", vrijednost: "100% pamučni damast (žakardno tkanje)" },
      { kljuc: "Set sadrži", vrijednost: "Slifer + 1 jastučnica" },
      { kljuc: "Dimenzija Slifer", vrijednost: "140×200 cm" },
      { kljuc: "Pranje", vrijednost: "do 95°C" },
    ],
    slike: generisiSlike(
      "pamučni damast",
      ["posteljina", "damast"],
      BOJA_PRIVREMENA,
      "140x200 cm",
      [
        "/images/products/glavna-posteljina-od-damasta-uska-linija.webp",
        "/images/products/single-1-hotel.webp",
        "/images/products/single-2-stol.webp",
        "/images/products/single-3-detalj.webp",
      ]
    ),
    naStanju: true,
    kategorije: ["posteljina", "damast"],
  },
  {
    slug: "posteljina-od-damasta-bracna",
    // NAPOMENA (korisnik, 22.08.2026): "čaršaf na gumu" je izbačen iz ovog seta — prodaje se
    // zasebno kao svoj proizvod (vidi "carsaf-na-gumu-bracni-220x240" niže). Finalna prodajna
    // cijena (79,90 KM, korisnik 23.08.2026) potvrđena je nakon ove izmjene seta.
    naziv: "Posteljina od damasta — bračna (Slifer + 2 jastučnice)",
    cijena: 79.9,
    materijal: "pamučni damast",
    dimenzije: ["Slifer 200x200 cm", "jastučnica 50x70 cm (2 kom)"],
    boja: BOJA_PRIVREMENA,
    opisKratki:
      "Bračni set posteljine od 100% pamučnog damasta sa suptilnim žakardnim uzorkom. Sadrži Slifer (navlaku za poplun) 200×200 cm i dvije jastučnice 50×70 cm — dovoljno za dvoje. Tkanina ima blagi prirodan sjaj i gustu strukturu koja ne gubi oblik ni nakon čestih pranja.",
    metaOpis:
      "Bračna posteljina od 100% pamučnog damasta: Slifer 200×200 i 2 jastučnice 50×70 cm. Ne gubi oblik ni nakon pranja. Dostava po cijeloj BiH.",
    opisDugi:
      "Bračna linija posteljine od damasta pravljena je za parove kojima jedna posteljina treba pokriti cijeli krevet bez kompromisa u veličini. Slifer, odnosno navlaka za poplun, ima dimenzije 200×200 cm — dovoljno platna da se poplun ne izvlači na ivicama ni nakon nemirnije noći. Uz njega dolaze dvije jastučnice od 50×70 cm, po jedna za svaku stranu kreveta, iste teksture i uzorka kao Slifer, pa cijeli set izgleda usklađeno na krevetu, ne kao sastavljen iz dijelova.\n\nMaterijal je 100% pamučni damast — žakardno tkanje kod kojeg se uzorak utkiva direktno u nit, a ne štampa naknadno na površinu, zbog čega se ne gubi ni nakon dugogodišnje upotrebe i čestog pranja. Tkanina ima gustu strukturu i blagi, prirodan sjaj koji je vidljiviji na većoj površini Slifera nego na manjim komadima, pa bračni set posebno dobro pokazuje kvalitet tkanja. Podnosi pranje do 95°C, što ostavlja prostor i za povremenu dezinfekciju posteljine, na primjer poslije bolesti u domaćinstvu.",
    specifikacije: [
      { kljuc: "Materijal", vrijednost: "100% pamučni damast (žakardno tkanje)" },
      { kljuc: "Set sadrži", vrijednost: "Slifer + 2 jastučnice" },
      { kljuc: "Dimenzija Slifer", vrijednost: "200×200 cm" },
      { kljuc: "Dimenzija jastučnice", vrijednost: "50×70 cm (2 komada)" },
    ],
    slike: generisiSlike(
      "pamučni damast",
      ["posteljina", "damast", "bracna"],
      BOJA_PRIVREMENA,
      "200x200 cm",
      [
        "/images/products/glavna-posteljina-od-damasta-bracna.webp",
        "/images/products/bracna-1-hotel.webp",
        "/images/products/bracna-2-stol.webp",
        "/images/products/bracna-3-detalj.webp",
      ]
    ),
    naStanju: true,
    kategorije: ["posteljina", "damast", "bracna"],
  },
  {
    slug: "posteljina-od-damasta-glat-bracna",
    // Damast GLAT, hotelska izvedba (dobavljač 5.TB Company, ponuda 05/13/10/2026, stavka 1).
    // Cijena (korisnik, 06.11.2026): nabavna 72,00 KM bez PDV-a − 10% rabata = 64,80 KM + 30%
    // marže = 84,24 → 84,90 KM (prvobitno 125,90 KM uz ~1,94 kao ostali damast, korisnik smanjio).
    // 05.12.2026: 84,90 → 92,90 KM (korisnik, nakon poređenja s tržištem — Daphne glat TC210
    // ekvivalent ~105 KM na akciji). Marža 31% → 43%.
    naziv: "Posteljina od damasta glat — bračna (Slifer + čaršaf + 2 jastučnice)",
    cijena: 92.9,
    // Pojedinačni komadi (korisnik, 17.11.2026): ista formula kao set (nabavna − 10% + 30%),
    // zaokruženo na ,90 — navlaka 200×200 37,70 → 44,90; plahta 220×240 20,90 → 24,90;
    // jastučnica 7,00 → 8,90 (ponuda 05/13/10/2026, stavke 3, 5, 7).
    opcije: [
      { naziv: "Kompletan set", cijena: 92.9 },
      { naziv: "Slifer 200×200 cm", cijena: 44.9 },
      {
        naziv: "Čaršaf 220×240 cm",
        cijena: 24.9,
        komponente: [{ slug: "carsaf-220x240", kolicina: 1 }],
      },
      { naziv: "Jastučnica 50×70 cm", cijena: 8.9 },
    ],
    materijal: "pamučni damast",
    dimenzije: [
      "Slifer 200×200 cm",
      "Čaršaf 220×240 cm",
      "Jastučnica 50×70 cm (2 kom)",
    ],
    boja: "Bijela",
    opisKratki:
      "Kompletan hotelski set za bračni krevet 160×200 od glatkog bijelog damasta: Slifer 200×200 cm s preklopom, čaršaf 220×240 cm i dvije jastučnice 50×70 cm. Gustoća tkanja TC250, 180 g/m² — ista izvedba koju koriste hoteli.",
    metaOpis:
      "Hotelski set za bračni krevet od glatkog bijelog damasta TC250: Slifer 200×200, čaršaf 220×240 i 2 jastučnice. Dostava po BiH, plaćanje pouzećem.",
    opisDugi:
      "Ovo je posteljina u izvedbi koju hoteli biraju za svoje sobe: glatki bijeli damast, bez pruga i uzorka, s mekim, jedva primjetnim sjajem. Glat varijanta izgleda čisto i uredno na svakom krevetu i lako se kombinuje s bilo kojim enterijerom, a bijela boja ostaje svježa i poslije čestog pranja.\n\nSet je kompletan za bračni krevet dimenzija 160×200 cm. Slifer (navlaka za poplun) 200×200 cm ima preklop umjesto dugmadi ili rajsferšlusa, pa se poplun ubacuje brzo i ne izvlači se tokom noći. Čaršaf 220×240 cm ostavlja dovoljno platna da se uvuče ispod dušeka sa svih strana, a dvije jastučnice 50×70 cm su iste tkanine kao ostatak seta.\n\nTkanina ima gustoću TC250 i težinu 180 g/m² — dovoljno je čvrsta za svakodnevnu upotrebu i učestalo pranje, kakvo zahtijevaju apartmani i smještaj za izdavanje, a opet prijatna na dodir. Zato je ovaj set praktičan izbor i za vlasnike apartmana koji žele hotelski izgled kreveta, i za dom u kojem se posteljina često mijenja. Na rubu Slifera je ušivena Aurelia etiketa.",
    specifikacije: [
      { kljuc: "Materijal", vrijednost: "Damast glat (bez uzorka), hotelska izvedba" },
      { kljuc: "Gustoća / težina", vrijednost: "TC250, 180 g/m²" },
      { kljuc: "Set sadrži", vrijednost: "Slifer + čaršaf + 2 jastučnice" },
      { kljuc: "Slifer", vrijednost: "200×200 cm, s preklopom" },
      { kljuc: "Čaršaf", vrijednost: "220×240 cm" },
      { kljuc: "Jastučnice", vrijednost: "50×70 cm (2 komada)" },
      { kljuc: "Za krevet", vrijednost: "160×200 cm" },
    ],
    slike: generisiSlike(
      "pamučni damast",
      ["posteljina", "damast", "bracna"],
      "Bijela",
      "160x200 cm",
      [
        "/images/products/glavna-posteljina-od-damasta-glat-bracna.webp",
        "/images/products/glat-bracna-1-hotel.webp",
        "/images/products/glat-bracna-2-stol.webp",
        "/images/products/glat-bracna-4-bocno.webp",
        "/images/products/glat-bracna-5-odozgo.webp",
        "/images/products/glat-bracna-3-etiketa.webp",
      ]
    ),
    naStanju: true,
    kategorije: ["posteljina", "damast", "bracna"],
  },
  {
    slug: "posteljina-od-damasta-glat-single",
    // Damast GLAT, hotelska izvedba (5.TB Company, ponuda 05/13/10/2026, stavka 2 "SINGLE SET/plus").
    // Cijena (korisnik, 06.11.2026): nabavna 47,50 KM bez PDV-a − 10% rabata = 42,75 KM + 30%
    // marže = 55,58 → 55,90 KM (prvobitno 82,90 KM, korisnik smanjio).
    // 05.12.2026: 55,90 → 59,90 KM (korisnik, nakon poređenja s tržištem — Daphne glat TC210
    // ekvivalent ~69 KM na akciji). Marža 31% → 40%.
    naziv: "Posteljina od damasta glat — Single (Slifer + čaršaf + 1 jastučnica)",
    cijena: 59.9,
    // Pojedinačni komadi (korisnik, 17.11.2026): navlaka 140×200 26,50 → 31,90; plahta 150×240
    // 14,40 → 16,90; jastučnica 7,00 → 8,90 (ponuda 05/13/10/2026, stavke 4, 5, 6).
    opcije: [
      { naziv: "Kompletan set", cijena: 59.9 },
      { naziv: "Slifer 140×200 cm", cijena: 31.9 },
      {
        naziv: "Čaršaf 150×240 cm",
        cijena: 16.9,
        komponente: [{ slug: "carsaf-150x240", kolicina: 1 }],
      },
      { naziv: "Jastučnica 50×70 cm", cijena: 8.9 },
    ],
    materijal: "pamučni damast",
    dimenzije: ["Slifer 140×200 cm", "Čaršaf 150×240 cm", "Jastučnica 50×70 cm"],
    boja: "Bijela",
    opisKratki:
      "Kompletan hotelski set za Single krevet 90×200 od glatkog bijelog damasta: Slifer 140×200 cm s preklopom, čaršaf 150×240 cm i jastučnica 50×70 cm. Gustoća tkanja TC250, 180 g/m² — hotelska izvedba za dom i apartmane.",
    metaOpis:
      "Hotelski set za Single krevet od glatkog bijelog damasta TC250: Slifer 140×200, čaršaf 150×240 i jastučnica. Dostava po BiH, plaćanje pouzećem.",
    opisDugi:
      "Single set iz hotelske linije glatkog damasta napravljen je za krevete širine 90 cm — dječije i gostinjske sobe, apartmane s odvojenim krevetima ili hostelske i hotelske sobe. Tkanina je bijela, bez pruga i uzorka, s mekim sjajem koji krevetu daje uredan, \"tek namješten\" izgled.\n\nSet sadrži sve što krevet treba. Slifer 140×200 cm je malo širi od samog kreveta, pa poplun ostaje pokriven i kad visi preko ivica, a preklop ga drži unutra bez dugmadi. Čaršaf 150×240 cm je dovoljno dug i širok da se uvuče ispod dušeka, a jastučnica 50×70 cm je od iste tkanine, pa cijeli krevet izgleda usklađeno.\n\nGustoća tkanja TC250 i težina 180 g/m² su standard za smještaj gdje se posteljina mijenja nakon svakog gosta — tkanina podnosi učestalo pranje i ne gubi oblik. Ako opremate sobu s dva odvojena kreveta, dva ovakva seta daju isti hotelski izgled kao bračna varijanta. Na rubu Slifera je ušivena Aurelia etiketa.",
    specifikacije: [
      { kljuc: "Materijal", vrijednost: "Damast glat (bez uzorka), hotelska izvedba" },
      { kljuc: "Gustoća / težina", vrijednost: "TC250, 180 g/m²" },
      { kljuc: "Set sadrži", vrijednost: "Slifer + čaršaf + 1 jastučnica" },
      { kljuc: "Slifer", vrijednost: "140×200 cm, s preklopom" },
      { kljuc: "Čaršaf", vrijednost: "150×240 cm" },
      { kljuc: "Jastučnica", vrijednost: "50×70 cm" },
      { kljuc: "Za krevet", vrijednost: "90×200 cm" },
    ],
    slike: generisiSlike(
      "pamučni damast",
      ["posteljina", "damast"],
      "Bijela",
      "90x200 cm",
      [
        "/images/products/glavna-posteljina-od-damasta-glat-single.webp",
        "/images/products/glat-single-1-hotel.webp",
        "/images/products/glat-single-2-stol.webp",
        "/images/products/glat-single-4-pogled.webp",
        "/images/products/glat-single-5-detalj.webp",
        "/images/products/glat-single-3-etiketa.webp",
      ]
    ),
    naStanju: true,
    kategorije: ["posteljina", "damast"],
  },
  // Redoslijed: "puni set" bundlovi namjerno pomjereni ovdje, odmah iza pojedinačne posteljine
  // (SEO odluka 29.08.2026) — /shop/ default "novo" prikaz je prirodni redoslijed niza, a setovi
  // su potencijalno najbolje narudžbe (veća vrijednost korpe), pa ne smiju biti zadnji u prikazu.
  // Homepage grid ionako već sortira po bedžu ("Ušteda 15%") pa se ovim premještanjem ništa ne
  // kvari tamo — samo se ispravlja redoslijed na /shop/ gdje se koristi sirovi redoslijed niza.
  {
    slug: "puni-set-posteljine-single",
    // Set proizvod (korisnik, 23.08.2026): 2× uska linija posteljina + 2× veliki peškir + 2× mali
    // peškir + stopa za noge. Čaršaf na gumu UKLONJEN iz seta (korisnik, 27.08.2026). Cijena = zbir
    // pojedinačnih cijena (125,66 KM) uz 15% popusta = 106,81 KM. `cijenaStara` nosi zbir (postojeći
    // mehanizam za precrtanu cijenu, KarticaProizvoda već to renderuje), `bedz` nosi traku "Ušteda 15%".
    // 26.11.2026: uska linija 34,90 → 39,90 pa set 115,66/98,31 → 125,66/106,81 (korisnik odobrio).
    // 05.12.2026: uska linija 39,90 → 43,90 pa set 125,66/106,81 → 133,66/113,61 (korisnik).
    naziv: "Puni set posteljine — Single krevet",
    cijena: 123.17,
    cijenaStara: 144.9,
    bedz: "Ušteda 15%",
    // Zaliha (korisnik, 10.10.2026): set nema vlastiti red u zalihi — kad se pošalje, ovo su
    // stvarne komponente koje se skidaju (src/lib/zaliha.ts).
    komponente: [
      { slug: "posteljina-od-damasta-uska-linija", kolicina: 2 },
      { slug: "peskir-140x70", kolicina: 2 },
      { slug: "peskir-85x45", kolicina: 2 },
      { slug: "stopa-za-noge", kolicina: 1 },
    ],
    materijal: "pamučni damast",
    dimenzije: [
      "Slifer 140×200 cm (2×)",
      "Peškir 65×130 cm (2×)",
      "Peškir 50×100 cm (2×)",
      "Stopa za noge 50×70 cm",
    ],
    boja: BOJA_PRIVREMENA,
    opisKratki:
      "Kompletan set za dva Single kreveta po cijeni nižoj 15% od pojedinačne kupovine: 2 posteljine od damasta (Slifer + jastučnica), 2 velika i 2 mala peškira i stopa za noge. Sve što treba za opremanje kreveta i kupatila u jednoj narudžbi.",
    metaOpis:
      "Set za dva Single kreveta 15% jeftiniji: 2 posteljine od damasta, 4 pamučna peškira i stopa za noge. Idealno za apartmane. Dostava po cijeloj BiH.",
    opisDugi:
      "Ovaj set je sastavljen za sve koji odjednom opremaju dva Single kreveta — bilo da je riječ o gostinjskoj sobi, apartmanu za iznajmljivanje ili jednostavno želji da se ne naručuje deset puta zaredom. Sadrži dvije posteljine od pamučnog damasta (svaka Slifer 140×200 cm + 1 jastučnica), dva velika peškira 65×130 cm, dva mala peškira 50×100 cm i jednu stopu za noge 50×70 cm.\n\nKupljeno pojedinačno, ovih osam komada koštalo bi 144,90 KM — u ovom setu je 123,17 KM, 15% jeftinije. Materijal je isti kao i kod pojedinačnih artikala: pamučni damast za posteljine, 100% pamuk za peškire i stopu, pa nema kompromisa u kvalitetu zarad cijene. Posebno je praktičan za vlasnike apartmana i kratkoročni najam — jedna narudžba pokriva kompletnu smjenu tekstila za dva kreveta i kupatilo, umjesto sastavljanja iz više zasebnih artikala.",
    specifikacije: [
      { kljuc: "Materijal", vrijednost: "100% pamučni damast + 100% pamuk (peškiri/stopa)" },
      {
        kljuc: "Set sadrži",
        vrijednost:
          "2× posteljina uska linija (Slifer 140×200 + jastučnica), 2× peškir 65×130, 2× peškir 50×100, stopa za noge 50×70",
      },
      { kljuc: "Ušteda", vrijednost: "15% u odnosu na pojedinačnu kupovinu (144,90 → 123,17 KM)" },
    ],
    slike: generisiSlike(
      "pamučni damast",
      ["posteljina", "damast", "set"],
      BOJA_PRIVREMENA,
      "140x200 cm",
      slikeSeta("/images/products/glavna-puni-set-posteljine-single.webp", "/images/products/single-peskiri-na-krevetu.webp", [
        "/images/products/single-1-hotel.webp",
        "/images/products/single-3-detalj.webp",
      ])
    ),
    naStanju: true,
    kategorije: ["posteljina", "damast", "set"],
  },
  {
    slug: "puni-set-posteljine-bracni",
    // Set proizvod (korisnik, 23.08.2026): bračna posteljina + guma + 2× veliki peškir + 2× mali
    // peškir + stopa za noge. Zbir pojedinačnih cijena 143,76 KM, 15% popusta = 122,20 KM.
    naziv: "Puni set posteljine — bračni krevet",
    cijena: 131.75,
    cijenaStara: 155,
    bedz: "Ušteda 15%",
    // Zaliha (korisnik, 10.10.2026): set nema vlastiti red u zalihi — kad se pošalje, ovo su
    // stvarne komponente koje se skidaju (src/lib/zaliha.ts). "posteljina-od-damasta-bracna" već
    // sadrži Slifer + 2 jastučnice, pa se ne razlaže dalje na te dvije stavke posebno.
    komponente: [
      { slug: "posteljina-od-damasta-bracna", kolicina: 1 },
      { slug: "carsaf-na-gumu-bracni-220x240", kolicina: 1 },
      { slug: "peskir-140x70", kolicina: 2 },
      { slug: "peskir-85x45", kolicina: 2 },
      { slug: "stopa-za-noge", kolicina: 1 },
    ],
    materijal: "pamučni damast",
    dimenzije: [
      "Slifer 200×200 cm",
      "Jastučnica 50×70 cm (2 kom)",
      "Čaršaf na gumu 220×240 cm",
      "Peškir 65×130 cm (2×)",
      "Peškir 50×100 cm (2×)",
      "Stopa za noge 50×70 cm",
    ],
    boja: BOJA_PRIVREMENA,
    opisKratki:
      "Kompletan set za bračni krevet po cijeni nižoj 15% od pojedinačne kupovine: bračna posteljina od damasta (Slifer + 2 jastučnice), čaršaf na gumu, 2 velika i 2 mala peškira i stopa za noge. Jedna narudžba za cijelu spavaću sobu i kupatilo.",
    metaOpis:
      "Set za bračni krevet 15% jeftiniji: posteljina od damasta, čaršaf na gumu, 4 pamučna peškira i stopa za noge. Idealno za apartmane. Dostava po BiH.",
    opisDugi:
      "Set je sastavljen za bračni krevet i kupatilo uz njega, bez potrebe da se svaki komad naručuje posebno. Sadrži bračnu posteljinu od pamučnog damasta (Slifer 200×200 cm + 2 jastučnice 50×70 cm), čaršaf na gumu 220×240 cm koji drži dušek prekriven cijelu noć, dva velika peškira 65×130 cm, dva mala peškira 50×100 cm i jednu stopu za noge 50×70 cm.\n\nPojedinačno, ovih sedam komada koštalo bi 155,00 KM — u setu je 131,75 KM, 15% jeftinije. Isti materijal kao i zasebni artikli: pamučni damast za posteljinu, 100% pamuk za ostatak seta. Ovakav set je posebno koristan vlasnicima apartmana i kratkoročnog najma koji opremaju bračnu spavaću sobu odjednom — pokriva krevet, čaršaf i kupatilski tekstil u jednoj narudžbi, spreman za useljenje ili prvog gosta.",
    specifikacije: [
      { kljuc: "Materijal", vrijednost: "100% pamučni damast + 100% pamuk (čaršaf/peškiri/stopa)" },
      {
        kljuc: "Set sadrži",
        vrijednost:
          "Posteljina bračna (Slifer 200×200 + 2 jastučnice), čaršaf na gumu 220×240, 2× peškir 65×130, 2× peškir 50×100, stopa za noge 50×70",
      },
      { kljuc: "Ušteda", vrijednost: "15% u odnosu na pojedinačnu kupovinu (155,00 → 131,75 KM)" },
    ],
    slike: generisiSlike(
      "pamučni damast",
      ["posteljina", "damast", "set", "bracna"],
      BOJA_PRIVREMENA,
      "200x200 cm",
      slikeSeta(
        "/images/products/glavna-puni-set-posteljine-bracni.webp", "/images/products/bracni-peskiri-na-krevetu.webp",
        ["/images/products/bracna-1-hotel.webp", "/images/products/bracna-3-detalj.webp"],
        ["/images/products/carsaf-na-gumu.webp"]
      )
    ),
    naStanju: true,
    kategorije: ["posteljina", "damast", "set", "bracna"],
  },
  {
    slug: "puni-set-posteljine-glat-single",
    // Set proizvod (korisnik, 01.12.2026): isti princip kao "puni-set-posteljine-single", ali s
    // glat damastom — 2× glat Single set (Slifer + čaršaf + jastučnica) + 2× veliki + 2× mali
    // peškir + stopa za noge. Zbir pojedinačnih 165,66 KM, 15% popusta = 140,81 KM (05.12.2026 nakon glat single 55,90 → 59,90).
    // Nabavna 111,50 KM → zarada 29,31 KM (26%).
    naziv: "Puni set posteljine glat — Single krevet",
    cijena: 150.37,
    cijenaStara: 176.9,
    bedz: "Ušteda 15%",
    komponente: [
      { slug: "posteljina-od-damasta-glat-single", kolicina: 2 },
      { slug: "peskir-140x70", kolicina: 2 },
      { slug: "peskir-85x45", kolicina: 2 },
      { slug: "stopa-za-noge", kolicina: 1 },
    ],
    materijal: "pamučni damast",
    dimenzije: [
      "Slifer 140×200 cm (2×)",
      "Čaršaf 150×240 cm (2×)",
      "Jastučnica 50×70 cm (2×)",
      "Peškir 65×130 cm (2×)",
      "Peškir 50×100 cm (2×)",
      "Stopa za noge 50×70 cm",
    ],
    boja: "Bijela",
    opisKratki:
      "Kompletan hotelski set za dva Single kreveta 90×200 po cijeni nižoj 15% od pojedinačne kupovine: 2 seta posteljine od glatkog bijelog damasta (Slifer + čaršaf + jastučnica), 2 velika i 2 mala peškira i stopa za noge. Krevete i kupatilo opremate jednom narudžbom.",
    metaOpis:
      "Hotelski set za dva Single kreveta 15% jeftiniji: 2 seta glat damasta TC250, 4 pamučna peškira i stopa za noge. Dostava po cijeloj BiH.",
    opisDugi:
      "Ovaj set je za sobe s dva odvojena Single kreveta koje treba opremiti odjednom i u hotelskom izgledu: apartmane za izdavanje, gostinjske sobe ili hostelske i hotelske sobe. Sadrži dva kompletna seta posteljine od glatkog bijelog damasta (svaki Slifer 140×200 cm s preklopom, čaršaf 150×240 cm i jastučnica 50×70 cm), dva velika peškira 65×130 cm, dva mala peškira 50×100 cm i jednu stopu za noge 50×70 cm.\n\nKupljeno pojedinačno, sve ovo koštalo bi 176,90 KM. U setu je 150,37 KM, 15% jeftinije. Posteljina je ista hotelska izvedba kao i zasebni glat Single set: gustoća tkanja TC250, 180 g/m², bez pruga i uzorka, s mekim sjajem i bijelom bojom koja ostaje svježa i poslije čestog pranja. Peškiri i stopa su od 100% pamuka.\n\nZa vlasnike apartmana ovo je jedna kompletna smjena tekstila za dva kreveta i kupatilo, spremna za prvog gosta, bez sastavljanja narudžbe iz više artikala.",
    specifikacije: [
      { kljuc: "Materijal", vrijednost: "Damast glat TC250, 180 g/m² + 100% pamuk (peškiri/stopa)" },
      {
        kljuc: "Set sadrži",
        vrijednost:
          "2× glat Single set (Slifer 140×200 + čaršaf 150×240 + jastučnica 50×70), 2× peškir 65×130, 2× peškir 50×100, stopa za noge 50×70",
      },
      { kljuc: "Za krevet", vrijednost: "2× 90×200 cm" },
      { kljuc: "Ušteda", vrijednost: "15% u odnosu na pojedinačnu kupovinu (176,90 → 150,37 KM)" },
    ],
    slike: generisiSlike(
      "pamučni damast",
      ["posteljina", "damast", "set"],
      "Bijela",
      "90x200 cm",
      // 15.12.2026 (korisnik): glavna slika — dva Single kreveta s peškirima.
      slikeSeta("/images/products/glavna-puni-set-posteljine-glat-single.webp", "/images/products/puni-set-glat-single-peskiri.webp", [
        "/images/products/glat-single-1-hotel.webp",
        "/images/products/glat-single-5-detalj.webp",
      ])
    ),
    naStanju: true,
    kategorije: ["posteljina", "damast", "set"],
  },
  {
    slug: "puni-set-posteljine-glat-bracni",
    // Set proizvod (korisnik, 01.12.2026): isti princip kao "puni-set-posteljine-bracni", ali s
    // glat damastom — glat bračni set (Slifer + čaršaf + 2 jastučnice; čaršaf je već u setu, pa
    // bez čaršafa na gumu) + 2× veliki + 2× mali peškir + stopa za noge. Zbir pojedinačnih
    // 138,76 KM, 15% popusta = 117,95 KM (05.12.2026 nakon glat bračni 84,90 → 92,90). Nabavna 90,80 KM → zarada 27,15 KM (30%).
    naziv: "Puni set posteljine glat — bračni krevet",
    cijena: 127.5,
    cijenaStara: 150,
    bedz: "Ušteda 15%",
    komponente: [
      { slug: "posteljina-od-damasta-glat-bracna", kolicina: 1 },
      { slug: "peskir-140x70", kolicina: 2 },
      { slug: "peskir-85x45", kolicina: 2 },
      { slug: "stopa-za-noge", kolicina: 1 },
    ],
    materijal: "pamučni damast",
    dimenzije: [
      "Slifer 200×200 cm",
      "Čaršaf 220×240 cm",
      "Jastučnica 50×70 cm (2 kom)",
      "Peškir 65×130 cm (2×)",
      "Peškir 50×100 cm (2×)",
      "Stopa za noge 50×70 cm",
    ],
    boja: "Bijela",
    opisKratki:
      "Kompletan hotelski set za bračni krevet 160×200 po cijeni nižoj 15% od pojedinačne kupovine: posteljina od glatkog bijelog damasta (Slifer + čaršaf + 2 jastučnice), 2 velika i 2 mala peškira i stopa za noge. Spavaća soba i kupatilo u jednoj narudžbi.",
    metaOpis:
      "Hotelski set za bračni krevet 15% jeftiniji: glat damast TC250 (Slifer, čaršaf, 2 jastučnice), 4 peškira i stopa za noge. Dostava po BiH.",
    opisDugi:
      "Set je složen za bračnu spavaću sobu i kupatilo uz nju, u izvedbi koju hoteli biraju za svoje sobe. Sadrži bračnu posteljinu od glatkog bijelog damasta (Slifer 200×200 cm s preklopom, čaršaf 220×240 cm i dvije jastučnice 50×70 cm), dva velika peškira 65×130 cm, dva mala peškira 50×100 cm i jednu stopu za noge 50×70 cm.\n\nPojedinačno, sve ovo koštalo bi 150,00 KM. U setu je 127,50 KM, 15% jeftinije. Posteljina je ista kao zasebni glat bračni set: gustoća TC250, 180 g/m², glatka tkanina s mekim sjajem koja podnosi učestalo pranje i zadržava oblik i bjelinu. Peškiri i stopa su od 100% pamuka.\n\nOvakav set je posebno koristan vlasnicima apartmana koji žele hotelski izgled kreveta: jedna narudžba pokriva krevet, čaršaf i kupatilski tekstil, spremno za useljenje ili prvog gosta.",
    specifikacije: [
      { kljuc: "Materijal", vrijednost: "Damast glat TC250, 180 g/m² + 100% pamuk (peškiri/stopa)" },
      {
        kljuc: "Set sadrži",
        vrijednost:
          "Glat bračni set (Slifer 200×200 + čaršaf 220×240 + 2 jastučnice 50×70), 2× peškir 65×130, 2× peškir 50×100, stopa za noge 50×70",
      },
      { kljuc: "Za krevet", vrijednost: "160×200 cm" },
      { kljuc: "Ušteda", vrijednost: "15% u odnosu na pojedinačnu kupovinu (150,00 → 127,50 KM)" },
    ],
    slike: generisiSlike(
      "pamučni damast",
      ["posteljina", "damast", "set", "bracna"],
      "Bijela",
      "160x200 cm",
      // 15.12.2026 (korisnik): glavna slika — bračni krevet s peškirima.
      slikeSeta("/images/products/glavna-puni-set-posteljine-glat-bracni.webp", "/images/products/puni-set-glat-bracni-peskiri.webp", [
        "/images/products/glat-bracna-1-hotel.webp",
        "/images/products/glat-bracna-5-odozgo.webp",
      ])
    ),
    naStanju: true,
    kategorije: ["posteljina", "damast", "set", "bracna"],
  },
  {
    slug: "peskir-140x70",
    // 16.12.2026 (korisnik): nova roba Odiseja "Ručnik CAM 500 g/m²" 65×130 (bio 65×130, Word).
    // Nabavna 9,70 + PDV = 11,35 KM. Odiseja 15,90 (nema na stanju) → ista marža kao 50×100
    // (28,7%) = 15,90 KM. Slug ostaje peskir-140x70 (zaliha/nabavna/narudžbe vezane za slug).
    naziv: "Peškir 65×130 cm",
    cijena: 15.9,
    materijal: "pamuk",
    dimenzije: ["65x130 cm"],
    boja: BOJA_PRIVREMENA,
    opisKratki:
      "Veći peškir od 100% pamuka, dimenzija 65×130 cm — dovoljno platna da se omota oko tijela poslije tuširanja ili kupanja. Gusto tkanje dobro upija vlagu i brzo se suši, a nakon nekoliko pranja postaje još mekši na dodir.",
    metaOpis:
      "Veliki peškir 65×130 cm od 100% pamuka: gusto tkanje, dobro upija i brzo se suši, mekši je sa svakim pranjem. Dostava po BiH, plaćanje pouzećem.",
    opisDugi:
      "Peškir 65×130 cm je veći format iz naše pamučne linije, napravljen za upotrebu poslije tuširanja ili kupanja — dovoljno velik da se njime omota tijelo, ne samo obriše. Tkan je od 100% pamuka gušće strukture, što znači bolju upijenost vlage u odnosu na tanje, jeftinije peškire koji vlagu samo razmazuju po površini.\n\nPamučno vlakno u ovoj gramaturi drži oblik i poslije čestog pranja, pa se peškir ne razvlači niti gubi debljinu kroz vrijeme kao sintetičke ili mješovite tkanine. Jedan peškir ove veličine obično je dovoljan po osobi za tuširanje, dok manji format bolje pokriva pranje lica i ruku tokom dana. Preporučujemo sušenje na zraku radi dužeg vijeka trajanja tkanine, iako podnosi i mašinsko sušenje na nižoj temperaturi.",
    specifikacije: [
      { kljuc: "Materijal", vrijednost: "100% pamuk" },
      { kljuc: "Dimenzije", vrijednost: "65×130 cm" },
      { kljuc: "Gramatura", vrijednost: "500 g/m²" },
    ],
    slike: generisiSlike("pamuk", ["peskiri"], BOJA_PRIVREMENA, "65x130 cm", [
      "/images/products/glavna-peskir-140x70.webp",
      "/images/products/peskiri-veliki.webp",
      "/images/products/peskiri-closeup-krevet.webp",
      "/images/products/peskir-detalj.webp",
    ]),
    naStanju: true,
    kategorije: ["peskiri"],
  },
  {
    slug: "peskir-85x45",
    // 16.12.2026 (korisnik): nova roba Odiseja "Ručnik CAM 500 g/m²" 50×100 (bio 50×100, Word).
    // Nabavna 5,30 + PDV = 6,20 KM; prodajna Odiseja 8,90 − 0,20 = 8,70 KM (marža 28,7%).
    // Slug ostaje peskir-85x45.
    naziv: "Peškir 50×100 cm",
    cijena: 8.7,
    materijal: "pamuk",
    dimenzije: ["50x100 cm"],
    boja: BOJA_PRIVREMENA,
    opisKratki:
      "Manji peškir od 100% pamuka, 50×100 cm, idealan za pranje lica i ruku ili uz umivaonik. Kompaktna veličina znači brže sušenje i lakše svakodnevno pranje. Ista gusta pamučna tkanina kao i veći peškir iz naše ponude, samo u praktičnijem formatu za čestu upotrebu.",
    metaOpis:
      "Mali peškir 50×100 cm od 100% pamuka za lice i ruke. Gusto tkanje, dobra upijenost i brzo sušenje. Dostava po cijeloj BiH, plaćanje pouzećem.",
    opisDugi:
      "Peškir 50×100 cm je manji, praktičniji format namijenjen svakodnevnoj upotrebi uz umivaonik — za pranje lica, ruku ili kao dodatak većem peškiru za tijelo. Zbog manje površine suši se brže od velikih peškira, što je važno u kupatilima gdje visi na jednoj vješalici uz još nekoliko komada.\n\nIzrađen je od istog 100% pamuka gušće strukture kao i ostatak naše peškir linije, pa i pored manjih dimenzija zadržava dobru upijenost i mekoću na dodir. Kompaktna veličina ga čini pogodnim i za putovanja ili za držanje u kuhinji, ne samo u kupatilu. Kao i kod ostalih pamučnih artikala u ponudi, boja i tekstura se najbolje čuvaju pranjem na umjerenoj temperaturi, a povremeno pranje na višoj temperaturi koristi za temeljitije čišćenje.",
    specifikacije: [
      { kljuc: "Materijal", vrijednost: "100% pamuk" },
      { kljuc: "Dimenzije", vrijednost: "50×100 cm" },
      { kljuc: "Gramatura", vrijednost: "500 g/m²" },
    ],
    slike: generisiSlike("pamuk", ["peskiri"], BOJA_PRIVREMENA, "50x100 cm", [
      "/images/products/glavna-peskir-85x45.webp",
      "/images/products/peskiri-mali-85x45.webp",
      "/images/products/peskiri-mali-wc.webp",
    ]),
    naStanju: true,
    kategorije: ["peskiri"],
  },
  {
    slug: "stopa-za-noge",
    // NAPOMENA: dimenzija (50×70 cm) je i dalje procjena (korisnik nije potvrdio) — cijena je
    // potvrđena (korisnik, 23.08.2026: nabavna 6 KM, prodajna 7,90 KM).
    naziv: "Stopa za noge 50×70 cm",
    cijena: 7.9,
    materijal: "pamuk",
    dimenzije: ["50x70 cm"],
    boja: BOJA_PRIVREMENA,
    opisKratki:
      "Mekana pamučna stopa za noge, 50×70 cm, za ispred kade, tuš kabine ili umivaonika. Gusto tkanje upija vodu s tabana i brzo se suši, a debljina daje ugodan, mekan oslonac na hladnom podu kupatila.",
    metaOpis:
      "Pamučna stopa za noge 50×70 cm za ispred kade ili tuša. Upija vodu, brzo se suši i mekana je pod nogama. Dostava po cijeloj BiH, plaćanje pouzećem.",
    opisDugi:
      "Stopa za noge je praktičan dodatak kupatilu koji rješava mokar i hladan pod odmah poslije tuširanja ili kupanja — postavlja se ispred kade, tuš kabine ili umivaonika. Izrađena je od 100% pamuka, iste porodice materijala kao i peškiri u našoj ponudi, pa upija vlagu umjesto da je razmazuje po podu.\n\nGusto tkanje daje stopi dovoljno debljine da bude ugodna za bosu nogu, a istovremeno se brzo suši između upotreba, što je važno u manjim kupatilima bez dobre ventilacije. Dimenzija 50×70 cm pokriva prostor ispred većine kada i tuš kabina bez da zauzima previše poda. Pere se na isti način kao i ostali pamučni tekstil u ponudi — redovno pranje na umjerenoj temperaturi čuva mekoću i upijenost duže vrijeme.",
    specifikacije: [
      { kljuc: "Materijal", vrijednost: "100% pamuk" },
      { kljuc: "Dimenzije", vrijednost: "50×70 cm" },
    ],
    slike: generisiSlike("pamuk", ["peskiri", "stopa-za-noge"], BOJA_PRIVREMENA, "50x70 cm", [
      "/images/products/glavna-stopa-za-noge.webp",
      "/images/products/stopa-za-noge-1.webp",
    ]),
    naStanju: true,
    kategorije: ["peskiri", "stopa-za-noge"],
  },
  {
    slug: "carsaf-150x240",
    // Zamijenio "carsaf-160x240" (korisnik, 17.11.2026): u ponudi ostaju samo dimenzije čaršafa
    // iz ponude dobavljača 05/13/10/2026 (150×240 i 220×240). Cijena = ista kao čaršaf iz glat
    // single seta (plahta 14,40 → 16,90 KM). Stari URL se 308 preusmjerava ovdje (middleware.ts).
    // Isti artikal kao čaršaf u glat single setu (korisnik potvrdio 18.11.2026): damast glat,
    // hotelska izvedba, TC250, 180 g/m² (ponuda 05/13/10/2026, stavka 6).
    naziv: "Čaršaf 150×240 cm",
    cijena: 16.9,
    materijal: "pamučni damast",
    dimenzije: ["150x240 cm"],
    boja: "Bijela",
    opisKratki:
      "Bijeli čaršaf od glatkog damasta u hotelskoj izvedbi, 150×240 cm, za Single krevet 90×200. Ravni kroj bez gume, gustoća tkanja TC250 i 180 g/m² — isti čaršaf koji dolazi u našem Single setu posteljine od damasta glat.",
    metaOpis:
      "Bijeli čaršaf 150×240 cm za Single krevet 90×200, od glatkog damasta TC250 u hotelskoj izvedbi. Izdržljiv na česta pranja. Dostava po cijeloj BiH.",
    opisDugi:
      "Čaršaf 150×240 cm je ravni čaršaf od glatkog bijelog damasta, napravljen za Single krevete dimenzija 90×200 cm. Dovoljno je širok i dug da se uvuče ispod dušeka sa svih strana, pa krevet ostaje zategnut i uredan cijelu noć. Tkanina je bez pruga i uzorka, s mekim, jedva primjetnim sjajem — izgled koji hoteli biraju za svoje sobe.\n\nRiječ je o istom čaršafu koji dolazi u našem Single setu posteljine od damasta glat, pa se lako dokupljuje kao rezerva ili za drugi krevet u istoj sobi. Gustoća tkanja TC250 i težina 180 g/m² su standard za smještaj u kojem se posteljina mijenja nakon svakog gosta: tkanina podnosi učestalo pranje, ne gubi oblik i bijela boja ostaje svježa. Zato je praktičan izbor i za vlasnike apartmana i za dom u kojem se posteljina često mijenja.",
    specifikacije: [
      { kljuc: "Materijal", vrijednost: "Damast glat (bez uzorka), hotelska izvedba" },
      { kljuc: "Gustoća / težina", vrijednost: "TC250, 180 g/m²" },
      { kljuc: "Dimenzije", vrijednost: "150×240 cm" },
      { kljuc: "Za krevet", vrijednost: "90×200 cm" },
    ],
    slike: generisiSlike("pamučni damast", ["carsafi"], "Bijela", "150x240 cm", [
      "/images/products/glavna-carsaf-150x240.webp",
      "/images/products/carsaf-1.webp",
      "/images/products/carsaf-obicni.webp",
      "/images/products/carsaf-obicni-pakovanje.webp",
      "/images/products/plahta-detalj.webp",
    ]),
    naStanju: true,
    kategorije: ["carsafi"],
  },
  {
    slug: "carsaf-220x240",
    // Isti artikal kao čaršaf u glat bračnom setu (korisnik potvrdio 18.11.2026): damast glat,
    // hotelska izvedba, TC250, 180 g/m² (ponuda 05/13/10/2026, stavka 7, plahta 20,90 → 24,90 KM).
    naziv: "Čaršaf 220×240 cm",
    cijena: 24.9,
    materijal: "pamučni damast",
    dimenzije: ["220x240 cm"],
    boja: "Bijela",
    opisKratki:
      "Bijeli čaršaf od glatkog damasta u hotelskoj izvedbi, 220×240 cm, za bračni krevet 160×200. Ravni kroj bez gume, gustoća tkanja TC250 i 180 g/m² — isti čaršaf koji dolazi u našem bračnom setu posteljine od damasta glat.",
    metaOpis:
      "Bijeli čaršaf 220×240 cm za bračni krevet 160×200, od glatkog damasta TC250 u hotelskoj izvedbi. Izdržljiv na česta pranja. Dostava po cijeloj BiH.",
    opisDugi:
      "Čaršaf 220×240 cm je ravni čaršaf od glatkog bijelog damasta za bračne krevete 160×200 cm. Ostavlja dovoljno platna da se uvuče ispod dušeka sa svih strana, pa se ne izvlači ni nakon nemirnije noći. Tkanina je bez pruga i uzorka, s mekim, jedva primjetnim sjajem, pa krevet izgleda čisto i uredno, kao u hotelskoj sobi.\n\nOvo je isti čaršaf koji dolazi u našem bračnom setu posteljine od damasta glat, pa se lako dokupljuje kao rezerva ili zamjena. Gustoća tkanja TC250 i težina 180 g/m² daju tkaninu dovoljno čvrstu za učestalo pranje, kakvo zahtijevaju apartmani i smještaj za izdavanje, a opet prijatnu na dodir. Ako vam je važnije da se čaršaf uopšte ne pomjera, u ponudi je i čaršaf na gumu za bračni krevet.",
    specifikacije: [
      { kljuc: "Materijal", vrijednost: "Damast glat (bez uzorka), hotelska izvedba" },
      { kljuc: "Gustoća / težina", vrijednost: "TC250, 180 g/m²" },
      { kljuc: "Dimenzije", vrijednost: "220×240 cm" },
      { kljuc: "Za krevet", vrijednost: "160×200 cm" },
    ],
    slike: generisiSlike("pamučni damast", ["carsafi"], "Bijela", "220x240 cm", [
      "/images/products/glavna-carsaf-220x240.webp",
      "/images/products/carsaf-1.webp",
      "/images/products/carsaf-obicni.webp",
      "/images/products/carsaf-obicni-pakovanje.webp",
      "/images/products/plahta-detalj.webp",
    ]),
    naStanju: true,
    kategorije: ["carsafi"],
  },
  {
    slug: "carsaf-na-gumu-bracni-220x240",
    naziv: "Čaršaf na gumu — bračni 220×240 cm",
    cijena: 18,
    materijal: "pamuk",
    dimenzije: ["220x240 cm"],
    boja: "Bijela",
    opisKratki:
      "Čaršaf na gumu za bračni krevet, 220×240 cm, od 100% pamuka. Elastični rub oko cijelog oboda drži čaršaf zategnutim preko dušeka cijelu noć, bez pomjeranja i nabora. Praktičniji za svakodnevno namještanje kreveta od ravnog čaršafa.",
    metaOpis:
      "Čaršaf na gumu za bračni krevet, 220×240 cm, od 100% pamuka. Elastični rub ga drži zategnutim cijelu noć, bez nabora. Dostava po cijeloj BiH.",
    opisDugi:
      "Čaršaf na gumu za bračni krevet rješava ono što je kod ravnih čaršafa najveća gnjavaža — pomjeranje tokom noći. Elastični rub našiven je oko cijelog oboda čaršafa, oblikovan da obuhvati uglove dušeka i drži platno zategnutim koliko god se okretali u snu.\n\nDimenzija 220×240 cm namijenjena je bračnim dušecima do oko 200 cm širine, a elastika daje dodatnih nekoliko centimetara prostora za deblje dušeke koje ravni čaršaf teže pokrije. Materijal je 100% pamuk, isti kao kod ostalih čaršafa u ponudi, pa nema razlike u udobnosti ili prozračnosti u odnosu na ravnu verziju — razlika je isključivo u kroju i praktičnosti namještanja. Zahvaljujući oblikovanim uglovima, stavljanje i skidanje čaršafa traje kraće nego kod ravnog čaršafa, što ovu varijantu čini praktičnim izborom za domaćinstva koja često mijenjaju posteljinu ili imaju djecu.",
    specifikacije: [
      { kljuc: "Materijal", vrijednost: "100% pamuk" },
      { kljuc: "Dimenzije", vrijednost: "220×240 cm" },
      { kljuc: "Tip", vrijednost: "Čaršaf na gumu (bračni)" },
    ],
    slike: generisiSlike("pamuk", ["carsafi"], "Bijela", "220x240 cm", [
      "/images/products/glavna-carsaf-na-gumu-bracni-220x240.webp",
      "/images/products/carsaf-na-gumu-pakovanje.webp",
      "/images/products/carsaf-na-gumu.webp",
      "/images/products/carsaf-na-gumu-detalj.webp",
    ]),
    naStanju: true,
    kategorije: ["carsafi"],
  },
  {
    slug: "jastuk-medico",
    // Novi proizvod (korisnik, 14.12.2026): nabavna 50×70 6,55 + PDV 17% = 7,66 KM, 60×80 8,65
    // + PDV = 10,12 KM; prodajna 10,80 / 13,80 KM. Prva kategorija "jastuci-i-jorgani" (stižu još
    // jedan jastuk i 2 jorgana — tada vlastita stranica /shop/jastuci-i-jorgani/, §12: 4+ artikla).
    naziv: "Jastuk Medico",
    cijena: 10.8,
    opcijeSuVelicine: true,
    opcije: [
      { naziv: "50×70 cm", cijena: 10.8 },
      { naziv: "60×80 cm", cijena: 13.8 },
    ],
    materijal: "mikrofiber",
    dimenzije: ["50x70 cm", "60x80 cm"],
    boja: "Bijela",
    opisKratki:
      "Prošiveni jastuk od mekanog mikrofibera, punjen silikoniziranim poliesterskim kuglicama koje zadržavaju oblik i daju ravnomjernu potporu glavi i vratu cijelu noć. Dvije veličine: 50×70 cm i 60×80 cm.",
    metaOpis:
      "Jastuk Medico od mikrofibera s punjenjem od silikoniziranih kuglica koje drže oblik. Veličine 50×70 i 60×80 cm. Dostava po cijeloj BiH.",
    opisDugi:
      "Jastuk Medico napravljen je za one kojima je važno da se ujutro probude odmornog vrata. Punjenje čine silikonizirane poliesterske kuglice: sitne, lagane loptice vlakana koje se pod težinom glave ravnomjerno rasporede, a zatim se vrate u prvobitni oblik. Jastuk tako ostaje pun i jednako udoban iz noći u noć, i kad svake večeri spavate na istoj strani.\n\nNavlaka je od mekanog mikrofibera, prošivena u rombove. Prošivanje drži punjenje ravnomjerno raspoređenim po cijelom jastuku, a rub završen paspulom daje mu uredan, pravilan oblik na krevetu. Mikrofiber je lagan i prijatan na dodir, pa jastuk dobro podnosi svakodnevnu upotrebu.\n\nNa raspolaganju su dvije veličine. 50×70 cm je standardna mjera i odgovara jastučnicama iz naših setova posteljine od damasta. 60×80 cm je veći format, za one koji vole više prostora pod glavom ili čitaju naslonjeni na uzglavlje.\n\nBijela boja i jednostavan izgled uklapaju se uz svaku posteljinu. Vlasnicima apartmana Medico je praktičan izbor kad opremaju više kreveta istim jastucima: na stranici odaberete količinu za svaku veličinu i sve dodate u korpu odjednom.",
    specifikacije: [
      { kljuc: "Navlaka", vrijednost: "Mikrofiber, prošivena (romb), rub s paspulom" },
      { kljuc: "Punjenje", vrijednost: "Silikonizirane poliesterske kuglice" },
    ],
    slike: generisiSlike("mikrofiber", ["jastuci-i-jorgani", "jastuci"], "Bijela", "50x70 cm", [
      "/images/products/glavna-jastuk-medico.webp",
      "/images/products/jastuk-medico-1-krevet.webp",
      "/images/products/jastuk-medico-2-klupa.webp",
      "/images/products/jastuk-medico-3-ruka.webp",
    ]),
    naStanju: true,
    kategorije: ["jastuci-i-jorgani", "jastuci"],
  },
  {
    slug: "jastuk-exclusive",
    // Novi proizvod (korisnik, 14.12.2026): nabavna 50×70 8,40 + PDV 17% = 9,83 KM, 60×80 10,80
    // + PDV = 12,64 KM; prodajna 13,80 / 16,80 KM. Isto punjenje kao Medico, valovito prošivanje.
    naziv: "Jastuk Exclusive",
    cijena: 13.8,
    opcijeSuVelicine: true,
    opcije: [
      { naziv: "50×70 cm", cijena: 13.8 },
      { naziv: "60×80 cm", cijena: 16.8 },
    ],
    materijal: "mikrofiber",
    dimenzije: ["50x70 cm", "60x80 cm"],
    boja: "Bijela",
    opisKratki:
      "Jastuk od mekanog mikrofibera s valovitim prošivanjem i paspulom po rubu. Punjenje od silikoniziranih poliesterskih kuglica vraća se u puni oblik poslije svake noći. Dvije veličine: 50×70 cm i 60×80 cm.",
    metaOpis:
      "Jastuk Exclusive od mikrofibera s valovitim prošivanjem i punjenjem od silikoniziranih kuglica. Veličine 50×70 i 60×80 cm. Dostava po BiH.",
    opisDugi:
      "Jastuk Exclusive prepoznaje se po mekim, valovitim linijama prošivanja koje se protežu cijelom dužinom jastuka. Uz paspul koji prati rub, daju mu uredan i elegantan izgled, pa lijepo stoji na krevetu i kad je u jastučnici i kad je bez nje.\n\nPunjenje čine silikonizirane poliesterske kuglice, lagane loptice vlakana koje se slobodno pomjeraju i prilagođavaju položaju glave. Kad ustanete, jastuk se brzo vrati u pun, ravnomjeran oblik, a prošivanje drži kuglice raspoređene po cijeloj površini. Navlaka od mikrofibera je glatka i mekana na dodir.\n\nVeličina 50×70 cm odgovara jastučnicama iz naših setova posteljine od damasta, pa se jastuk i posteljina mogu naručiti zajedno, u istoj narudžbi. Veličina 60×80 cm je za one koji spavaju na širem jastuku ili ga koriste kao oslonac za leđa dok čitaju u krevetu.\n\nZa apartmane i sobe za izdavanje, Exclusive daje krevetu dotjeran izgled koji gosti primijete od prvog ulaska u sobu. Na stranici proizvoda za svaku veličinu upišete potreban broj komada i sve dodate u korpu jednim klikom.",
    specifikacije: [
      { kljuc: "Navlaka", vrijednost: "Mikrofiber, valovito prošivanje, rub s paspulom" },
      { kljuc: "Punjenje", vrijednost: "Silikonizirane poliesterske kuglice" },
    ],
    slike: generisiSlike("mikrofiber", ["jastuci-i-jorgani", "jastuci"], "Bijela", "50x70 cm", [
      "/images/products/glavna-jastuk-exclusive.webp",
      "/images/products/jastuk-exclusive-1-krevet.webp",
      "/images/products/jastuk-exclusive-2-klupa.webp",
      "/images/products/jastuk-exclusive-3-jastucnica.webp",
      "/images/products/jastuk-exclusive-4-ruka.webp",
    ]),
    naStanju: true,
    kategorije: ["jastuci-i-jorgani", "jastuci"],
  },
  {
    slug: "jorgan-light-100g",
    // Novi proizvod (korisnik, 15.12.2026): dobavljač "Štep prekrivač Light 100g". Nabavna (cijena
    // dobavljača + PDV 17%): 140×200 16,33 → 19,11 KM; 200×200 22,80 → 26,68 KM. 200×240 nema
    // nabavne pa nije u ponudi. Prodajna potvrđena 15.12.2026 (nabavna + ~30%, ,90; Odiseja maloprodaja
    // 200×200 35,90). 15.12.: 200×200 34,90 → 35,70 (Odiseja − 0,20; korisnik), 140×200 ostaje 24,90 (Odiseja ga nema).
    naziv: "Jorgan Light 100 g",
    cijena: 24.9,
    opcijeSuVelicine: true,
    opcije: [
      { naziv: "140×200 cm", cijena: 24.9 },
      { naziv: "200×200 cm", cijena: 35.7 },
    ],
    materijal: "mikrofiber",
    dimenzije: ["140x200 cm", "200x200 cm"],
    boja: "Bijela",
    opisKratki:
      "Lagani prošiveni jorgan od mikrofibera s 100 g punjenja od silikoniziranih poliesterskih vlakana — za ljeto i toplije sobe. Dvije veličine: 140×200 cm za Single i 200×200 cm za bračni krevet, iste mjere kao naši Sliferi.",
    metaOpis:
      "Lagani ljetni jorgan Light 100 g od mikrofibera, valovito prošiven. Veličine 140×200 i 200×200 cm, za naše Slifere. Dostava po cijeloj BiH.",
    opisDugi:
      "Jorgan Light je najtanji jorgan u našoj ponudi, napravljen za noći kad je debeli jorgan previše: ljeto, stanovi s dobrim grijanjem i sobe okrenute jugu. Sa 100 g punjenja od silikoniziranih poliesterskih vlakana grije taman toliko da se pod njim ne preznojava, a lagan je i lako se presavije i spremi.\n\nNavlaka je od mekanog mikrofibera, prošivena u široke valove. Prošivanje drži punjenje ravnomjerno raspoređenim, pa jorgan ostaje ravan i nakon pranja, a rub je završen paspulom.\n\nVeličine su usklađene s našom posteljinom. Jorgan 140×200 cm ide u Slifer 140×200 cm iz Single setova, a jorgan 200×200 cm u Slifer 200×200 cm iz bračnih setova, pa jorgan i navlaka mogu stići u istoj narudžbi.\n\nZa apartmane i sobe za izdavanje Light je praktičan izbor za ljetnu sezonu: brzo se pere, brzo suši i zauzima malo mjesta u ormaru. Za hladnije mjesece ili hladnije sobe pogledajte deblji Jorgan Standard 200 g.",
    specifikacije: [
      { kljuc: "Navlaka", vrijednost: "Mikrofiber, valovito prošivanje, rub s paspulom" },
      { kljuc: "Punjenje", vrijednost: "Silikonizirana poliesterska vlakna, 100 g" },
      { kljuc: "Toplina", vrijednost: "Ljetni (lagani)" },
      { kljuc: "Pranje", vrijednost: "Mašinski do 40 °C, nježni program, bez omekšivača" },
    ],
    slike: generisiSlike("mikrofiber", ["jastuci-i-jorgani", "jorgani"], "Bijela", "200x200 cm", [
      "/images/products/glavna-jorgan-light-100g.webp",
      "/images/products/jorgan-light-1-bracni.webp",
      "/images/products/jorgan-light-2-single.webp",
      "/images/products/jorgan-light-3-slozen.webp",
      "/images/products/jorgan-light-4-ruka.webp",
    ]),
    naStanju: true,
    kategorije: ["jastuci-i-jorgani", "jorgani"],
  },
  {
    slug: "jorgan-standard-200g",
    // Novi proizvod (korisnik, 15.12.2026): dobavljač "Štep jorgan Standard 200g". Nabavna (cijena
    // dobavljača + PDV 17%): 140×200 18,31 → 21,42 KM; 200×200 26,81 → 31,37 KM. 200×240 nema
    // nabavne pa nije u ponudi. Prodajna potvrđena 15.12.2026 (nabavna + ~30%, ,90; Odiseja maloprodaja
    // 28,90 / 41,90). 15.12.: 27,90/39,90 → 28,70/41,70 (Odiseja − 0,20; korisnik).
    naziv: "Jorgan Standard 200 g",
    cijena: 28.7,
    opcijeSuVelicine: true,
    opcije: [
      { naziv: "140×200 cm", cijena: 28.7 },
      { naziv: "200×200 cm", cijena: 41.7 },
    ],
    materijal: "mikrofiber",
    dimenzije: ["140x200 cm", "200x200 cm"],
    boja: "Bijela",
    opisKratki:
      "Puniji prošiveni jorgan od mikrofibera s 200 g punjenja od silikoniziranih poliesterskih vlakana — topao za jesen i zimu, a dovoljno prozračan za cijelu godinu. Veličine 140×200 i 200×200 cm, iste mjere kao naši Sliferi.",
    metaOpis:
      "Cjelogodišnji jorgan Standard 200 g od mikrofibera, mekan i pun. Veličine 140×200 i 200×200 cm, za naše Slifere. Dostava po cijeloj BiH.",
    opisDugi:
      "Jorgan Standard je jorgan za cijelu godinu. Sa 200 g punjenja od silikoniziranih poliesterskih vlakana dvostruko je puniji od ljetnog modela Light: grije kroz jesen i zimu, a vlakna propuštaju zrak pa se ni u proljeće pod njim nije vruće.\n\nNavlaka je od mekanog mikrofibera, prošivena u velike, meke valove. Između šavova punjenje se lijepo napuše, pa jorgan izgleda bogato i pun na krevetu, a prošivanje sprječava da se vlakna skupe u jedan kraj. Rub je završen paspulom.\n\nVeličine prate našu posteljinu: jorgan 140×200 cm ulazi u Slifer 140×200 cm iz Single setova, a 200×200 cm u Slifer 200×200 cm iz bračnih setova. Jorgan i Slifer zato možete naručiti zajedno i biti sigurni da odgovaraju jedan drugom.\n\nZa apartmane je Standard najsigurniji izbor kad ne znate kakve goste očekujete i u kojem dijelu godine: jedan jorgan pokriva većinu sezone, a mikrofiber se lako pere i brzo suši između dva gosta.",
    specifikacije: [
      { kljuc: "Navlaka", vrijednost: "Mikrofiber, valovito prošivanje, rub s paspulom" },
      { kljuc: "Punjenje", vrijednost: "Silikonizirana poliesterska vlakna, 200 g" },
      { kljuc: "Toplina", vrijednost: "Cjelogodišnji" },
      { kljuc: "Pranje", vrijednost: "Mašinski do 40 °C, nježni program, bez omekšivača" },
    ],
    slike: generisiSlike("mikrofiber", ["jastuci-i-jorgani", "jorgani"], "Bijela", "200x200 cm", [
      "/images/products/glavna-jorgan-standard-200g.webp",
      "/images/products/jorgan-standard-1-bracni.webp",
      "/images/products/jorgan-standard-2-single.webp",
      "/images/products/jorgan-standard-3-slozen.webp",
      "/images/products/jorgan-standard-4-ruka.webp",
    ]),
    naStanju: true,
    kategorije: ["jastuci-i-jorgani", "jorgani"],
  },
];

export function getAllProducts(): Proizvod[] {
  return PROIZVODI;
}

export function getProductBySlug(slug: string): Proizvod | undefined {
  return PROIZVODI.find((proizvod) => proizvod.slug === slug);
}

/**
 * Cijena jedne stavke korpe: cijena odabrane opcije (damast glat pojedinačni komadi) ili cijena
 * proizvoda. Uvijek čita SVJEŽ katalog po slugu — korpa u localStorage čuva cijeli `proizvod`
 * objekat, pa bi bez ovoga stara korpa nosila stare cijene nakon promjene cjenovnika.
 */
export function cijenaStavke(proizvod: Proizvod, dimenzija?: string): number {
  const svjez = getProductBySlug(proizvod.slug) ?? proizvod;
  return svjez.opcije?.find((o) => o.naziv === dimenzija)?.cijena ?? svjez.cijena;
}

export function getProductsByCategory(kategorija: string): Proizvod[] {
  return PROIZVODI.filter((proizvod) => proizvod.kategorije.includes(kategorija));
}
