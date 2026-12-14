import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { formatPrice } from "@/lib/format";
import { nabavnaProizvoda, redoviZaUredjivanje, ucitajNabavne } from "@/lib/nabavna";
import { getAllProducts } from "@/lib/products";

import { AdminNav } from "../admin-nav";
import { OdjaviSeDugme } from "../narudzbe/odjavi-se-dugme";
import { sacuvajNabavnu } from "./actions";

export const dynamic = "force-dynamic";

function Marza({ prodajna, nabavna }: { prodajna: number; nabavna: number | null }) {
  if (nabavna === null || nabavna <= 0) {
    return <span className="text-muted-foreground">—</span>;
  }
  const zarada = prodajna - nabavna;
  return (
    <span className={zarada < 0 ? "text-destructive" : "text-foreground"}>
      {formatPrice(zarada)} · {Math.round((zarada / nabavna) * 100)}%
    </span>
  );
}

export default async function AdminNabavnePage() {
  const mapa = await ucitajNabavne();
  const redovi = redoviZaUredjivanje();
  const setovi = getAllProducts().filter((p) => p.komponente && p.komponente.length > 0);

  return (
    <main className="min-h-screen bg-secondary">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="font-heading text-2xl font-medium text-foreground">Nabavne cijene</p>
            <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
              Nabavna po komadu, onako kako je stvarno plaćaš (s PDV-om ako ga plaćaš). Kad stigne
              roba po drugoj cijeni, promijeni je ovdje — vrijedi za nove narudžbe, stare zadržavaju
              nabavnu iz dana kupovine.
            </p>
          </div>
          <OdjaviSeDugme />
        </div>

        <div className="mt-6">
          <AdminNav aktivno="nabavne" />
        </div>

        <div className="mt-6 divide-y divide-border rounded-xl bg-card ring-1 ring-border">
          {redovi.map((r) => {
            const nabavna = mapa.get(r.kljuc) ?? null;
            return (
              <div
                key={r.kljuc}
                className="flex flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0">
                  <p className="text-sm text-foreground">{r.naziv}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    Prodajna {formatPrice(r.prodajna)} · Zarada{" "}
                    <Marza prodajna={r.prodajna} nabavna={nabavna} />
                  </p>
                </div>
                <form action={sacuvajNabavnu} className="flex shrink-0 items-center gap-2">
                  <input type="hidden" name="kljuc" value={r.kljuc} />
                  <Input
                    type="text"
                    inputMode="decimal"
                    name="cijena"
                    defaultValue={nabavna === null ? "" : nabavna.toFixed(2).replace(".", ",")}
                    placeholder="npr. 34,69"
                    className="h-9 w-28 text-right"
                    aria-label={`Nabavna za ${r.naziv}`}
                  />
                  <span className="text-sm text-muted-foreground">KM</span>
                  <Button type="submit" variant="outline" size="sm">
                    Sačuvaj
                  </Button>
                </form>
              </div>
            );
          })}
        </div>

        <p className="mt-10 font-heading text-lg font-medium text-foreground">Setovi</p>
        <p className="mt-1 text-sm text-muted-foreground">
          Nabavna seta se računa sama iz komada od kojih je sastavljen.
        </p>
        <div className="mt-3 divide-y divide-border rounded-xl bg-card ring-1 ring-border">
          {setovi.map((p) => {
            const nabavna = nabavnaProizvoda(p, mapa);
            return (
              <div key={p.slug} className="px-4 py-3">
                <p className="text-sm text-foreground">{p.naziv}</p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  Prodajna {formatPrice(p.cijena)} · Nabavna{" "}
                  {nabavna === null ? "— (fali nabavna nekog komada)" : formatPrice(nabavna)} ·
                  Zarada <Marza prodajna={p.cijena} nabavna={nabavna} />
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
}
