// Kategorijska stranica "Jastuci i jorgani" (korisnik, 15.12.2026) — otvorena kad su u ponudi
// 4 artikla (CLAUDE_aurelia.md §12: kategorija tek s 4+). Isti obrazac kao /shop/carsafi/: vlastiti
// H1/title/uvod, VrstaFilter pilule, grid, SEO tekst ispod grida. Stari filter-URL
// `/shop/?vrsta=jastuci-i-jorgani` se 308 preusmjerava ovdje (src/middleware.ts).

import type { Metadata } from "next";
import Link from "next/link";

import { KarticaProizvoda } from "@/components/product/kartica-proizvoda";
import { getProductsByCategory } from "@/lib/products";
import { metaStranice } from "@/lib/seo";
import { VrstaFilter } from "../filters";

const SITE_URL = "https://aurelia.ba";

const LINK = "font-medium text-primary underline-offset-4 hover:underline";

export const metadata: Metadata = metaStranice({
  title: "Jastuci i jorgani — mikrofiber, ljetni i cjelogodišnji | Aurelia.ba",
  description:
    "Jastuci 50×70 i 60×80 cm i štep jorgani 100 g i 200 g u veličinama 140×200 i 200×200 cm, usklađeni s našom posteljinom. Dostava po cijeloj BiH.",
  path: "/shop/jastuci-i-jorgani/",
  slika: "/og/kategorije/jastuci-i-jorgani.jpg",
});

export default function JastuciIJorganiPage() {
  const proizvodi = getProductsByCategory("jastuci-i-jorgani");

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Početna", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Shop", item: `${SITE_URL}/shop/` },
      {
        "@type": "ListItem",
        position: 3,
        name: "Jastuci i jorgani",
        item: `${SITE_URL}/shop/jastuci-i-jorgani/`,
      },
    ],
  };

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Jastuci i jorgani",
    url: `${SITE_URL}/shop/jastuci-i-jorgani/`,
  };

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: proizvodi.map((proizvod, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: `${SITE_URL}/shop/${proizvod.slug}/`,
      name: proizvod.naziv,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />

      <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 text-sm text-muted-foreground">
            <li>
              <Link href="/" className="hover:text-primary hover:underline">
                Početna
              </Link>
            </li>
            <li aria-hidden="true">›</li>
            <li>
              <Link href="/shop/" className="hover:text-primary hover:underline">
                Shop
              </Link>
            </li>
            <li aria-hidden="true">›</li>
            <li aria-current="page" className="font-medium text-foreground">
              Jastuci i jorgani
            </li>
          </ol>
        </nav>
      </div>

      <div className="mx-auto max-w-7xl px-4 pb-8 sm:px-6 lg:px-8 md:pb-12">
        <h1>Jastuci i jorgani</h1>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-foreground">
          Prošiveni jastuci i štep jorgani od mekanog mikrofibera, u bijeloj boji i veličinama
          koje odgovaraju našoj posteljini: jastuci 50×70 i 60×80 cm, jorgani 140×200 cm za Single
          i 200×200 cm za bračni krevet. Jorgan birate po toplini, ljetni ili cjelogodišnji, a
          jastuk po izgledu i veličini.
        </p>
      </div>

      <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8 md:pb-24">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <VrstaFilter current={{}} aktivnaVrsta="jastuci-i-jorgani" />
          <p className="text-sm text-muted-foreground">
            {proizvodi.length} {proizvodi.length === 1 ? "artikal" : "artikala"}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-4 md:gap-8">
          {proizvodi.map((proizvod, indeks) => (
            <KarticaProizvoda key={proizvod.slug} proizvod={proizvod} prioritet={indeks < 4} listanje />
          ))}
        </div>
      </div>

      <section className="border-t border-border bg-muted/40 py-16 md:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl bg-card p-6 ring-1 ring-border sm:p-8">
            <p className="text-eyebrow text-primary">Toplina</p>
            <h2 className="mt-2">Koji jorgan: ljetni ili cjelogodišnji</h2>
            <div className="mt-4 max-w-3xl space-y-4">
              <p className="text-base leading-relaxed text-foreground">
                Razlika je u količini punjenja.{" "}
                <Link href="/shop/jorgan-light-100g/" className={LINK}>
                  Jorgan Light 100 g
                </Link>{" "}
                je tanak i lagan, za ljeto, stanove s jakim grijanjem i sobe u kojima je toplo.{" "}
                <Link href="/shop/jorgan-standard-200g/" className={LINK}>
                  Jorgan Standard 200 g
                </Link>{" "}
                ima dvostruko više punjenja i grije kroz jesen i zimu, a dovoljno je prozračan da se
                koristi cijele godine. Ako birate samo jedan jorgan, Standard pokriva najviše
                situacija.
              </p>
            </div>
            <div className="mt-6 overflow-x-auto rounded-lg border border-border">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-border bg-muted">
                    <th scope="col" className="p-3 font-medium text-foreground">
                      Jorgan
                    </th>
                    <th scope="col" className="p-3 font-medium text-foreground">
                      Punjenje
                    </th>
                    <th scope="col" className="p-3 font-medium text-foreground">
                      Kada
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-border">
                    <td className="p-3 font-medium text-foreground">
                      <Link href="/shop/jorgan-light-100g/" className={LINK}>
                        Light
                      </Link>
                    </td>
                    <td className="p-3 text-muted-foreground">100 g</td>
                    <td className="p-3 text-muted-foreground">Ljeto, tople sobe</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-medium text-foreground">
                      <Link href="/shop/jorgan-standard-200g/" className={LINK}>
                        Standard
                      </Link>
                    </td>
                    <td className="p-3 text-muted-foreground">200 g</td>
                    <td className="p-3 text-muted-foreground">Cijela godina</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-8 rounded-xl bg-card p-6 ring-1 ring-border sm:p-8">
            <p className="text-eyebrow text-primary">Dimenzije</p>
            <h2 className="mt-2">Jorgan i Slifer iste veličine</h2>
            <div className="mt-4 max-w-3xl space-y-4">
              <p className="text-base leading-relaxed text-foreground">
                Jorgan treba biti iste veličine kao Slifer (navlaka) u koji ide. Jorgan 140×200 cm
                ulazi u Slifer 140×200 cm iz{" "}
                <Link href="/shop/posteljina-od-damasta-glat-single/" className={LINK}>
                  Posteljine od damasta glat — Single
                </Link>
                , a jorgan 200×200 cm u Slifer 200×200 cm iz{" "}
                <Link href="/shop/posteljina-od-damasta-glat-bracna/" className={LINK}>
                  Posteljine od damasta glat — bračna
                </Link>
                .
              </p>
              <p className="text-base leading-relaxed text-foreground">
                Jastuk 50×70 cm odgovara jastučnicama iz svih naših setova posteljine. Jastuk 60×80
                cm je veći format, za one koji vole širi jastuk.
              </p>
            </div>
          </div>

          <div className="mt-8 rounded-xl bg-card p-6 ring-1 ring-border sm:p-8">
            <p className="text-eyebrow text-primary">Jastuci</p>
            <h2 className="mt-2">Medico ili Exclusive</h2>
            <div className="mt-4 max-w-3xl space-y-4">
              <p className="text-base leading-relaxed text-foreground">
                Oba jastuka imaju navlaku od mikrofibera i punjenje od silikoniziranih poliesterskih
                kuglica, koje se poslije svake noći vrate u puni oblik.{" "}
                <Link href="/shop/jastuk-medico/" className={LINK}>
                  Jastuk Medico
                </Link>{" "}
                je prošiven u rombove i jednostavnog je, klasičnog izgleda.{" "}
                <Link href="/shop/jastuk-exclusive/" className={LINK}>
                  Jastuk Exclusive
                </Link>{" "}
                ima meko valovito prošivanje, isto kao naši jorgani, pa jastuk i jorgan na krevetu
                izgledaju usklađeno.
              </p>
            </div>
          </div>

          <div className="mt-8 rounded-xl bg-card p-6 ring-1 ring-border sm:p-8">
            <p className="text-eyebrow text-primary">Održavanje</p>
            <h2 className="mt-2">Pranje jorgana i jastuka</h2>
            <div className="mt-4 max-w-3xl space-y-4">
              <p className="text-base leading-relaxed text-foreground">
                Jorgane od mikrofibera perite u mašini do 40 °C na nježnom programu, bez omekšivača.
                Sušite ih ravno raširene ili u sušilici na niskoj temperaturi, s par loptica za
                sušenje koje rastresu punjenje. Prije stavljanja u Slifer jorgan treba biti potpuno
                suh.
              </p>
              <p className="text-base leading-relaxed text-foreground">
                U apartmanima je dobro imati po dva jorgana za svaki krevet: jedan je u upotrebi,
                drugi u pranju ili rezervi.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
