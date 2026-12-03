"use client";

// Meta Pixel bazni kod (korisnik, 25.11.2026). Učitava se samo iz (prodavnica)/layout.tsx, isto kao
// GTM — /admin posjete ne ulaze u statistiku. Prvi PageView šalje init skripta; Next.js navigacija
// između stranica ne učitava stranicu ponovo, pa se PageView za svaku sljedeću rutu šalje ručno.

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

import { META_PIXEL_ID, pratiMeta } from "@/lib/meta-pixel";

/** Šalje jedan Meta događaj kad se komponenta prikaže (za server stranice, npr. ViewContent). */
export function MetaDogadjaj({
  dogadjaj,
  parametri,
}: {
  dogadjaj: string;
  parametri?: Record<string, unknown>;
}) {
  const poslano = useRef(false);
  useEffect(() => {
    if (poslano.current) return;
    poslano.current = true;
    pratiMeta(dogadjaj, parametri);
  }, [dogadjaj, parametri]);
  return null;
}

export function MetaPixel() {
  const putanja = usePathname();
  const prvaPutanja = useRef<string | null>(null);

  useEffect(() => {
    if (prvaPutanja.current === null) {
      prvaPutanja.current = putanja;
      return;
    }
    pratiMeta("PageView");
  }, [putanja]);

  return (
    <>
      {/* Brzina (03.12.2026): standardni Meta snippet podijeljen na dva dijela.
          1) Odmah: mali fbq red čekanja + init + PageView (bez ikakvog preuzimanja), pa svi
             događaji (PageView, ViewContent, AddToCart, Purchase…) odmah ulaze u red.
          2) fbevents.js (~200 KB) tek kad se stranica učita (lazyOnload) — obradi sve iz reda,
             isto kao kod standardnog snippeta, ali ne odgađa hero sliku (LCP). */}
      <Script id="meta-pixel" strategy="afterInteractive">
        {`!function(f){if(f.fbq)return;var n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
n.push=n;n.loaded=!0;n.version='2.0';n.queue=[]}(window);
fbq('init', '${META_PIXEL_ID}');
fbq('track', 'PageView');`}
      </Script>
      <Script
        id="meta-pixel-lib"
        strategy="lazyOnload"
        src="https://connect.facebook.net/en_US/fbevents.js"
      />
      <noscript>
        {/* eslint-disable-next-line @next/next/no-img-element -- standardni Meta noscript piksel */}
        <img
          height="1"
          width="1"
          style={{ display: "none" }}
          alt=""
          src={`https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1`}
        />
      </noscript>
    </>
  );
}
