// Narudžba se trajno čuva u bazi (Prisma/Postgres, src/lib/prisma.ts) — vidi /admin/narudzbe za
// pregled i status (nova/poslano). Server log ispod ostaje kao brzi uvid u deploy logove, baza je
// izvor istine.

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

import { NextResponse } from "next/server";

import { posaljiObavjestenjeVlasniku, posaljiPotvrduKupcu } from "./email";
import { prisma } from "@/lib/prisma";
import { izracunajDostavu } from "@/lib/dostava";
import { formatPrice } from "@/lib/format";
import { nabavnaStavke, ucitajNabavne } from "@/lib/nabavna";
import { iskoristiKod, izracunajPopust, provjeriKod } from "@/lib/promo";
import { provjeriPrijatelja } from "@/lib/preporuke";
import type {
  NacinPlacanja,
  NarudzbaKupac,
  NarudzbaOdgovor,
  NarudzbaPayload,
  NarudzbaStavka,
} from "./types";

const VAZECI_NACINI: NacinPlacanja[] = ["pouzece", "bankovni-transfer", "kartica"];

function jeNepraznString(vrijednost: unknown): vrijednost is string {
  return typeof vrijednost === "string" && vrijednost.trim().length > 0;
}

function validirajKupca(kupac: unknown): kupac is NarudzbaKupac {
  if (!kupac || typeof kupac !== "object") return false;
  const k = kupac as Record<string, unknown>;
  return (
    jeNepraznString(k.imePrezime) &&
    jeNepraznString(k.email) &&
    EMAIL_REGEX.test((k.email as string).trim()) &&
    jeNepraznString(k.telefon) &&
    jeNepraznString(k.adresa) &&
    jeNepraznString(k.grad) &&
    jeNepraznString(k.postanskiBroj) &&
    (k.napomena === undefined || typeof k.napomena === "string")
  );
}

function validirajStavke(stavke: unknown): stavke is NarudzbaStavka[] {
  if (!Array.isArray(stavke) || stavke.length === 0) return false;
  return stavke.every((stavka) => {
    if (!stavka || typeof stavka !== "object") return false;
    const s = stavka as Record<string, unknown>;
    return (
      jeNepraznString(s.slug) &&
      jeNepraznString(s.naziv) &&
      typeof s.kolicina === "number" &&
      s.kolicina > 0 &&
      typeof s.cijenaPoKomadu === "number" &&
      s.cijenaPoKomadu >= 0 &&
      (s.dimenzija === undefined || typeof s.dimenzija === "string")
    );
  });
}

// Timestamp-based ID (ok u pravom Next.js route handleru — Date.now()/nasumičnost ovdje samo
// generišu čitljiv broj narudžbe, ne utiču na build/render determinizam).
function generisiBrojNarudzbe(): string {
  const sada = new Date();
  const yyyy = sada.getFullYear();
  const mm = String(sada.getMonth() + 1).padStart(2, "0");
  const dd = String(sada.getDate()).padStart(2, "0");
  const vrijemeKod = sada.getTime().toString(36).toUpperCase();
  return `AUR-${yyyy}${mm}${dd}-${vrijemeKod}`;
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json<NarudzbaOdgovor>(
      { ok: false, greska: "Neispravan zahtjev — podaci narudžbe nisu čitljivi." },
      { status: 400 }
    );
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json<NarudzbaOdgovor>(
      { ok: false, greska: "Nedostaju podaci narudžbe." },
      { status: 400 }
    );
  }

  const payload = body as Partial<NarudzbaPayload>;

  if (!validirajKupca(payload.kupac)) {
    return NextResponse.json<NarudzbaOdgovor>(
      {
        ok: false,
        greska:
          "Nedostaju obavezni podaci kupca (ime i prezime, email, telefon, adresa, grad, poštanski broj).",
      },
      { status: 400 }
    );
  }

  if (!payload.nacinPlacanja || !VAZECI_NACINI.includes(payload.nacinPlacanja)) {
    return NextResponse.json<NarudzbaOdgovor>(
      { ok: false, greska: "Nepoznat način plaćanja." },
      { status: 400 }
    );
  }

  // Kartica (pay-by-link) je onemogućena na checkout formi dok API detalji provajdera nisu
  // dostavljeni (vidi TODO na vrhu fajla) — server je i dalje eksplicitno odbija, za slučaj da
  // neko pošalje POST direktno mimo forme.
  if (payload.nacinPlacanja === "kartica") {
    return NextResponse.json<NarudzbaOdgovor>(
      { ok: false, greska: "Plaćanje karticom još nije dostupno — izaberite drugi način plaćanja." },
      { status: 400 }
    );
  }

  if (!validirajStavke(payload.stavke)) {
    return NextResponse.json<NarudzbaOdgovor>(
      { ok: false, greska: "Korpa je prazna ili sadrži neispravne stavke." },
      { status: 400 }
    );
  }

  if (typeof payload.ukupnaCijena !== "number" || payload.ukupnaCijena <= 0) {
    return NextResponse.json<NarudzbaOdgovor>(
      { ok: false, greska: "Neispravan ukupan iznos narudžbe." },
      { status: 400 }
    );
  }

  if (payload.promoKod !== undefined && typeof payload.promoKod !== "string") {
    return NextResponse.json<NarudzbaOdgovor>(
      { ok: false, greska: "Neispravan promo kod." },
      { status: 400 }
    );
  }

  const brojNarudzbe = generisiBrojNarudzbe();

  // Promo kod: server sam provjerava kod i računa popust (10% = samo na stavke, ne na dostavu).
  // Jednokratni kod (iz popupa) se troši atomski PRIJE upisa narudžbe — dvije istovremene narudžbe
  // ne mogu iskoristiti isti kod.
  let popust: { kod: string; procenat: number; iznos: number } | null = null;
  let preporukaKod: string | null = null;
  if (payload.promoKod?.trim()) {
    const provjera = await provjeriKod(payload.promoKod);
    if (!provjera.ok) {
      return NextResponse.json<NarudzbaOdgovor>(
        { ok: false, greska: `${provjera.greska} Uklonite ga i pošaljite narudžbu ponovo.` },
        { status: 400 }
      );
    }
    // Kod preporuke: samo za NOVE kupce i najviše 3 prijatelja po kupcu (src/lib/preporuke.ts).
    if (provjera.preporuka) {
      const prijatelj = await provjeriPrijatelja({
        kod: provjera.kod,
        emailPreporucitelja: provjera.preporuka.email,
        email: payload.kupac.email,
        telefon: payload.kupac.telefon,
      });
      if (!prijatelj.ok) {
        return NextResponse.json<NarudzbaOdgovor>(
          { ok: false, greska: `${prijatelj.greska} Uklonite ga i pošaljite narudžbu ponovo.` },
          { status: 400 }
        );
      }
      preporukaKod = provjera.kod;
    }
    if (provjera.jednokratni && !(await iskoristiKod(provjera.kod, brojNarudzbe))) {
      return NextResponse.json<NarudzbaOdgovor>(
        {
          ok: false,
          greska: "Ovaj promo kod je već iskorišten. Uklonite ga i pošaljite narudžbu ponovo.",
        },
        { status: 400 }
      );
    }
    popust = {
      kod: provjera.kod,
      procenat: provjera.procenat,
      iznos: izracunajPopust(payload.ukupnaCijena, provjera.procenat),
    };
  }

  // Cijena dostave se NEZAVISNO preračunava ovdje iz poštanskog broja (src/lib/dostava.ts) — server
  // ne vjeruje nikakvoj cijeni dostave koju bi klijent mogao poslati. `payload.ukupnaCijena` je zbir
  // SAMO stavki (bez dostave, vidi types.ts) — konačna, stvarna cijena za naplatu je taj zbir plus
  // dostava, i to je ono što se čuva u bazi i šalje u mejlovima kao "ukupno".
  const cijenaDostave = izracunajDostavu(payload.kupac.postanskiBroj) ?? 0;
  const ukupnaCijenaSaDostavom =
    Math.round((payload.ukupnaCijena - (popust?.iznos ?? 0) + cijenaDostave) * 100) / 100;

  // Popust nema svoju kolonu u Narudzba tabeli — bilježi se na početku napomene (vidljivo u bazi i
  // u mailu vlasniku), a `ukupnaCijena` je već umanjena. Trošak koda je i u tabeli PromoKod.
  const popustNapomena = popust
    ? `[Promo kod ${popust.kod}: −${popust.procenat}% = −${formatPrice(popust.iznos)}]`
    : null;
  const napomenaZaBazu =
    [popustNapomena, payload.kupac.napomena].filter(Boolean).join(" ") || undefined;

  // Nabavna u trenutku kupovine (src/lib/nabavna.ts) — za zaradu u /admin/narudzbe/. Vrijednost od
  // klijenta se uvijek pregazi. Greška pri čitanju nabavnih NE smije srušiti narudžbu.
  let mapaNabavnih: Awaited<ReturnType<typeof ucitajNabavne>> | null = null;
  try {
    mapaNabavnih = await ucitajNabavne();
  } catch (e) {
    console.error("Nabavne cijene nisu učitane:", e);
  }
  const stavkeZaBazu: NarudzbaStavka[] = payload.stavke.map((s) => ({
    ...s,
    nabavnaPoKomadu: mapaNabavnih ? nabavnaStavke(s.slug, s.dimenzija, mapaNabavnih) : null,
  }));

  await prisma.narudzba.create({
    data: {
      brojNarudzbe,
      imePrezime: payload.kupac.imePrezime,
      email: payload.kupac.email,
      telefon: payload.kupac.telefon,
      adresa: payload.kupac.adresa,
      grad: payload.kupac.grad,
      postanskiBroj: payload.kupac.postanskiBroj,
      napomena: napomenaZaBazu,
      nacinPlacanja: payload.nacinPlacanja,
      stavke: stavkeZaBazu,
      ukupnaCijena: ukupnaCijenaSaDostavom,
      cijenaDostave,
    },
  });

  if (preporukaKod) {
    // Nagrada kupcu koji je poslao link ide kasnije (dnevni cron, kad je ova narudžba poslana).
    await prisma.preporukaKoristenje.create({
      data: {
        preporukaKod,
        brojNarudzbe,
        emailPrijatelja: payload.kupac.email.trim().toLowerCase(),
      },
    });
  }

  // Log ostaje kao brz uvid kroz Vercel deploy logove — baza (gore) je stvarni izvor istine.
  console.log(
    [
      `=== NOVA NARUDŽBA ${brojNarudzbe} ===`,
      `Vrijeme: ${new Date().toISOString()}`,
      `Kupac: ${payload.kupac.imePrezime} | email: ${payload.kupac.email} | telefon: ${payload.kupac.telefon}`,
      `Adresa: ${payload.kupac.adresa}, ${payload.kupac.grad} ${payload.kupac.postanskiBroj}`,
      payload.kupac.napomena ? `Napomena: ${payload.kupac.napomena}` : null,
      `Način plaćanja: ${payload.nacinPlacanja}`,
      "Stavke:",
      ...payload.stavke.map(
        (s) =>
          `  - ${s.naziv}${s.dimenzija ? ` (${s.dimenzija})` : ""} x${s.kolicina} @ ${s.cijenaPoKomadu} KM`
      ),
      popust ? `Popust (${popust.kod}, ${popust.procenat}%): -${popust.iznos} KM` : null,
      `Dostava: ${cijenaDostave} KM`,
      `Ukupno: ${ukupnaCijenaSaDostavom} KM`,
      "===================================",
    ]
      .filter(Boolean)
      .join("\n")
  );

  const narudzbaZaEmail = {
    brojNarudzbe,
    kupac: payload.kupac,
    nacinPlacanja: payload.nacinPlacanja,
    stavke: payload.stavke,
    popust,
    cijenaDostave,
    ukupnaCijena: ukupnaCijenaSaDostavom,
  };

  // Await prije response-a — na serverless platformi (Vercel) se funkcija zamrzava/gasi čim se
  // response pošalje, pa "fire and forget" slanje bez čekanja rizikuje da mail nikad ne ode.
  // Greške u slanju se hvataju unutar email.ts (logguju, ne bacaju) — neuspjeh maila ne smije
  // srušiti potvrdu narudžbe kupcu na checkout stranici.
  await Promise.all([
    posaljiPotvrduKupcu(narudzbaZaEmail),
    posaljiObavjestenjeVlasniku(narudzbaZaEmail),
  ]);

  return NextResponse.json<NarudzbaOdgovor>({ ok: true, brojNarudzbe });
}
