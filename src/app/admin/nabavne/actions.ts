"use server";

import { revalidatePath } from "next/cache";

import { prisma } from "@/lib/prisma";

// Zaštita dolazi iz middleware-a (src/middleware.ts pokriva cijeli /admin prefiks).
// Prazno polje = briše nabavnu (proizvod onda nema zaradu dok se ne unese).
export async function sacuvajNabavnu(formData: FormData) {
  const kljuc = formData.get("kljuc");
  const raw = formData.get("cijena");
  if (typeof kljuc !== "string" || !kljuc || typeof raw !== "string") return;

  const tekst = raw.trim().replace(",", ".");
  if (tekst === "") {
    await prisma.nabavnaCijena.deleteMany({ where: { kljuc } });
  } else {
    const cijena = Number(tekst);
    if (!Number.isFinite(cijena) || cijena < 0) return;
    const zaokruzeno = Math.round(cijena * 100) / 100;
    await prisma.nabavnaCijena.upsert({
      where: { kljuc },
      create: { kljuc, cijena: zaokruzeno },
      update: { cijena: zaokruzeno },
    });
  }

  revalidatePath("/admin/nabavne");
  revalidatePath("/admin/narudzbe");
}
