"use client";

import Link from "next/link";

import { PlaceholderImage } from "@/components/placeholder-image";
import { formatPrice } from "@/lib/format";
import { useCart } from "@/lib/cart-context";
import { metaVrijednost, pratiMeta } from "@/lib/meta-pixel";
import { PLACEHOLDER_IMAGE, cijenaStavke, type Proizvod } from "@/lib/products";
import { SIZES_KARTICA, srcSetZa } from "@/lib/slike";

/**
 * Dijeljena kartica proizvoda — koristi se na početnoj, shopu i "slični proizvodi"
 * (CLAUDE_aurelia.md §6). Vizuelna implementacija je tačna kopija primjera iz
 * docs/design-system.md §4.2 (Tailwind klase, struktura, redoslijed elemenata).
 *
 * ==========================================================================================
 * GRID PRAVILO za stranice koje renderuju ovu komponentu u gridu (homepage §4-05, shop §5-04):
 *
 *     grid-cols-1 md:grid-cols-4
 *
 * 1 kolona na mobilnom, 4 kolone na desktopu. Ovo je NAMJERNO odstupanje od CLAUDE_aurelia.md
 * (koji traži "4 kolone desktop / 2 mobilni" — §4-05 i §5-04 dijele isti grid layout pravilo).
 * Korisnik je eksplicitno tražio 1 kolonu na mobilnom umjesto 2. Grid container ide u
 * homepage/shop stranicu, NE u ovu komponentu (kartica ne zna u kakvom je gridu).
 * ==========================================================================================
 */
export function KarticaProizvoda({
  proizvod,
  prioritet = false,
}: {
  proizvod: Proizvod;
  /** true za prvih 8 kartica u gridu — bez lazy loada (CLAUDE_aurelia.md §4-05). */
  prioritet?: boolean;
}) {
  const { addItem } = useCart();

  const glavnaSlika = proizvod.slike[0];
  const jePlaceholder = !glavnaSlika || glavnaSlika.url === PLACEHOLDER_IMAGE;
  // Druga slika na hover (korisnik, 20.12.2026): glavna = složen proizvod na krem pozadini, prelazak
  // mišem pokazuje isti proizvod u prostoru (slike[1]).
  const hoverSlika = proizvod.slike[1];
  const imaHover = !jePlaceholder && hoverSlika && hoverSlika.url !== PLACEHOLDER_IMAGE;
  // Predstavnik za meta liniju "materijal · dimenzija" — čisto informativan prikaz, uvijek prva
  // stavka (npr. za setove pokazuje anchor komad, "Slifer 140×200 cm (2×)").
  const dimenzija = proizvod.dimenzije[0] ?? "";
  // ALI: šta se stvarno lijepi na korpu-stavku je druga stvar. Kad ima više dimenzija koje NISU
  // pravi izbor (setovi/bundle proizvodi, dimenzijeSuIzbor nije true), ne šaljemo prvu stavku kao
  // da je "izabrana" — u korpi bi ispod naziva pisalo samo npr. "Slifer 140×200 cm (2×)", što
  // izgleda kao nepotpun/nasumičan izbor umjesto punog sadržaja seta (korisnički feedback
  // 23.08.2026). Isto pravilo kao DodajUKorpu na proizvodnoj stranici (shop/[slug]/dodaj-u-korpu.tsx).
  const jeBundleBezIzbora = proizvod.dimenzije.length > 1 && proizvod.dimenzijeSuIzbor !== true;
  // Veličine istog artikla (jastuk Medico, 14.12.2026): s kartice ide najmanja (prva) veličina,
  // uz njen naziv — veća se bira na proizvodnoj stranici.
  const velicine = proizvod.opcijeSuVelicine === true && Boolean(proizvod.opcije?.length);
  const dimenzijaZaKorpu = velicine
    ? proizvod.opcije?.[0]?.naziv
    : jeBundleBezIzbora
      ? undefined
      : dimenzija || undefined;
  const href = `/shop/${proizvod.slug}/`;

  return (
    <article className="group flex flex-col overflow-hidden rounded-lg bg-card ring-1 ring-border transition-shadow hover:shadow-md hover:ring-primary/30">
      {/* slika 1:1 (korisnik, 15.12.2026): 38 od 40 fotografija je kvadratno, 3:4 ih je sjeklo sa strane */}
      <div className="relative aspect-square overflow-hidden bg-muted">
        {jePlaceholder ? (
          <PlaceholderImage alt={glavnaSlika?.alt ?? proizvod.naziv} />
        ) : (
          // Napomena: <img> umjesto next/image je namjerno dok izvor pravih fotografija (CDN/CMS)
          // nije poznat — next/image zahtijeva unaprijed poznat domain config. Alt dolazi iz
          // atributa proizvoda (generisiAlt u products.ts), nikad iz imena fajla.
          // srcSet/sizes (brzina 03.12.2026): preglednik bira 480/800/1200 px umjesto originala
          // od 1600 px (scripts/slike-varijante.ts).
          // eslint-disable-next-line @next/next/no-img-element -- lokalne slike, vlastiti srcSet
          <img
            src={glavnaSlika.url}
            srcSet={srcSetZa(glavnaSlika.url)}
            sizes={SIZES_KARTICA}
            alt={glavnaSlika.alt}
            loading={prioritet ? undefined : "lazy"}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        )}
        {/* display:none na uređajima bez miša — lazy slika se tada uopšte ne preuzima. */}
        {imaHover && (
          // eslint-disable-next-line @next/next/no-img-element -- lokalne slike, vlastiti srcSet
          <img
            src={hoverSlika.url}
            srcSet={srcSetZa(hoverSlika.url)}
            sizes={SIZES_KARTICA}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="absolute inset-0 hidden h-full w-full object-cover opacity-0 transition-[opacity,scale] duration-500 ease-out group-has-[a:focus-visible]:opacity-100 group-hover:scale-[1.03] group-hover:opacity-100 motion-reduce:transition-none [@media(hover:hover)]:block"
          />
        )}
        {!proizvod.naStanju && (
          <span className="absolute left-3 top-3 rounded-full bg-secondary px-2.5 py-1 text-eyebrow text-secondary-foreground">
            Nema na stanju
          </span>
        )}
        {/* Traka za "bedz" (npr. "Ušteda 15%" na set proizvodima, korisnik 23.08.2026) — gornji
            desni ugao (lijevi je rezervisan za "Nema na stanju"). Terracotta/--destructive boja po
            design-system.md §1: "Sniženje (nova cijena/bedž)" je tačno namjena ovog tokena.
            NAPOMENA: namjerno NE koristi .text-eyebrow klasu — ona sama postavlja
            text-muted-foreground boju koja pobjeđuje nad text-destructive-foreground (cascade
            layer sudar), zbog čega je tekst bio skoro nevidljiv na terakota pozadini (korisnički
            feedback 23.08.2026). Ovdje se ista tipografija (xs/semibold/tracking/uppercase)
            ponavlja ručno, bez sukoba boje. */}
        {proizvod.bedz && (
          <span className="absolute right-3 top-3 rounded-full bg-destructive px-2.5 py-1 text-xs font-semibold tracking-[0.14em] text-destructive-foreground uppercase">
            {proizvod.bedz}
          </span>
        )}
      </div>

      {/* flex-1 + mt-auto na dugmetu (korisnik, 16.12.2026): "Dodaj u korpu" u istoj ravni u
          cijelom redu, i kad je naziv u 2 reda a susjedni u 1 (grid/red rasteže kartice na
          istu visinu, dugme ide na dno). */}
      <div className="flex flex-1 flex-col gap-1.5 p-4">
        <h3 className="font-heading text-base font-medium leading-snug text-foreground line-clamp-2 group-hover:text-primary">
          <Link href={href}>{proizvod.naziv}</Link>
        </h3>

        {/* Korisnički feedback 23.08.2026 (drugi krug): ako naziv proizvoda već opisuje sadržaj
            (npr. "bračna (Slifer + 2 jastučnice)"), taksativna lista ispod je suvišna — dovoljna
            je ista kratka meta linija kao kod jednostavnih proizvoda. Puna itemizacija (i dalje
            potrebna, jer naziv "Puni set posteljine — ..." NE opisuje svih 5-6 komponenti) ostaje
            SAMO za "puni set" proizvode (`bedz` je jedini pouzdan signal za njih), i to u istom
            jednorednom "stavka · stavka · stavka" formatu kao meta linija — ne vertikalna
            checklist, jer je previše produžavala karticu. */}
        {proizvod.bedz ? (
          <p className="text-xs text-muted-foreground">{proizvod.dimenzije.join(" · ")}</p>
        ) : (
          <p className="text-sm text-muted-foreground">
            {proizvod.materijal} ·{" "}
            {velicine ? proizvod.opcije?.map((o) => o.naziv.replace(/ cm$/, "")).join(" / ") + " cm" : dimenzija}
          </p>
        )}

        <div className="mb-2 mt-1 flex items-baseline gap-2">
          {velicine && <span className="text-sm text-muted-foreground">od</span>}
          <span className="font-sans text-lg font-semibold text-foreground">
            {formatPrice(proizvod.cijena)}
          </span>
          {proizvod.cijenaStara !== undefined && (
            <span className="text-sm text-muted-foreground line-through">
              {formatPrice(proizvod.cijenaStara)}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => {
            addItem(proizvod, dimenzijaZaKorpu, 1);
            pratiMeta("AddToCart", {
              content_ids: [proizvod.slug],
              content_type: "product",
              content_name: proizvod.naziv,
              ...metaVrijednost(cijenaStavke(proizvod, dimenzijaZaKorpu)),
            });
          }}
          disabled={!proizvod.naStanju}
          // h-11 (44px) umjesto h-10 (40px) — minimalni touch target za mobilne uređaje
          // (eksterni dizajn review 23.08.2026, ui-ux-pro-max touch-target pravilo).
          // active: ponavlja hover: (23.08.2026, korisnički feedback: dodir na mobilnom nije davao
          // nikakav vizuelni signal) — :hover se ne okida pouzdano na dodir, :active da.
          className="mt-auto h-11 w-full shrink-0 rounded-lg bg-cta text-sm font-medium text-cta-foreground transition-colors hover:bg-[color-mix(in_oklch,var(--cta),var(--foreground)_12%)] active:bg-[color-mix(in_oklch,var(--cta),var(--foreground)_12%)] disabled:pointer-events-none disabled:opacity-50"
        >
          Dodaj u korpu
        </button>
      </div>
    </article>
  );
}
