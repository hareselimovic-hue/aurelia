// Objavljeno 28.11.2026 — /aurelia-blog. Činjenice o proizvodima: src/lib/products.ts.
// Opšte (za nas, ne u tekstu): uobičajene mjere kreveta 80/90×190/200 i 140/160/180×200 —
// biznis.kurir.rs/novcanik/10107120 i oglasi prodavaca; proizvođači različito označavaju
// dimenziju (proizvoda ili kreveta) — action.com Comfibeds; jastučnice i 70×80 kod drugih
// proizvođača — mimovrste.com shumee; visina dušeka kod čaršafa na gumu — wayfair.com, saatva.com.
// Zamjena 14 dana: src/app/(prodavnica)/reklamacije-i-povrat/page.tsx.
import Link from "next/link";

import type { ClanakMeta } from "@/lib/blog";

export const clanak: ClanakMeta = {
  slug: "dimenzije-posteljine",
  naslov: "Dimenzije posteljine: koja za koji krevet",
  metaNaslov: "Dimenzije posteljine — tabela za Single i bračni krevet",
  opis: "Dimenzije posteljine za Single krevet 90×200 i bračni 160×200: Slifer, čaršaf i jastučnice u jednoj tabeli. Kako izmjeriti krevet prije kupovine.",
  ukratko:
    "Za Single krevet 90×200 cm uzmite Slifer 140×200 cm, ravni čaršaf 150×240 cm i jastučnicu 50×70 cm. Za bračni krevet 160×200 cm uzmite Slifer 200×200 cm, ravni čaršaf 220×240 cm ili čaršaf na gumu 220×240 cm i dvije jastučnice 50×70 cm. Slifer se uvijek bira po dimenziji popluna.",
  kategorija: "Vodič",
  objavljeno: "2026-11-28",
  minutaCitanja: 5,
  slika: {
    url: "/images/products/glat-bracna-1-hotel.webp",
    alt: "Bračni krevet s bijelom posteljinom od glatkog damasta i dva jastuka",
  },
  poglavlja: [
    { id: "tabela", naslov: "Tabela dimenzija posteljine" },
    { id: "kako-izmjeriti", naslov: "Kako izmjeriti krevet prije kupovine" },
    { id: "slifer", naslov: "Koji Slifer: dimenzija popluna, ne kreveta" },
    { id: "carsaf", naslov: "Dimenzije čaršafa: ravni ili na gumu" },
    { id: "jastucnice", naslov: "Jastučnice" },
  ],
  proizvodi: [
    "posteljina-od-damasta-glat-bracna",
    "posteljina-od-damasta-glat-single",
    "carsaf-220x240",
    "carsaf-na-gumu-bracni-220x240",
  ],
  status: "objavljeno",
};

export function Sadrzaj() {
  return (
    <>
      <p>
        Dimenzije posteljine najčešće zbune baš kad se kupuje online. Na pakovanju piše 200×200, a
        krevet je 160×200. Da li to odgovara? Odgovara, jer se posteljina ne mjeri samo po krevetu.
        Svaki dio ima svoju mjeru: Slifer se bira po poplunu, čaršaf po dušeku, a jastučnica po
        jastuku.
      </p>
      <p>
        U nastavku je tabela za dva najčešća kreveta, Single 90×200 cm i bračni 160×200 cm, i
        objašnjenje kako izmjeriti svoj krevet prije narudžbe. Na kraju su odgovori na pitanja koja
        se najčešće postavljaju.
      </p>

      <h2 id="tabela">Tabela dimenzija posteljine</h2>
      <p>
        Za Single krevet 90×200 cm treba Slifer 140×200 cm, ravni čaršaf 150×240 cm i jedna
        jastučnica 50×70 cm. Za bračni krevet 160×200 cm treba Slifer 200×200 cm, ravni čaršaf
        220×240 cm ili čaršaf na gumu 220×240 cm i dvije jastučnice 50×70 cm.
      </p>
      <table>
        <thead>
          <tr>
            <th scope="col">Krevet</th>
            <th scope="col">Slifer</th>
            <th scope="col">Ravni čaršaf</th>
            <th scope="col">Čaršaf na gumu</th>
            <th scope="col">Jastučnice</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Single 90×200 cm</td>
            <td>140×200 cm</td>
            <td>150×240 cm</td>
            <td>—</td>
            <td>1 × 50×70 cm</td>
          </tr>
          <tr>
            <td>Bračni 160×200 cm</td>
            <td>200×200 cm</td>
            <td>220×240 cm</td>
            <td>220×240 cm</td>
            <td>2 × 50×70 cm</td>
          </tr>
        </tbody>
      </table>
      <p>
        Ovo su dimenzije iz naše ponude. Gotovi setovi su složeni upravo po ovoj tabeli:{" "}
        <Link href="/shop/posteljina-od-damasta-glat-single/">
          Posteljina od damasta glat — Single
        </Link>{" "}
        sadrži Slifer, čaršaf i jastučnicu za krevet 90×200 cm, a{" "}
        <Link href="/shop/posteljina-od-damasta-glat-bracna/">
          Posteljina od damasta glat — bračna
        </Link>{" "}
        sve što treba za krevet 160×200 cm.
      </p>

      <h3>Kreveti širine 140 i 180 cm</h3>
      <p>
        Bračni kreveti se prave i u širinama 140 i 180 cm, uz dužinu od 200 cm. Za njih ne postoji
        jedan odgovor, jer sve zavisi od popluna i visine dušeka. Slifer birajte po dimenziji
        popluna. Za čaršaf izmjerite dušek kako je opisano ispod, pa uporedite s mjerama iz tabele.
      </p>

      <h2 id="kako-izmjeriti">Kako izmjeriti krevet prije kupovine</h2>
      <p>
        Prije narudžbe izmjerite tri stvari: dušek, poplun i jastuk. Mjerite metrom, ne po sjećanju,
        i zapišite mjere u centimetrima. Tako ćete odmah naručiti pravu dimenziju.
      </p>
      <ul>
        <li>
          <strong>Dušek:</strong> širina, dužina i visina. Ako imate nadmadrac, mjerite visinu
          zajedno s njim.
        </li>
        <li>
          <strong>Poplun:</strong> širina i dužina. Mjera je najčešće napisana na etiketi.
        </li>
        <li>
          <strong>Jastuk:</strong> širina i dužina, mjereno po ravnom jastuku.
        </li>
      </ul>
      <p>
        Pazite i na oznake na pakovanju. Proizvođači ih ne pišu isto: negdje je to mjera samog
        proizvoda, a negdje mjera kreveta za koji je namijenjen. Kod nas su sve dimenzije mjere
        samog proizvoda, a uz glat setove i čaršafe piše i za koji su krevet.
      </p>

      <h2 id="slifer">Koji Slifer: dimenzija popluna, ne kreveta</h2>
      <p>
        Slifer je navlaka za poplun, pa mora odgovarati poplunu, a ne krevetu. Naš Single Slifer je
        140×200 cm, a bračni 200×200 cm. Ako vaš poplun ima jednu od te dvije mjere, Slifer će ga
        tačno obuhvatiti.
      </p>
      <p>
        Single Slifer je širi od samog kreveta od 90 cm. Zato poplun ostaje pokriven i kad visi
        preko ivica kreveta. Slifer u hotelskoj liniji ima preklop umjesto dugmadi ili
        rajsferšlusa, pa se poplun ubacuje brzo i ne izvlači se tokom noći.
      </p>
      <p>
        Ako birate između dvije linije, uzorak je jedina razlika u izgledu.{" "}
        <Link href="/shop/posteljina-od-damasta-bracna/">
          Posteljina od damasta — bračna
        </Link>{" "}
        ima žakardni uzorak utkan u tkaninu, a glat linija je glatka i bez uzorka. Dimenzije
        Slifera su u obje linije iste.
      </p>

      <h2 id="carsaf">Dimenzije čaršafa: ravni ili na gumu</h2>
      <p>
        Ravni čaršaf mora biti veći od dušeka, da se krajevi uvuku ispod sa svih strana. Zato je za
        Single krevet 90×200 cm čaršaf 150×240 cm, a za bračni 160×200 cm čaršaf 220×240 cm.
        Višak platna ide preko visine dušeka i ispod njega.
      </p>
      <p>
        Čaršaf na gumu ima elastičan rub koji obuhvati uglove dušeka. Ne mora se uvlačiti, pa se
        brže namješta i ne pomjera se tokom noći. Naš{" "}
        <Link href="/shop/carsaf-na-gumu-bracni-220x240/">čaršaf na gumu 220×240 cm</Link>{" "}
        namijenjen je bračnim dušecima do oko 200 cm širine. Elastika daje nekoliko centimetara
        prostora i za deblje dušeke.
      </p>
      <p>
        Kod čaršafa na gumu visina dušeka je bitnija nego kod ravnog. Ako je dušek s nadmadracem
        visok, provjerite visinu prije kupovine. Ravni čaršaf je tu fleksibilniji, jer viši dušek
        samo potroši više platna sa strane. Ako vam treba samo čaršaf, i{" "}
        <Link href="/shop/carsaf-220x240/">čaršaf 220×240 cm</Link> i{" "}
        <Link href="/shop/carsaf-150x240/">čaršaf 150×240 cm</Link> prodaju se i zasebno. Svi
        čaršafi su na stranici <Link href="/shop/carsafi/">Čaršafi</Link>.
      </p>

      <h2 id="jastucnice">Jastučnice</h2>
      <p>
        Sve naše jastučnice su 50×70 cm. Single set ima jednu jastučnicu, a bračni dvije. Prije
        kupovine izmjerite jastuk, jer kod drugih proizvođača postoje i druge mjere, na primjer
        70×80 cm.
      </p>
      <p>
        U glat setovima jastučnica se može kupiti i pojedinačno. To je praktično kad vam treba
        rezervna ili kad na krevetu držite više jastuka.
      </p>

      <h2 id="cesta-pitanja">Česta pitanja</h2>
      <details>
        <summary>Koja posteljina ide na bračni krevet 160×200?</summary>
        <p>
          Slifer 200×200 cm i dvije jastučnice 50×70 cm. Uz to ravni čaršaf 220×240 cm ili
          čaršaf na gumu 220×240 cm. Slifer provjerite i po poplunu: mora biti 200×200 cm.
        </p>
      </details>
      <details>
        <summary>Zašto je Slifer za Single krevet širi od kreveta?</summary>
        <p>
          Zato što se Slifer bira po poplunu, a ne po krevetu. Single Slifer 140×200 cm odgovara
          poplunu te mjere. Poplun je širi od kreveta od 90 cm, pa ostaje pokriven i preko ivica.
        </p>
      </details>
      <details>
        <summary>Šta je bolje, ravni čaršaf ili čaršaf na gumu?</summary>
        <p>
          Zavisi šta vam je važnije. Ravni čaršaf daje zategnut, hotelski izgled i odgovara
          dušecima različite visine. Čaršaf na gumu se brže namješta i ne pomjera se tokom noći.
        </p>
      </details>
      <details>
        <summary>Šta ako pogriješim dimenziju?</summary>
        <p>
          Javite nam se u roku od 14 dana od prijema paketa. Proizvod mora biti nekorišten, neopran
          i u originalnom pakovanju. Dogovorit ćemo zamjenu za drugu dimenziju ili povrat. Detalji su
          na stranici <Link href="/reklamacije-i-povrat/">Reklamacije i povrat</Link>.
        </p>
      </details>

      <h2 id="zakljucak">Zaključak</h2>
      <p>
        Dimenzije posteljine se biraju po tri mjere: Slifer po poplunu, čaršaf po dušeku i
        jastučnica po jastuku. Za Single krevet 90×200 cm to je 140×200, 150×240 i 50×70 cm, a za
        bračni 160×200 cm 200×200, 220×240 i dvije jastučnice 50×70 cm. Ako želite sve na jednom
        mjestu, pogledajte gotove setove na stranici{" "}
        <Link href="/shop/">posteljina od pamučnog damasta</Link>.
      </p>
    </>
  );
}
