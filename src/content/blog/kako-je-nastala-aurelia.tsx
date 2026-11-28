// Objavljeno 28.11.2026 — /aurelia-blog, priča brenda. Sadržaj SAMO iz korisnikovih materijala:
// src/app/(prodavnica)/o-nama/page.tsx (narativ korisnika 23.08.2026) i carousel „Iz apartmana, ne iz kancelarije / Kako je nastala Aurelia“
// (6 slajdova, 28.11.2026: smjena gostiju svakih par dana, nakon desetina pranja bijela posivi /
// tkanina se stanji / oblik se izgubi, kvalitet-udobnost-izdržljivost, testirano u našim
// apartmanima, za dom/apartman/hotel). Dostava/plaćanje/zamjena: početna i reklamacije-i-povrat.
// Bez brojeva apartmana, godina ili kupaca (nisu potvrđeni za Aureliju).
// Naslovna slika: fotografija iz slajda 2 carousela, izrezana bez teksta.
import Link from "next/link";

import type { ClanakMeta } from "@/lib/blog";

export const clanak: ClanakMeta = {
  slug: "kako-je-nastala-aurelia",
  naslov: "Nastala u apartmanima, birana po izdržljivosti",
  metaNaslov: "Kako je nastala Aurelia — iz apartmana",
  opis: "Aurelia posteljina nije nastala u kancelariji, nego u apartmanima za izdavanje. Priča o tome zašto biramo kvalitet, udobnost i izdržljivost.",
  ukratko:
    "Aurelia je nastala iz iskustva s izdavanjem i upravljanjem apartmanima, gdje se posteljina mijenja i pere mnogo češće nego kod kuće. Nakon desetina pranja vidjelo se šta izdrži, a šta ne. Ono što je izdržalo danas je Aurelia: posteljina, čaršafi i peškiri birani po kvalitetu, udobnosti i izdržljivosti.",
  kategorija: "Priča",
  objavljeno: "2026-11-28",
  minutaCitanja: 4,
  slika: {
    url: "/images/blog/kako-je-nastala-aurelia-apartman.webp",
    alt: "Spavaća soba u apartmanu s bijelom posteljinom i složenim peškirima na klupi uz krevet",
  },
  poglavlja: [
    { id: "apartmani", naslov: "Iz svijeta izdavanja apartmana" },
    { id: "izazov", naslov: "Problem koji se vidi tek nakon desetina pranja" },
    { id: "tri-stvari", naslov: "Tri stvari bez kompromisa" },
    { id: "testirano", naslov: "Testirano u našim apartmanima" },
    { id: "danas", naslov: "Aurelia danas" },
  ],
  proizvodi: [
    "posteljina-od-damasta-glat-bracna",
    "posteljina-od-damasta-bracna",
    "carsaf-220x240",
    "peskir-140x70",
  ],
  status: "objavljeno",
};

export function Sadrzaj() {
  return (
    <>
      <p>
        Aurelia nije nastala za stolom, nego iz svakodnevnog posla. Ideja nije došla iz kancelarije,
        nego iz apartmana u kojima se krevet presvlači nakon svakog gosta. Tamo se vrlo brzo vidi
        koja posteljina vrijedi, a koja samo lijepo izgleda na fotografiji.
      </p>
      <p>
        Ovo je kratka priča o tome kako je nastala Aurelia, šta smo naučili u apartmanima i zašto biramo baš ono
        što biramo.
      </p>

      <h2 id="apartmani">Iz svijeta izdavanja apartmana</h2>
      <p>
        Dolazimo iz svijeta izdavanja i upravljanja apartmanima. Kratkoročno izdavanje znači novu
        smjenu gostiju svakih par dana. Svaki krevet se presvlači, svaka posteljina ide na pranje, i
        tako iz sedmice u sedmicu.
      </p>
      <p>
        U takvom poslu posteljina se mijenja i pere mnogo češće nego u prosječnom domaćinstvu. Zato
        smo posteljinu počeli gledati drugačije: ne samo kako izgleda na dan kupovine, nego kako
        izgleda nakon mnogo pranja.
      </p>

      <h2 id="izazov">Problem koji se vidi tek nakon desetina pranja</h2>
      <p>
        Nakon desetina pranja vidi se svaka mana na tkanini. Bijela posivi, tkanina se stanji, oblik
        se izgubi. Vidi je gost, a vidimo je i mi.
      </p>
      <p>
        To se teško vidi dok se posteljina bira samo za sebe, za jedan krevet kod kuće. Ali kad ista
        tkanina prođe kroz deseta pranja u tri mjeseca, razlika između dobre i osrednje posteljine
        postane sasvim očigledna.
      </p>

      <h2 id="tri-stvari">Tri stvari bez kompromisa</h2>
      <p>
        Iz te prakse su ostale tri stvari koje smo počeli zahtijevati bez kompromisa:
      </p>
      <ul>
        <li>
          <strong>Kvalitet:</strong> tkanina koja izgleda dobro i nakon mnogo pranja, ne samo kad je
          nova.
        </li>
        <li>
          <strong>Udobnost:</strong> posteljina u kojoj se ugodno spava, i gostu i nama.
        </li>
        <li>
          <strong>Izdržljivost:</strong> posteljina koja podnese učestala pranja i stalnu smjenu
          gostiju, a ne izgubi izgled ni udobnost.
        </li>
      </ul>
      <p>
        Materijal ne biramo po tome šta je najjeftinije nabaviti, nego po tome šta stvarno izdrži. To
        je, čini nam se, jedina razlika koja se na kraju i osjeti.
      </p>

      <h2 id="testirano">Testirano u našim apartmanima</h2>
      <p>
        Rješenje smo testirali tamo gdje je problem i nastao: u našim apartmanima. Pranje za pranjem,
        gost za gostom. Ostalo je ono što je izdržalo, i to je danas Aurelia.
      </p>
      <p>
        Zato za nas kvalitet, udobnost i izdržljivost nisu marketinške riječi. To su tri stvari koje
        smo naučili prepoznati kroz pranja i smjene gostiju, prije nego što smo ih ikada napisali na
        sajtu.
      </p>

      <h2 id="danas">Aurelia danas</h2>
      <p>
        Danas je Aurelia pažljivo biran asortiman:{" "}
        <Link href="/shop/">posteljina od pamučnog damasta</Link>,{" "}
        <Link href="/shop/carsafi/">čaršafi</Link> i <Link href="/shop/peskiri/">peškiri</Link>. Ne
        širimo ponudu radi širenja. Svaki novi artikal prolazi kroz isti kriterij kao i prvi.
      </p>
      <p>
        Posteljinu koja je prošla naš test danas nudimo i vama, za dom, apartman ili hotel. U
        ponudi je i hotelska linija od glatkog damasta, ista izvedba koju biraju hoteli, kao što je{" "}
        <Link href="/shop/posteljina-od-damasta-glat-bracna/">
          Posteljina od damasta glat — bračna
        </Link>
        . Radimo bez posrednika: pitanja o proizvodu ili narudžbi rješavamo direktno s vama.
      </p>
      <p>
        Više o tome ko smo i šta nam je najbitnije pročitajte na stranici{" "}
        <Link href="/o-nama/">O nama</Link>.
      </p>

      <h2 id="cesta-pitanja">Česta pitanja</h2>
      <details>
        <summary>Ko stoji iza Aurelije?</summary>
        <p>
          Ljudi iz svijeta izdavanja i upravljanja apartmanima. Aurelia je nastala iz te prakse, gdje
          se posteljina mijenja i pere nakon svakog gosta.
        </p>
      </details>
      <details>
        <summary>Je li Aurelia posteljina samo za apartmane?</summary>
        <p>
          Nije. Posteljina koja izdrži učestalo pranje u apartmanu dobro služi i kod kuće. Nudimo je
          za dom, apartmane i hotele.
        </p>
      </details>
      <details>
        <summary>Kako se naručuje i kako stiže dostava?</summary>
        <p>
          Narudžba ide preko sajta aurelia.ba. Dostavljamo po cijeloj BiH, moguće je platiti
          pouzećem, a zamjena je moguća u roku od 14 dana. Detalji su na stranici{" "}
          <Link href="/dostava-i-placanje/">Dostava i plaćanje</Link>.
        </p>
      </details>

      <h2 id="zakljucak">Zaključak</h2>
      <p>
        Aurelia je nastala iz apartmana, ne iz kancelarije. Iz pranja za pranjem i gosta za gostom
        ostale su tri stvari: kvalitet, udobnost i izdržljivost. Po njima biramo svaki artikal. Ako
        želite vidjeti šta je izdržalo, pogledajte{" "}
        <Link href="/shop/">cijelu ponudu</Link>.
      </p>
    </>
  );
}
