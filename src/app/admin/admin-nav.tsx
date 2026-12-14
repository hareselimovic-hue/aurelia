import Link from "next/link";

import { cn } from "@/lib/utils";

// Dijeljeni tab nav između admin stranica (korisnik, 10.10.2026 — dodana /admin/zaliha/ uz
// postojeću /admin/narudzbe/; "Dashboard" dodat isti dan kao PRVI tab i primarna /admin/ stranica
// — korisnik eksplicitno: "dashboard bude prva stranica... primarni link"). Server komponenta
// (nema potrebe za client state) — aktivna stranica se prosljeđuje kao prop umjesto usePathname,
// isti obrazac kao hrefZaFilter u narudzbe/page.tsx (eksplicitno, ne magija).
const TABOVI = [
  { kljuc: "dashboard", naziv: "Dashboard", href: "/admin/" },
  { kljuc: "narudzbe", naziv: "Narudžbe", href: "/admin/narudzbe/" },
  { kljuc: "zaliha", naziv: "Zaliha", href: "/admin/zaliha/" },
  { kljuc: "nabavne", naziv: "Nabavne cijene", href: "/admin/nabavne/" },
  {
    kljuc: "nagradna-igra",
    naziv: "Nagradna igra",
    href: "/admin/nagradna-igra/",
  },
  { kljuc: "recenzije", naziv: "Recenzije", href: "/admin/recenzije/" },
] as const;

export function AdminNav({
  aktivno,
}: {
  aktivno: (typeof TABOVI)[number]["kljuc"];
}) {
  return (
    <nav className="flex gap-1 overflow-x-auto whitespace-nowrap border-b border-border">
      {TABOVI.map((tab) => (
        <Link
          key={tab.kljuc}
          href={tab.href}
          className={cn(
            "border-b-2 px-3 py-2 text-sm font-medium transition-colors",
            tab.kljuc === aktivno
              ? "border-primary text-foreground"
              : "border-transparent text-muted-foreground hover:text-foreground",
          )}
        >
          {tab.naziv}
        </Link>
      ))}
    </nav>
  );
}
