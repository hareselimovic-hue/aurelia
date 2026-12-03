/**
 * Manje verzije slika za responsive <img srcSet> (brzina, 03.12.2026 — PageSpeed: slike 1600 px
 * prikazane kao kartice od ~180–400 px, "Improve image delivery" ~330 KiB).
 *
 * Pokretanje nakon dodavanja/zamjene slike u public/images/{products,hero,blog}/:
 *   npx tsx scripts/slike-varijante.ts
 *
 * Za svaku <ime>.webp pravi <ime>-480w.webp, -800w.webp, -1200w.webp (samo širine manje od
 * originala) i upisuje spisak u src/lib/slike-varijante.ts. Original ostaje netaknut (galerija/zoom).
 * Slika bez varijanti radi kao i prije — srcSetZa() tada vraća undefined.
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve(__dirname, "..");
const PUB = path.join(ROOT, "public");
const FOLDERI = ["images/products", "images/hero", "images/blog"];
const SIRINE = [480, 800, 1200];
const VARIJANTA = /-\d+w\.webp$/;

async function main() {
  const spisak: Record<string, { sirine: number[]; original: number }> = {};
  let napravljeno = 0;

  for (const folder of FOLDERI) {
    const dir = path.join(PUB, folder);
    if (!fs.existsSync(dir)) continue;
    for (const ime of fs.readdirSync(dir).sort()) {
      if (!ime.endsWith(".webp") || VARIJANTA.test(ime)) continue;
      const izvor = path.join(dir, ime);
      const { width } = await sharp(izvor).metadata();
      if (!width) continue;
      const sirine = SIRINE.filter((s) => s < width);
      for (const s of sirine) {
        const izlaz = path.join(dir, ime.replace(/\.webp$/, `-${s}w.webp`));
        // Preskoči ako je varijanta novija od originala (ponovno pokretanje je brzo).
        if (fs.existsSync(izlaz) && fs.statSync(izlaz).mtimeMs >= fs.statSync(izvor).mtimeMs) continue;
        await sharp(izvor).resize(s).webp({ quality: 78 }).toFile(izlaz);
        napravljeno++;
      }
      if (sirine.length) spisak[`/${folder}/${ime}`] = { sirine, original: width };
    }
  }

  const manifest = `// GENERISANO skriptom scripts/slike-varijante.ts — ne uređivati ručno.
export const VARIJANTE: Record<string, { sirine: number[]; original: number }> = ${JSON.stringify(spisak, null, 2)};
`;
  fs.writeFileSync(path.join(ROOT, "src", "lib", "slike-varijante.ts"), manifest);
  console.log(`Slike: ${Object.keys(spisak).length} s varijantama, novih fajlova: ${napravljeno}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
