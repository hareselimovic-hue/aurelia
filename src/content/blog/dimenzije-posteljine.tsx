// NACRT (28.11.2026) — probni članak za pregled izgleda bloga. Podaci samo iz kataloga
// (src/lib/products.ts) i standardnih mjera kreveta; čeka pregled korisnika prije objave.
import Link from "next/link";

import type { ClanakMeta } from "@/lib/blog";

export const clanak: ClanakMeta = {
  slug: "dimenzije-posteljine",
  naslov: "Dimenzije posteljine: koja za koji krevet",
  metaNaslov: "Dimenzije posteljine — koja za Single, a koja za bračni krevet",
  opis: "Koja posteljina i koji čaršaf za Single krevet 90×200, a koji za bračni 160×200. Tabela dimenzija za Slifer, čaršaf i jastučnicu na jednom mjestu.",
  ukratko:
    "Za Single krevet 90×200 cm uzmite Slifer 140×200 cm, ravni čaršaf 150×240 cm i jastučnicu 50×70 cm. Za bračni krevet 160×200 cm uzmite Slifer 200×200 cm, ravni čaršaf 220×240 cm (ili čaršaf na gumu 220×240 cm) i dvije jastučnice 50×70 cm.",
  kategorija: "Vodič",
  objavljeno: "2026-12-01",
  minutaCitanja: 4,
  slika: {
    url: "/images/products/glat-bracna-1-hotel.webp",
    alt: "Bračni krevet s bijelom posteljinom od glatkog damasta",
  },
  poglavlja: [
    { id: "tabela", naslov: "Tabela dimenzija" },
    { id: "slifer", naslov: "Slifer se bira po poplunu" },
    { id: "carsaf", naslov: "Ravni čaršaf ili čaršaf na gumu" },
    { id: "jastucnice", naslov: "Jastučnice" },
  ],
  proizvodi: [
    "posteljina-od-damasta-glat-bracna",
    "posteljina-od-damasta-glat-single",
    "carsaf-220x240",
    "carsaf-na-gumu-bracni-220x240",
  ],
  status: "nacrt",
};

export function Sadrzaj() {
  return (
    <>
      <p>
        Posteljina se kupuje po krevetu, ali se mjeri po tri stvari: poplunu, dušeku i jastuku.
        Slifer mora odgovarati poplunu, čaršaf dušeku, a jastučnica jastuku. Ispod su dimenzije
        za dva najčešća kreveta i šta od naše ponude ide uz koji.
      </p>

      <h2 id="tabela">Tabela dimenzija</h2>
      <table>
        <thead>
          <tr>
            <th scope="col">Krevet</th>
            <th scope="col">Slifer</th>
            <th scope="col">Ravni čaršaf</th>
            <th scope="col">Čaršaf na gumu</th>
            <th scope="col">Jastučnica</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Single 90×200 cm</td>
            <td>140×200 cm</td>
            <td>150×240 cm</td>
            <td>—</td>
            <td>50×70 cm (1 kom)</td>
          </tr>
          <tr>
            <td>Bračni 160×200 cm</td>
            <td>200×200 cm</td>
            <td>220×240 cm</td>
            <td>220×240 cm</td>
            <td>50×70 cm (2 kom)</td>
          </tr>
        </tbody>
      </table>

      <h2 id="slifer">Slifer se bira po poplunu</h2>
      <p>
        Slifer (navlaka za poplun) treba da odgovara dimenziji popluna, ne kreveta. Prije kupovine
        pogledajte etiketu na poplunu. Naš Single Slifer je 140×200 cm, a bračni 200×200 cm, pa
        provjerite da vaš poplun ima tu dimenziju.
      </p>
      <p>
        Oba seta iz hotelske linije imaju Slifer s preklopom, bez dugmadi:{" "}
        <Link href="/shop/posteljina-od-damasta-glat-single/">
          Posteljina od damasta glat — Single
        </Link>{" "}
        i{" "}
        <Link href="/shop/posteljina-od-damasta-glat-bracna/">
          Posteljina od damasta glat — bračna
        </Link>
        .
      </p>

      <h2 id="carsaf">Ravni čaršaf ili čaršaf na gumu</h2>
      <p>
        Ravni čaršaf mora biti dovoljno veći od dušeka da se krajevi uvuku ispod sa svih strana.
        Zato je za Single krevet 90×200 cm čaršaf 150×240 cm, a za bračni 160×200 cm čaršaf
        220×240 cm.
      </p>
      <p>
        Čaršaf na gumu ima elastičan rub koji obuhvati uglove dušeka. Naš{" "}
        <Link href="/shop/carsaf-na-gumu-bracni-220x240/">čaršaf na gumu 220×240 cm</Link> je
        namijenjen bračnim dušecima do oko 200 cm širine.
      </p>

      <h2 id="jastucnice">Jastučnice</h2>
      <p>
        Sve naše jastučnice su 50×70 cm. Single set ima jednu, bračni dvije. Ako vam treba
        rezervna, jastučnica se u glat setovima može kupiti i pojedinačno.
      </p>
    </>
  );
}
