// /blog/ — spisak članaka (od 28.11.2026). Podaci: src/lib/blog.ts.
import type { Metadata } from "next";
import Link from "next/link";

import { formatDatum, getClanci } from "@/lib/blog";
import { srcSetZa } from "@/lib/slike";
import { metaStranice, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  ...metaStranice({
    title: "Blog — vodiči, novosti i ideje za dom i smještaj | Aurelia.ba",
    description:
      "Aurelia blog: vodiči za izbor i njegu kućnog tekstila, ideje za opremanje doma i smještaja za izdavanje i novosti iz naše ponude.",
    path: "/blog/",
  }),
  // Prazna lista (nema objavljenih članaka) se ne indeksira — nestaje sama s prvim člankom.
  ...(getClanci().length === 0 ? { robots: { index: false, follow: true } } : {}),
};

export default function BlogPage() {
  const clanci = getClanci();

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Početna", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog/` },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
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
            <li aria-current="page" className="font-medium text-foreground">
              Blog
            </li>
          </ol>
        </nav>
      </div>

      <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 md:pb-24 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-eyebrow text-primary">Aurelia</p>
          <h1 className="mt-3">Blog</h1>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            Vodiči za izbor i njegu kućnog tekstila, ideje za opremanje doma i smještaja za
            izdavanje i novosti iz naše ponude. Sve što smo naučili radeći s tekstilom svaki dan.
          </p>
        </div>

        {clanci.length === 0 ? (
          <p className="mt-12 text-muted-foreground">Prvi članci stižu uskoro.</p>
        ) : (
          <ul className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {clanci.map((c, i) => (
              <li key={c.slug}>
                <article className="group flex h-full flex-col overflow-hidden rounded-xl bg-card ring-1 ring-border transition-shadow hover:shadow-md">
                  <Link href={`/blog/${c.slug}/`} className="block aspect-[3/2] overflow-hidden bg-muted">
                    {/* eslint-disable-next-line @next/next/no-img-element -- lokalna slika, isti obrazac kao ostatak sajta */}
                    <img
                      src={c.slika.url}
                      srcSet={srcSetZa(c.slika.url)}
                      sizes="(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw"
                      alt={c.slika.alt}
                      loading={i < 3 ? "eager" : "lazy"}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-eyebrow text-primary">
                      {c.kategorija}
                      {c.status === "nacrt" && (
                        <span className="ml-2 rounded-full bg-muted px-2 py-0.5 text-[10px] text-muted-foreground">
                          Nacrt
                        </span>
                      )}
                    </p>
                    <h2 className="mt-2 text-2xl md:text-2xl">
                      <Link href={`/blog/${c.slug}/`} className="hover:text-primary">
                        {c.naslov}
                      </Link>
                    </h2>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{c.opis}</p>
                    <p className="mt-4 text-xs text-muted-foreground">
                      <time dateTime={c.objavljeno}>{formatDatum(c.objavljeno)}</time> ·{" "}
                      {c.minutaCitanja} min čitanja
                    </p>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
