// /blog/[slug]/ — jedan članak (od 28.11.2026). Podaci i tekst: src/content/blog/<slug>.tsx.
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { KarticaProizvoda } from "@/components/product/kartica-proizvoda";
import { formatDatum, getClanak, getClanci } from "@/lib/blog";
import { getProductBySlug } from "@/lib/products";
import { srcSetZa } from "@/lib/slike";
import { metaStranice, OG_ZADANA, ogSlikaProizvoda, SITE_URL } from "@/lib/seo";

export function generateStaticParams() {
  return getClanci().map((c) => ({ slug: c.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = getClanak(slug);
  if (!c) return {};

  const meta = metaStranice({
    title: `${c.metaNaslov ?? c.naslov} | Aurelia.ba`,
    description: c.opis,
    path: `/blog/${c.slug}/`,
    slika: c.ogSlika ?? (c.proizvodi[0] ? ogSlikaProizvoda(c.proizvodi[0]) : OG_ZADANA),
    ogNaslov: c.naslov,
    type: "article",
  });
  return {
    ...meta,
    ...(c.status === "nacrt" ? { robots: { index: false, follow: false } } : {}),
  };
}

export default async function ClanakPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const c = getClanak(slug);
  if (!c) notFound();

  const { Sadrzaj } = c;
  const url = `${SITE_URL}/blog/${c.slug}/`;
  const proizvodi = c.proizvodi.map(getProductBySlug).filter((p) => p !== undefined);
  const ostali = getClanci()
    .filter((o) => o.slug !== c.slug)
    .slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: c.naslov,
        description: c.opis,
        image: `${SITE_URL}${c.slika.url}`,
        datePublished: c.objavljeno,
        dateModified: c.azurirano ?? c.objavljeno,
        author: { "@type": "Organization", name: "Aurelia", url: `${SITE_URL}/o-nama/` },
        publisher: {
          "@type": "Organization",
          name: "Aurelia",
          logo: { "@type": "ImageObject", url: `${SITE_URL}/logo-header.webp` },
        },
        mainEntityOfPage: url,
        inLanguage: "bs",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Početna", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog/` },
          { "@type": "ListItem", position: 3, name: c.naslov, item: url },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
            <li>
              <Link href="/" className="hover:text-primary hover:underline">
                Početna
              </Link>
            </li>
            <li aria-hidden="true">›</li>
            <li>
              <Link href="/blog/" className="hover:text-primary hover:underline">
                Blog
              </Link>
            </li>
            <li aria-hidden="true">›</li>
            <li aria-current="page" className="font-medium text-foreground">
              {c.naslov}
            </li>
          </ol>
        </nav>
      </div>

      <article className="pb-16 md:pb-24">
        <header className="mx-auto max-w-3xl px-4 pt-6 sm:px-6 md:pt-10">
          <p className="text-eyebrow text-primary">
            {c.kategorija}
            {c.status === "nacrt" && (
              <span className="ml-2 rounded-full bg-muted px-2 py-0.5 text-[10px] text-muted-foreground">
                Nacrt — vidljivo samo lokalno
              </span>
            )}
          </p>
          <h1 className="mt-3">{c.naslov}</h1>
          <p className="mt-5 text-sm text-muted-foreground">
            <time dateTime={c.objavljeno}>{formatDatum(c.objavljeno)}</time>
            {c.azurirano && (
              <>
                {" "}
                · ažurirano <time dateTime={c.azurirano}>{formatDatum(c.azurirano)}</time>
              </>
            )}{" "}
            · {c.minutaCitanja} min čitanja · Aurelia tim
          </p>
        </header>

        <div className="mx-auto mt-8 max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-2xl bg-muted">
            {/* eslint-disable-next-line @next/next/no-img-element -- LCP slika članka, isti obrazac kao hero na početnoj */}
            <img
              src={c.slika.url}
              srcSet={srcSetZa(c.slika.url)}
              sizes="(min-width: 1024px) 1024px, 100vw"
              alt={c.slika.alt}
              fetchPriority="high"
              className="aspect-[16/9] w-full object-cover"
            />
          </div>
        </div>

        <div className="mx-auto mt-10 max-w-3xl px-4 sm:px-6">
          <aside className="rounded-xl bg-muted/60 p-6 ring-1 ring-border">
            <p className="text-eyebrow text-primary">Ukratko</p>
            <p className="mt-2 text-base leading-relaxed text-foreground">{c.ukratko}</p>
          </aside>

          {c.poglavlja.length > 1 && (
            <nav aria-label="Sadržaj članka" className="mt-8 border-l-2 border-primary/40 pl-5">
              <p className="text-sm font-semibold text-foreground">U ovom članku</p>
              <ol className="mt-2 space-y-1.5 text-sm">
                {c.poglavlja.map((p) => (
                  <li key={p.id}>
                    <a href={`#${p.id}`} className="text-muted-foreground hover:text-primary">
                      {p.naslov}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          )}

          <div className="clanak mt-10">
            <Sadrzaj />
          </div>
        </div>

        {proizvodi.length > 0 && (
          <section className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2>Proizvodi iz članka</h2>
            <div className="mt-8 grid grid-cols-2 gap-6 md:grid-cols-4 md:gap-8">
              {proizvodi.map((p) => (
                <KarticaProizvoda key={p.slug} proizvod={p} />
              ))}
            </div>
          </section>
        )}

        {ostali.length > 0 && (
          <section className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2>Još iz bloga</h2>
            <ul className="mt-6 grid gap-4 md:grid-cols-3">
              {ostali.map((o) => (
                <li key={o.slug}>
                  <Link
                    href={`/blog/${o.slug}/`}
                    className="block rounded-xl bg-card p-5 ring-1 ring-border hover:ring-primary"
                  >
                    <span className="text-eyebrow text-primary">{o.kategorija}</span>
                    <span className="mt-1 block font-heading text-lg">{o.naslov}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </article>
    </>
  );
}
