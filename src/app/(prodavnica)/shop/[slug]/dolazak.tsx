"use client";

// Procjena dolaska u odnosu na današnji dan kupca (korisnik, 13.12.2026: "kad dolazi, umjesto kad
// se šalje"). Rok = 3–5 radnih dana od narudžbe (korisnik, 13.12.2026: "3-5 dana za svaki slučaj").
// Vikend i državni praznici se preskaču; vjerski praznici s promjenjivim
// datumom (Bajram, Uskrs) dodati ručno u PRAZNICI po godini.
//
// Stranica je statična (revalidate 600), pa se datum računa tek u browseru (useSyncExternalStore:
// server i prvi render vraćaju null → prikaže se "šaljemo u roku od 48 sati", bez hydration greške).

import { useSyncExternalStore } from "react";

const MIN_RADNIH_DANA = 3;
const MAX_RADNIH_DANA = 5;

/** "MM-DD" svake godine ili "YYYY-MM-DD" za jednu godinu. */
const PRAZNICI = ["01-01", "01-02", "03-01", "05-01", "05-02", "11-25"];

const DANI = ["ned", "pon", "uto", "sri", "čet", "pet", "sub"];

function danasUSarajevu(): Date {
  // "2026-12-13" po sarajevskom vremenu, bez obzira na vremensku zonu telefona.
  const iso = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Sarajevo" }).format(new Date());
  return new Date(`${iso}T12:00:00Z`);
}

function jeRadniDan(d: Date): boolean {
  const dan = d.getUTCDay();
  if (dan === 0 || dan === 6) return false;
  const iso = d.toISOString().slice(0, 10);
  return !PRAZNICI.includes(iso.slice(5)) && !PRAZNICI.includes(iso);
}

function dodajRadneDane(od: Date, n: number): Date {
  const d = new Date(od);
  let ostalo = n;
  while (ostalo > 0) {
    d.setUTCDate(d.getUTCDate() + 1);
    if (jeRadniDan(d)) ostalo--;
  }
  return d;
}

const kratko = (d: Date) => `${DANI[d.getUTCDay()]} ${d.getUTCDate()}.${d.getUTCMonth() + 1}.`;

function procjena(): string {
  const danas = danasUSarajevu();
  return `${kratko(dodajRadneDane(danas, MIN_RADNIH_DANA))} – ${kratko(dodajRadneDane(danas, MAX_RADNIH_DANA))}`;
}

const pretplata = () => () => {};

export function Dolazak() {
  const raspon = useSyncExternalStore(pretplata, procjena, () => null);
  if (!raspon) return <>šaljemo u roku od 48 sati</>;
  return (
    <>
      stiže <strong className="font-semibold">{raspon}</strong>
    </>
  );
}
