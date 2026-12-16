// Jednokratno: početne nabavne cijene iz docs/cijene-aurelia.md (05.12.2026). Ne pregazi već
// unesene vrijednosti (create only). Pokretanje: npx tsx scripts/seed-nabavne.ts
import { PrismaClient } from "../src/generated/prisma";
import { kljucOpcije } from "../src/lib/nabavna";

const prisma = new PrismaClient();
const POCETNE: Record<string, number> = {
  // Stripe damast — trenutna roba (stara nabavna). Nova roba: 34,69 / 53,12 s PDV-om.
  "posteljina-od-damasta-uska-linija": 18,
  "posteljina-od-damasta-bracna": 41,
  "posteljina-od-damasta-glat-bracna": 64.8,
  [kljucOpcije("posteljina-od-damasta-glat-bracna", "Slifer 200×200 cm")]: 33.93,
  [kljucOpcije("posteljina-od-damasta-glat-bracna", "Jastučnica 50×70 cm")]: 6.3,
  "posteljina-od-damasta-glat-single": 42.75,
  [kljucOpcije("posteljina-od-damasta-glat-single", "Slifer 140×200 cm")]: 23.85,
  [kljucOpcije("posteljina-od-damasta-glat-single", "Jastučnica 50×70 cm")]: 6.3,
  "peskir-140x70": 11.35, // 65×130 Odiseja od 16.12.2026
  "peskir-85x45": 6.2, // 50×100 Odiseja od 16.12.2026
  "stopa-za-noge": 6,
  "carsaf-150x240": 12.96,
  "carsaf-220x240": 18.81,
  "carsaf-na-gumu-bracni-220x240": 14,
  // Jastuk Medico (14.12.2026): 6,55 / 8,65 bez PDV-a + 17% PDV.
  [kljucOpcije("jastuk-medico", "50×70 cm")]: 7.66,
  [kljucOpcije("jastuk-medico", "60×80 cm")]: 10.12,
  // Jastuk Exclusive (14.12.2026): 8,40 / 10,80 bez PDV-a + 17% PDV.
  [kljucOpcije("jastuk-exclusive", "50×70 cm")]: 9.83,
  [kljucOpcije("jastuk-exclusive", "60×80 cm")]: 12.64,
  // Jorgani (15.12.2026): cijena dobavljača + 17% PDV.
  [kljucOpcije("jorgan-light-100g", "140×200 cm")]: 19.11,
  [kljucOpcije("jorgan-light-100g", "200×200 cm")]: 26.68,
  [kljucOpcije("jorgan-standard-200g", "140×200 cm")]: 21.42,
  [kljucOpcije("jorgan-standard-200g", "200×200 cm")]: 31.37,
  // Izbačen iz kataloga, ali postoji u starim narudžbama (Word: čaršaf 240×260 = 19 KM).
  "carsaf-240x260": 19,
};

async function main() {
  for (const [kljuc, cijena] of Object.entries(POCETNE)) {
    const r = await prisma.nabavnaCijena.upsert({ where: { kljuc }, create: { kljuc, cijena }, update: {} });
    console.log(kljuc, Number(r.cijena));
  }
}
main().finally(() => prisma.$disconnect());
