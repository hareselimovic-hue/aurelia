// PROIZVODNA STRANICA — CLAUDE_aurelia.md §7 (skica), §3 (model proizvoda), §9 (schema),
// §10 (tehnički zahtjevi). Server component — jedini client dio je <DodajUKorpu> (./dodaj-u-korpu.tsx).
//
// Redoslijed blokova je propisan tačno u §7 i ponovljen u zadatku:
// Breadcrumb → Galerija (min 4 slike) → <h1> → cijena → izbor dimenzije → Dodaj u korpu →
// kratak opis → tabela specifikacija → duži opis → dostava i povrat → recenzije → slični proizvodi.

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { MetaDogadjaj } from "@/components/analytics/meta-pixel";
import { KarticaProizvoda } from "@/components/product/kartica-proizvoda";
import { cn } from "@/lib/utils";
import { formatPrice } from "@/lib/format";
import { POSTANSKI_BROJ_BESPLATNE_DOSTAVE, CIJENA_DOSTAVE } from "@/lib/dostava";
import {
  PLACEHOLDER_IMAGE,
  getAllProducts,
  getProductBySlug,
  getProductsByCategory,
} from "@/lib/products";
import { skratiMetaOpis } from "@/lib/meta-opis";
import { metaStranice, ogSlikaProizvoda } from "@/lib/seo";
import { DodajUKorpu } from "./dodaj-u-korpu";
import { Galerija } from "./galerija";
import { InfoKupovina } from "./info-kupovina";
import { Recenzije, prosjekOcjena, ucitajRecenzije } from "./recenzije";

// TODO: prava domena čeka korisnika (CLAUDE_aurelia.md §1 — "DOMENA: ___.ba" još nepopunjeno).
// "aurelia.ba" je privremeni placeholder, usklađen s email domenom već korištenom u Footeru
// (info@aurelia.ba) — zamijeniti na jednom mjestu kad korisnik potvrdi finalnu domenu.
const SITE_URL = "https://aurelia.ba";

// Recenzije iz baze (26.11.2026): stranica ostaje statična, osvježava se najkasnije svakih 10 min,
// a odmah kad vlasnik odobri recenziju (revalidatePath u /admin/recenzije/).
export const revalidate = 600;

export function generateStaticParams() {
  return getAllProducts().map((proizvod) => ({ slug: proizvod.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/shop/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const proizvod = getProductBySlug(slug);

  if (!proizvod) {
    return {};
  }

  // Kad tekst nedostaje (opisKratki je "" / TODO), ne izmišljati marketinški tekst — strukturna
  // fraza sastavljena iz stvarnih atributa (aurelia-frontend.md "Kad tekst nedostaje").
  // metaOpis (ručno, ≤155) ima prednost; inače se opisKratki skraćuje (SEO audit 27.11.2026).
  const opis = skratiMetaOpis(
    proizvod.metaOpis?.trim() ||
      proizvod.opisKratki.trim() ||
      `${proizvod.naziv} — ${proizvod.materijal}, ${proizvod.dimenzije.join(", ")}. Dostava po cijeloj BiH.`
  );
  return metaStranice({
    title: `${proizvod.naziv} | Aurelia.ba`,
    description: opis,
    path: `/shop/${proizvod.slug}/`,
    slika: ogSlikaProizvoda(proizvod.slug),
  });
}

export default async function ProizvodnaStranica({
  params,
}: PageProps<"/shop/[slug]">) {
  const { slug } = await params;
  const proizvod = getProductBySlug(slug);

  if (!proizvod) {
    notFound();
  }

  // Galerija — min 4 slike. Trenutni podaci (src/lib/products.ts, generisiSlike) već garantuju
  // tačno 4 placeholder unosa po proizvodu, ali odbrana ostaje ovdje za slučaj da neki proizvod u
  // budućnosti ima manje od 4 stvarne fotografije.
  const galerija =
    proizvod.slike.length >= 4
      ? proizvod.slike.slice(0, Math.max(4, proizvod.slike.length))
      : [
          ...proizvod.slike,
          ...Array.from({ length: 4 - proizvod.slike.length }, () => ({
            url: PLACEHOLDER_IMAGE,
            alt: proizvod.naziv,
          })),
        ];

  // Slični proizvodi — 4 iz iste (primarne) kategorije, CLAUDE_aurelia.md §7.
  const kategorijaPrimarna = proizvod.kategorije[0];
  const slicniProizvodi = kategorijaPrimarna
    ? getProductsByCategory(kategorijaPrimarna)
        .filter((p) => p.slug !== proizvod.slug)
        .slice(0, 4)
    : [];

  const canonical = `${SITE_URL}/shop/${proizvod.slug}/`;

  // Specifikacije koje su već pokrivene baznim redovima tabele (materijal/dimenzije/pranje) se ne
  // ponavljaju iz proizvod.specifikacije — samo dodatne, jedinstvene činjenice (npr. "Set sadrži").
  const odrzavanje =
    proizvod.specifikacije.find((s) => /pranj/i.test(s.kljuc))?.vrijednost ??
    "Pranje prema deklaraciji na proizvodu";
  const dodatneSpecifikacije = proizvod.specifikacije.filter(
    (s) => !/materijal|dimenzij|pranj/i.test(s.kljuc)
  );

  const recenzije = await ucitajRecenzije(proizvod.slug);
  // AggregateRating SAMO uz stvarne, odobrene recenzije kupaca (CLAUDE_aurelia.md §9).
  const ocjenaSchema =
    recenzije.length > 0
      ? {
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: prosjekOcjena(recenzije),
            reviewCount: recenzije.length,
            bestRating: 5,
            worstRating: 1,
          },
          review: recenzije.slice(0, 10).map((r) => ({
            "@type": "Review",
            author: { "@type": "Person", name: r.ime },
            datePublished: r.createdAt.toISOString().slice(0, 10),
            reviewRating: { "@type": "Rating", ratingValue: r.ocjena, bestRating: 5, worstRating: 1 },
            ...(r.komentar ? { reviewBody: r.komentar } : {}),
          })),
        }
      : {};

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        name: proizvod.naziv,
        ...ocjenaSchema,
        sku: proizvod.slug,
        // Nema stvarnog GTIN-a (nisu brendirani, bar-kodirani proizvodi) — brand + sku je
        // Google-u validna kombinacija globalnog identifikatora umjesto GTIN-a (GSC poteškoća
        // "Nije naveden globalni identifikator", 22.08.2026).
        brand: { "@type": "Brand", name: "Aurelia" },
        material: proizvod.materijal,
        color: proizvod.boja,
        description:
          proizvod.opisKratki.trim() || proizvod.opisDugi.trim() || proizvod.naziv,
        image: proizvod.slike
          .filter((s) => s.url !== PLACEHOLDER_IMAGE)
          .map((s) => `${SITE_URL}${s.url}`),
        offers: {
          "@type": "Offer",
          url: canonical,
          priceCurrency: "BAM",
          price: proizvod.cijena.toFixed(2),
          availability: proizvod.naStanju
            ? "https://schema.org/InStock"
            : "https://schema.org/OutOfStock",
          // GSC poteškoća "Nedostaje hasMerchantReturnPolicy" — stvarna politika sa
          // /reklamacije-i-povrat/: 14 dana, nekorišten/originalno pakovanje, kupac plaća povrat
          // (korisnik potvrdio 27.08.2026).
          hasMerchantReturnPolicy: {
            "@type": "MerchantReturnPolicy",
            returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
            merchantReturnDays: 14,
            returnMethod: "https://schema.org/ReturnByMail",
            returnFees: "https://schema.org/ReturnShippingFees",
            applicableCountry: "BA",
          },
          // GSC poteškoća "Nedostaje shippingDetails" — dvije zone iz src/lib/dostava.ts (jedan
          // izvor istine, isti kao checkout): besplatno za 71000, inače CIJENA_DOSTAVE. Rok
          // dostave 3-5 radnih dana (korisnik 13.12.2026, ranije 2-4; isto kao dolazak.tsx) — handlingTime se namjerno
          // izostavlja jer taj broj nigdje nije potvrđen.
          shippingDetails: [
            {
              "@type": "OfferShippingDetails",
              shippingRate: { "@type": "MonetaryAmount", value: "0.00", currency: "BAM" },
              shippingDestination: {
                "@type": "DefinedRegion",
                addressCountry: "BA",
                postalCode: POSTANSKI_BROJ_BESPLATNE_DOSTAVE,
              },
              deliveryTime: {
                "@type": "ShippingDeliveryTime",
                transitTime: {
                  "@type": "QuantitativeValue",
                  minValue: 3,
                  maxValue: 5,
                  unitCode: "DAY",
                },
              },
            },
            {
              "@type": "OfferShippingDetails",
              shippingRate: {
                "@type": "MonetaryAmount",
                value: CIJENA_DOSTAVE.toFixed(2),
                currency: "BAM",
              },
              shippingDestination: { "@type": "DefinedRegion", addressCountry: "BA" },
              deliveryTime: {
                "@type": "ShippingDeliveryTime",
                transitTime: {
                  "@type": "QuantitativeValue",
                  minValue: 3,
                  maxValue: 5,
                  unitCode: "DAY",
                },
              },
            },
          ],
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Početna", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Shop", item: `${SITE_URL}/shop/` },
          { "@type": "ListItem", position: 3, name: proizvod.naziv, item: canonical },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 md:py-12 lg:px-8">
        {/* 01 — Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted-foreground">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <Link href="/" className="hover:text-primary">
                Početna
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/shop/" className="hover:text-primary">
                Shop
              </Link>
            </li>
            {/* Na mobitelu bez naziva (13.12.2026) — isti tekst je odmah ispod kao <h1>, a puni
                naziv se prelamao u drugi red. BreadcrumbList schema i dalje ima sva 3 nivoa. */}
            <li aria-hidden="true" className="hidden md:block">/</li>
            <li className="hidden text-foreground md:block" aria-current="page">
              {proizvod.naziv}
            </li>
          </ol>
        </nav>

        <div className="grid gap-8 md:grid-cols-2 md:gap-12">
          {/* 02 — Galerija (min 4 slike, placeholder dok nemamo prave fotografije) */}
          <Galerija slike={galerija} />

          {/* Info kolona: h1 → cijena → dimenzija/dodaj u korpu → kratak opis */}
          <div>
            {/* "bedz" traka (npr. "Ušteda 15%" na set proizvodima) — ista boja/namjena kao na
                KarticaProizvoda (design-system.md §1, --destructive za sniženje/bedž). Namjerno
                BEZ .text-eyebrow klase — vidi napomenu u kartica-proizvoda.tsx (sudar boja koji je
                pravio tekst nečitljivim). */}
            {proizvod.bedz && (
              <span className="mb-2 inline-block rounded-full bg-destructive px-2.5 py-1 text-xs font-semibold tracking-[0.14em] text-destructive-foreground uppercase">
                {proizvod.bedz}
              </span>
            )}
            {/* 03 — <h1> puni naziv (jedini h1 na stranici) */}
            <h1 className="font-heading text-3xl font-normal leading-[1.15] text-foreground md:text-4xl">
              {proizvod.naziv}
            </h1>

            {/* 04 — cijena (proizvodi s opcijama kupovine prikazuju cijenu unutar DodajUKorpu,
                jer se mijenja po odabranoj opciji) */}
            {!proizvod.opcije && (
              <p className="mt-3 flex items-baseline gap-2">
                <span className="font-sans text-2xl font-semibold text-foreground">
                  {formatPrice(proizvod.cijena)}
                </span>
                {proizvod.cijenaStara !== undefined && (
                  <span className="text-base text-muted-foreground line-through">
                    {formatPrice(proizvod.cijenaStara)}
                  </span>
                )}
              </p>
            )}

            {/* 05 + 06 — izbor dimenzije/opcije + Dodaj u korpu */}
            <div className={proizvod.opcije ? "mt-3" : "mt-6"}>
              <DodajUKorpu proizvod={proizvod} />
              <InfoKupovina naStanju={proizvod.naStanju} />
              <MetaDogadjaj
                dogadjaj="ViewContent"
                parametri={{
                  content_ids: [proizvod.slug],
                  content_type: "product",
                  content_name: proizvod.naziv,
                  value: proizvod.cijena,
                  currency: "BAM",
                }}
              />
            </div>

            {/* 07 — kratak opis (~50 riječi, opisKratki) */}
            <div className="mt-6 border-t border-border pt-6">
              {proizvod.opisKratki.trim() ? (
                <p className="text-base leading-relaxed text-foreground">
                  {proizvod.opisKratki}
                </p>
              ) : (
                <p className="text-base leading-relaxed text-muted-foreground">
                  {/* TODO copy: aurelia-copywriter */}
                  Opis proizvoda je u pripremi. U međuvremenu pogledajte specifikacije ispod.
                </p>
              )}
            </div>

            {/* 08 — tabela specifikacija: materijal, dimenzije, boja, održavanje */}
            <div className="mt-8">
              <h2 className="font-heading text-xl font-medium text-foreground">
                Specifikacije
              </h2>
              <table className="mt-3 w-full border-collapse text-sm">
                <tbody>
                  <tr className="border-b border-border">
                    <th
                      scope="row"
                      className="w-1/3 py-2 pr-4 text-left font-medium text-muted-foreground"
                    >
                      Materijal
                    </th>
                    <td className="py-2 text-foreground">{proizvod.materijal}</td>
                  </tr>
                  <tr className="border-b border-border">
                    <th
                      scope="row"
                      className="py-2 pr-4 text-left font-medium text-muted-foreground"
                    >
                      Dimenzije
                    </th>
                    <td className="py-2 text-foreground">{proizvod.dimenzije.join(" · ")}</td>
                  </tr>
                  <tr className="border-b border-border">
                    <th
                      scope="row"
                      className="py-2 pr-4 text-left font-medium text-muted-foreground"
                    >
                      Boja
                    </th>
                    <td className="py-2 text-foreground">{proizvod.boja}</td>
                  </tr>
                  <tr className={cn(dodatneSpecifikacije.length > 0 && "border-b border-border")}>
                    <th
                      scope="row"
                      className="py-2 pr-4 text-left font-medium text-muted-foreground"
                    >
                      Održavanje
                    </th>
                    <td className="py-2 text-foreground">{odrzavanje}</td>
                  </tr>
                  {dodatneSpecifikacije.map((spec, i) => (
                    <tr
                      key={spec.kljuc}
                      className={cn(
                        i < dodatneSpecifikacije.length - 1 && "border-b border-border"
                      )}
                    >
                      <th
                        scope="row"
                        className="py-2 pr-4 text-left font-medium text-muted-foreground"
                      >
                        {spec.kljuc}
                      </th>
                      <td className="py-2 text-foreground">{spec.vrijednost}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* 09 — duži opis (150-250 riječi, opisDugi) */}
        <div className="mt-16 max-w-3xl">
          <h2 className="font-heading text-2xl font-normal text-foreground">O proizvodu</h2>
          {proizvod.opisDugi.trim() ? (
            <p className="mt-4 text-base leading-relaxed text-foreground">{proizvod.opisDugi}</p>
          ) : (
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              {/* TODO copy: aurelia-copywriter */}
              Detaljan opis ovog proizvoda je u pripremi.
            </p>
          )}
        </div>

        {/* 10 — dostava i povrat (kratke, već definisane trust poruke, ne treba copywriter) */}
        <div className="mt-16">
          <h2 className="font-heading text-2xl font-normal text-foreground">Dostava i povrat</h2>
          <div className="mt-4 grid gap-6 rounded-xl border border-border bg-muted p-6 sm:grid-cols-3 md:p-8">
            <div>
              <h3 className="font-heading text-lg font-medium text-foreground">Dostava</h3>
              <p className="mt-1 text-sm text-muted-foreground">Dostava po cijeloj BiH.</p>
            </div>
            <div>
              <h3 className="font-heading text-lg font-medium text-foreground">Plaćanje</h3>
              <p className="mt-1 text-sm text-muted-foreground">Plaćanje pouzećem.</p>
            </div>
            <div>
              <h3 className="font-heading text-lg font-medium text-foreground">Zamjena</h3>
              <p className="mt-1 text-sm text-muted-foreground">Zamjena u 14 dana.</p>
            </div>
          </div>
        </div>

        {/* 11 — recenzije (samo odobrene recenzije stvarnih kupaca, ./recenzije.tsx) */}
        <div className="mt-16" id="recenzije">
          <h2 className="font-heading text-2xl font-normal text-foreground">Recenzije</h2>
          <Recenzije recenzije={recenzije} />
        </div>

        {/* 12 — slični proizvodi (4, ista kategorija) */}
        {slicniProizvodi.length > 0 && (
          <div className="mt-16">
            <h2 className="font-heading text-2xl font-normal text-foreground">
              Slični proizvodi
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-4 md:gap-8">
              {slicniProizvodi.map((p) => (
                <KarticaProizvoda key={p.slug} proizvod={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
