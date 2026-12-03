"use client";

// Header (dijeljena komponenta) — CLAUDE_aurelia.md §4-01:
// "Logo (link na `/`) · navigacija · pretraga · korpa · telefon."
// - Navigacija maksimalno 5 stavki
// - Logo je <img> sa alt="[Brend] posteljina", NE CSS background
// - Od 03.12.2026: navigacija je "morph" meni u sredini headera — navy pilula koja se na klik
//   rastegne prema dole u karticu (desktop i mobilni isto). Pretraga je prebačena u meni,
//   email izbačen iz headera (već je u footeru) — odluka korisnika.

import { useEffect, useId, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Form from "next/form";
import Link from "next/link";
import { Search, ShoppingBag } from "lucide-react";

import { Input } from "@/components/ui/input";
import { useCart } from "@/lib/cart-context";

// Navigacija: maksimalno 5 stavki (CLAUDE_aurelia.md §4-01: "Početna, Shop, O nama, Kontakt").
const NAVIGACIJA = [
  { naziv: "Početna", href: "/" },
  { naziv: "Shop", href: "/shop/" },
  { naziv: "O nama", href: "/o-nama/" },
  { naziv: "Blog", href: "/blog/" }, // 5. stavka (blog od 28.11.2026)
  { naziv: "Kontakt", href: "/kontakt/" },
];

function KorpaIkonica() {
  const { totalCount } = useCart();
  return (
    <Link
      href="/korpa/"
      aria-label={`Korpa, ${totalCount} ${totalCount === 1 ? "stavka" : "stavki"}`}
      className="relative inline-flex size-10 items-center justify-center rounded-lg text-foreground transition-colors hover:bg-muted"
    >
      <ShoppingBag className="size-5" aria-hidden="true" />
      {totalCount > 0 && (
        <span className="absolute -right-0.5 -top-0.5 flex size-4 items-center justify-center rounded-full bg-primary text-[10px] font-semibold text-primary-foreground">
          {totalCount > 9 ? "9+" : totalCount}
        </span>
      )}
    </Link>
  );
}

// Pretraga (od 03.12.2026 radi): GET forma na /shop/?q=… — isti URL koji najavljuje WebSite
// SearchAction schema na početnoj. next/form = navigacija bez punog reloada; bez JS-a radi kao
// obična forma. Filtriranje je u shop-filters.ts (pretraziProizvode).
function PretragaPolje({ className, onSubmit }: { className?: string; onSubmit?: () => void }) {
  return (
    <Form action="/shop/" role="search" className={className} onSubmit={onSubmit}>
      <Search
        className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
        aria-hidden="true"
      />
      <Input
        type="search"
        name="q"
        required
        maxLength={80}
        enterKeyHint="search"
        placeholder="Pretraži posteljinu…"
        aria-label="Pretraga proizvoda"
        className="h-10 bg-background pl-9"
      />
    </Form>
  );
}

// Ista "ease" kriva za sve dijelove morpha, da se širina i visina kreću kao jedan pokret.
const EASE = "cubic-bezier(0.7,0,0.2,1)";

function MorphMeni() {
  const [otvoren, setOtvoren] = useState(false);
  // true samo u browseru (portal treba document.body), false pri server renderu.
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const panelId = useId();

  // Esc zatvara meni.
  useEffect(() => {
    if (!otvoren) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOtvoren(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [otvoren]);

  // Stavke ulaze jedna za drugom nakon što se kartica rastegne; pri zatvaranju nestaju odmah.
  const kasnjenje = (i: number) => ({
    transitionDelay: otvoren ? `${0.28 + i * 0.045}s` : "0s",
  });

  return (
    <>
      {/* Zamućena pozadina — klik pored menija ga zatvara. Ide u <body> preko portala jer
          backdrop-blur na <header> pravi containing block i "zarobi" fixed element unutar headera. */}
      {mounted &&
        createPortal(
          <div
            aria-hidden="true"
            onClick={() => setOtvoren(false)}
            className={`fixed inset-0 z-30 bg-background/40 transition-[opacity,backdrop-filter] duration-400 motion-reduce:transition-none ${
              otvoren ? "opacity-100 backdrop-blur-sm" : "pointer-events-none opacity-0"
            }`}
          />,
          document.body,
        )}

      <nav
        aria-label="Glavna navigacija"
        // Suptilna pilula (03.12.2026, korisnik: navy "previše odskače" i takmiči se s CTA dugmadima):
        // blijedi pijesak + tanki rub + tamni tekst; na mobitelu manja (h-9, w-24).
        className={`absolute left-1/2 top-3.5 z-50 -translate-x-1/2 overflow-hidden border border-border bg-muted motion-reduce:transition-none sm:top-3 ${
          otvoren
            ? "w-[min(92vw,22rem)] rounded-3xl shadow-xl"
            : "w-24 rounded-[1.125rem] sm:w-28 sm:rounded-[1.25rem]"
        }`}
        style={{
          transition: `width .5s ${EASE}, border-radius .5s ${EASE}, background-color .4s ease, box-shadow .4s ease, border-color .4s ease`,
        }}
      >
        {/* Pilula — uvijek vidljiva, gornji dio kartice kad je otvoreno. */}
        <div className={otvoren ? "p-1.5" : "p-0"} style={{ transition: `padding .5s ${EASE}` }}>
          <button
            type="button"
            onClick={() => setOtvoren((o) => !o)}
            aria-expanded={otvoren}
            aria-controls={panelId}
            className={`flex h-[2.125rem] w-full items-center justify-center gap-2 rounded-[1.125rem] px-3 text-[13px] font-medium text-foreground transition-colors duration-400 hover:text-primary sm:h-[2.375rem] sm:gap-2.5 sm:rounded-[1.25rem] sm:px-4 sm:text-sm ${
              otvoren ? "bg-background" : "bg-transparent"
            }`}
          >
            <span className="relative block h-2.5 w-3.5" aria-hidden="true">
              <span
                className={`absolute left-0 block h-[1.5px] w-full bg-current transition-all duration-400 ${
                  otvoren ? "top-1 rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute left-0 block h-[1.5px] w-full bg-current transition-all duration-400 ${
                  otvoren ? "top-1 -rotate-45" : "top-2"
                }`}
              />
            </span>
            {otvoren ? "Zatvori" : "Meni"}
          </button>
        </div>

        {/* Kartica se "rastegne" prema dole: grid 0fr → 1fr animira visinu bez fiksne vrijednosti. */}
        <div
          id={panelId}
          inert={!otvoren}
          className={`grid ${otvoren ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
          style={{ transition: `grid-template-rows .55s ${EASE} ${otvoren ? ".08s" : "0s"}` }}
        >
          <div className="min-h-0">
            <div className="px-6 pb-6 pt-5">
              <p className="mb-2 text-[11px] uppercase tracking-[0.12em] text-muted-foreground">Meni</p>
              <ul>
                {NAVIGACIJA.map((stavka, i) => (
                  <li
                    key={stavka.href}
                    style={kasnjenje(i)}
                    className={`transition-[opacity,transform] duration-400 motion-reduce:transition-none ${
                      otvoren ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
                    }`}
                  >
                    <Link
                      href={stavka.href}
                      onClick={() => setOtvoren(false)}
                      className="block py-1 font-heading text-2xl text-foreground transition-colors hover:text-primary"
                    >
                      {stavka.naziv}
                    </Link>
                  </li>
                ))}
              </ul>

              <div
                style={kasnjenje(NAVIGACIJA.length)}
                className={`mt-5 border-t border-border pt-5 transition-[opacity,transform] duration-400 motion-reduce:transition-none ${
                  otvoren ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
                }`}
              >
                <PretragaPolje className="relative" onSubmit={() => setOtvoren(false)} />
              </div>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/80">
      <div className="relative mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        {/* Logo — <img>, ne CSS background. WebP sa providnom pozadinom, resized na stvarnu
            prikaznu veličinu (378 KB → 14 KB, Lighthouse mobile LCP, 23.08.2026). */}
        <Link href="/" className="flex shrink-0 items-center">
          <img src="/logo-header.webp" alt="Aurelia posteljina" className="h-9 w-auto md:h-10" />
        </Link>

        <MorphMeni />

        <KorpaIkonica />
      </div>
    </header>
  );
}
