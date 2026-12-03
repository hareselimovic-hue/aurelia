import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // CLAUDE_aurelia.md §2: "trailing slash konzistentno kroz cijeli sajt" — svi interni linkovi
  // (nav, breadcrumb, canonical) već koriste trailing slash, pa Next.js mora i generisati/zahtijevati isto.
  trailingSlash: true,
  // Prisma klijent ima dinamičke fs pozive (traži query engine binarni fajl) koje bundler ne može
  // statički analizirati — bez ovoga Turbopack "prati" i pakuje CIJEL projekat (uključivo public/
  // folder sa svim slikama) u svaku serverless funkciju koja uvozi Prisma, umjesto da tretira paket
  // kao običnu Node.js zavisnost razrješenu u runtime-u (23.08.2026, upozorenje pri prvom buildu
  // nakon dodavanja baze).
  serverExternalPackages: ["@prisma/client"],
  // Keš za slike (brzina 03.12.2026, PageSpeed "Use efficient cache lifetimes"): Vercel zadano
  // šalje max-age=0, pa preglednik provjerava svaku sliku pri svakoj posjeti. 7 dana + SWR.
  // VAŽNO: zamijenjena slika s ISTIM imenom kod povratnika može ostati stara do 7 dana — za novu
  // fotografiju koristiti novo ime fajla.
  async headers() {
    const kes = [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" }];
    return [
      { source: "/images/:path*", headers: kes },
      { source: "/og/:path*", headers: kes },
      { source: "/logo-:ime.webp", headers: kes },
    ];
  },
  // "standalone" izlaz — samodovoljan build (minimalan node_modules + server.js) namijenjen
  // pokretanju na pravom Node.js serveru (cPanel "Setup Node.js App" / Passenger, isto tako i
  // Railway/Docker). Bez ovoga bi trebao pun `next start` sa cijelim dev node_modules na serveru.
  //
  // NAMJERNO uslovno: Vercel ima SOPSTVENI build/deploy mehanizam koji ne očekuje standalone izlaz
  // — kad je output:"standalone" postavljen, Vercel-ov "onBuildComplete" korak puca sa
  // "ENOENT .next/next-server.js.nft.json" (23.08.2026, prvi deployment pokušaj). `process.env.VERCEL`
  // je uvijek "1" tokom Vercel builda, pa se standalone primjenjuje samo van Vercela (cPanel/Docker).
  ...(process.env.VERCEL ? {} : { output: "standalone" as const }),
};

export default nextConfig;
