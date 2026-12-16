/**
 * OG slike (1200×630 JPG) za dijeljenje linkova na Facebooku/Viberu/WhatsAppu (SEO audit 27.11.2026).
 * Šablon: fotografija lijevo, krem polje s Aurelia logom desno.
 *
 * Pokretanje (nakon dodavanja novog proizvoda ili promjene prve slike):
 *   npx tsx scripts/og-slike.ts
 *
 * Pravi: public/og/aurelia.jpg (zadana), public/og/kategorije/*.jpg, public/og/proizvodi/<slug>.jpg
 * i src/lib/og-slike.ts (spisak slugova koji imaju sliku — proizvod bez nje dobija zadanu).
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

import { PLACEHOLDER_IMAGE, PROIZVODI } from "../src/lib/products";

const ROOT = path.resolve(__dirname, "..");
const PUB = path.join(ROOT, "public");
const W = 1200;
const H = 630;
const FOTO_W = 760;
const LOGO_W = 320;
const POZADINA = { r: 250, g: 248, b: 242 }; // ista krem kao pozadina logo-full.webp

export const KATEGORIJE: Record<string, string> = {
  shop: "/images/products/bracna-1-hotel.webp",
  peskiri: "/images/products/peskiri-veliki.webp",
  carsafi: "/images/products/carsaf-na-gumu-pakovanje.webp",
  "jastuci-i-jorgani": "/images/products/jorgan-standard-1-bracni.webp",
};

async function napravi(izvor: string, izlaz: string) {
  const foto = await sharp(path.join(PUB, izvor))
    .resize(FOTO_W, H, { fit: "cover", position: "attention" })
    .toBuffer();
  // Samo znak + "AURELIA", bez slogana "Bedding & Towels / A softer everyday" (korisnik,
  // 28.11.2026 — isto kao logo u headeru sajta). U logo-full.webp (1000×864) natpis završava na
  // y≈604, slogan počinje na y≈667; logo-header.webp je premali (264 px) za OG.
  const logo = await sharp(path.join(PUB, "logo-full.webp"))
    .extract({ left: 0, top: 0, width: 1000, height: 625 })
    .resize(LOGO_W)
    .toBuffer();
  const logoH = (await sharp(logo).metadata()).height ?? 0;

  fs.mkdirSync(path.dirname(izlaz), { recursive: true });
  await sharp({ create: { width: W, height: H, channels: 3, background: POZADINA } })
    .composite([
      { input: foto, left: 0, top: 0 },
      { input: logo, left: FOTO_W + Math.round((W - FOTO_W - LOGO_W) / 2), top: Math.round((H - logoH) / 2) },
    ])
    .jpeg({ quality: 84, mozjpeg: true })
    .toFile(izlaz);
}

async function main() {
  await napravi("/images/hero/hero-cover.webp", path.join(PUB, "og", "aurelia.jpg"));

  for (const [ime, izvor] of Object.entries(KATEGORIJE)) {
    await napravi(izvor, path.join(PUB, "og", "kategorije", `${ime}.jpg`));
  }

  const saSlikom: string[] = [];
  for (const p of PROIZVODI) {
    const prva = p.slike.find((s) => s.url !== PLACEHOLDER_IMAGE);
    if (!prva) continue;
    await napravi(prva.url, path.join(PUB, "og", "proizvodi", `${p.slug}.jpg`));
    saSlikom.push(p.slug);
  }

  const manifest = `// GENERISANO skriptom scripts/og-slike.ts — ne uređivati ručno.
export const OG_PROIZVODI: ReadonlySet<string> = new Set(${JSON.stringify(saSlikom, null, 2)});
`;
  fs.writeFileSync(path.join(ROOT, "src", "lib", "og-slike.ts"), manifest);
  console.log(`OG slike: zadana + ${Object.keys(KATEGORIJE).length} kategorije + ${saSlikom.length} proizvoda`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
