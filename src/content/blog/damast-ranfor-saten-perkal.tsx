// Objavljeno 28.11.2026 — /aurelia-blog. Konkurencija: za „razlika damast ranfor saten“ u regiji
// samo oglasi, nijedan članak koji objašnjava (28.11.2026).
// Činjenice o našim proizvodima: src/lib/products.ts (100% češljani pamučni damast, žakardno
// tkanje, blagi sjaj, do 95°C; glat = damast bez uzorka, hotelska izvedba, TC250, 180 g/m²).
// Opšte (za nas, ne u tekstu):
// - damast: uzorak utkan na žakard razboju, dvostran (na poleđini obrnut kontrast), ime od
//   Damaska, česti pamuk i lan, stolnjaci i posteljina — britannica.com/topic/damask,
//   en.wikipedia.org/wiki/Damask, masterclass.com, dictionary.com
// - ranfor (renforcé): franc. „ojačan“, platneno tkanje, 100% pamuk, srednje fino, lice i
//   poleđina isti; perkal finije tkan od ranfora — essenzahome.com, zizzz.com, ibena.de
// - perkal: platneno tkanje jedna nit preko jedne ispod, mat, prozračniji/hladniji, otporan na
//   čvoriće — sleepfoundation.org, wayfair.com, saatva.com
// - saten (pamučni): satensko tkanje s dužim „plovcima“, sjaj, glatko, teži od perkala, sklonije
//   zapinjanju i čvorićima; satin od svile/sintetike isto tkanje — sleepfoundation.org,
//   livingetc.com, wayfair.com
import Link from "next/link";

import type { ClanakMeta } from "@/lib/blog";

export const clanak: ClanakMeta = {
  slug: "damast-ranfor-saten-perkal",
  naslov: "Damast, ranfor, saten ili perkal: koja je razlika",
  metaNaslov: "Damast, ranfor, saten, perkal — razlika u posteljini",
  opis: "Damast, ranfor, saten i perkal najčešće su od pamuka, a razlikuju se po tkanju. Šta to znači za izgled, osjećaj na koži i trajnost posteljine.",
  ukratko:
    "Damast, ranfor, saten i perkal najčešće su od istog materijala, pamuka. Razlika je u načinu tkanja. Ranfor i perkal su platneno tkanje, mat i čvrsti, s tim da je perkal finiji i prozračniji. Saten je glatko tkanje sa sjajem. Damast ima uzorak utkan direktno u tkaninu, pa se ne gubi pranjem.",
  kategorija: "Vodič",
  objavljeno: "2026-11-28",
  minutaCitanja: 5,
  slika: {
    url: "/images/products/bracna-3-detalj.webp",
    alt: "Detalj bijele posteljine od pamučnog damasta sa žakardnim uzorkom",
  },
  poglavlja: [
    { id: "tkanje", naslov: "Isti pamuk, različito tkanje" },
    { id: "tabela", naslov: "Poređenje u jednoj tabeli" },
    { id: "ranfor-perkal", naslov: "Ranfor i perkal" },
    { id: "saten", naslov: "Saten" },
    { id: "damast", naslov: "Damast" },
    { id: "kako-odabrati", naslov: "Kako odabrati tkaninu" },
  ],
  proizvodi: [
    "posteljina-od-damasta-bracna",
    "posteljina-od-damasta-uska-linija",
    "posteljina-od-damasta-glat-bracna",
    "posteljina-od-damasta-glat-single",
  ],
  status: "objavljeno",
};

export function Sadrzaj() {
  return (
    <>
      <p>
        U opisima posteljine stalno se ponavljaju iste riječi: damast, ranfor, saten, perkal. Lako je
        pomisliti da su to različiti materijali, ali nisu. Sve četiri tkanine najčešće su od pamuka.
        Razlikuju se po tome kako su niti utkane, a to određuje izgled, osjećaj na koži i koliko
        tkanina traje.
      </p>
      <p>
        U nastavku je razlika između damasta, ranfora, satena i perkala, tabela za brzo poređenje i
        nekoliko pitanja koja vrijedi postaviti prije kupovine.
      </p>

      <h2 id="tkanje">Isti pamuk, različito tkanje</h2>
      <p>
        Svaka tkanina nastaje ukrštanjem niti: jedne idu uzdužno, druge poprijeko. Kod platnenog
        tkanja nit ide jednom preko, jednom ispod. Površina je ravna, mat i ista s obje strane. Tako
        se tkaju ranfor i perkal.
      </p>
      <p>
        Kod satenskog tkanja nit prelazi preko više niti odjednom, pa na površini ostaju duži dijelovi
        niti. Oni odbijaju svjetlo, zato je saten gladak i sjajan. Kod damasta su motiv i podloga
        tkani različito, pa se uzorak vidi po razlici u sjaju.
      </p>
      <p>
        Zato oznaka „100% pamuk“ ne govori sve. Dvije posteljine od istog pamuka mogu izgledati i
        ponašati se potpuno različito, zavisno od tkanja.
      </p>

      <h2 id="tabela">Poređenje u jednoj tabeli</h2>
      <table>
        <thead>
          <tr>
            <th scope="col">Tkanina</th>
            <th scope="col">Tkanje</th>
            <th scope="col">Izgled</th>
            <th scope="col">Na dodir</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Ranfor</td>
            <td>platneno</td>
            <td>mat, ista s obje strane</td>
            <td>meka, srednje fina</td>
          </tr>
          <tr>
            <td>Perkal</td>
            <td>platneno, finije</td>
            <td>mat, čist izgled</td>
            <td>lagana, prozračna</td>
          </tr>
          <tr>
            <td>Saten</td>
            <td>satensko</td>
            <td>sjajan</td>
            <td>glatka, teža</td>
          </tr>
          <tr>
            <td>Damast</td>
            <td>žakardno, uzorak u tkanju</td>
            <td>uzorak koji se vidi po sjaju</td>
            <td>gusta, glatka</td>
          </tr>
        </tbody>
      </table>

      <h2 id="ranfor-perkal">Ranfor i perkal</h2>
      <p>
        Ranfor i perkal su platneno tkanje, pa su mat i izgledaju isto s obje strane. Ranfor dolazi od
        francuske riječi renforcé, što znači „ojačan“. To je srednje fina, mekana pamučna tkanina.
      </p>
      <p>
        Perkal je tkan finije od ranfora i ima čist, mat izgled. Zrak lakše prolazi između niti, pa je
        perkal prozračniji i hladniji od satena. Gusto tkanje ga čini i otpornim na čvoriće.
      </p>

      <h2 id="saten">Saten</h2>
      <p>
        Saten je satensko tkanje. Na površini ostaju duži dijelovi niti, pa je tkanina glatka i sjajna.
        Pamučni saten je teži od perkala i manje prozračan.
      </p>
      <p>
        Glatkoća ima i drugu stranu. Duži dijelovi niti lakše zapnu, a s vremenom se mogu pojaviti
        čvorići. Riječ „saten“ se koristi i za svilu i sintetiku tkanu na
        isti način. Ako vam je važan pamuk, pogledajte sastav, ne samo naziv.
      </p>

      <h2 id="damast">Damast</h2>
      <p>
        Damast je tkanina s uzorkom utkanim direktno u tkaninu, na žakard razboju. Uzorak nije
        štampan, nego nastaje razlikom u tkanju između motiva i podloge. Zato se vidi po sjaju, a ne po
        boji, i ne gubi se ni nakon čestog pranja. Ime dolazi od grada Damaska, gdje se ova tkanina
        nekada pravila.
      </p>
      <p>
        Damast je dvostran: uzorak se vidi i na poleđini, samo s obrnutim sjajem. Tradicionalno se
        koristi za stolnjake i posteljinu, najčešće od pamuka ili lana.
      </p>
      <p>
        Naša{" "}
        <Link href="/shop/posteljina-od-damasta-bracna/">
          Posteljina od damasta — bračna
        </Link>{" "}
        i <Link href="/shop/posteljina-od-damasta-uska-linija/">uska linija</Link> su od 100%
        češljanog pamučnog damasta sa žakardnim uzorkom i blagim, prirodnim sjajem. Podnose pranje do
        95°C.
      </p>
      <figure>
        {/* eslint-disable-next-line @next/next/no-img-element -- lokalna slika, isti obrazac kao ostatak sajta */}
        <img
          src="/images/products/single-3-detalj.webp"
          alt="Detalj posteljine od pamučnog damasta s utkanim uzorkom"
          loading="lazy"
        />
        <figcaption>Uzorak damasta se vidi po razlici u sjaju, ne po boji</figcaption>
      </figure>

      <h3>Glat damast: bez uzorka</h3>
      <p>
        Uz damast s uzorkom imamo i hotelsku liniju od glatkog damasta, bez uzorka. Tkanina je bijela,
        mekog sjaja, gustoće tkanja TC250 i težine 180 g/m². Takvu izvedbu biraju hoteli, jer krevet
        izgleda uredno i čisto, a tkanina podnosi učestalo pranje. U ponudi su{" "}
        <Link href="/shop/posteljina-od-damasta-glat-bracna/">
          Posteljina od damasta glat — bračna
        </Link>{" "}
        i{" "}
        <Link href="/shop/posteljina-od-damasta-glat-single/">
          Posteljina od damasta glat — Single
        </Link>
        .
      </p>

      <h2 id="kako-odabrati">Kako odabrati tkaninu za posteljinu</h2>
      <p>
        Nijedna od ove četiri tkanine nije „najbolja“ za svakoga. Izbor zavisi od toga šta vam je
        najvažnije u krevetu: izgled, osjećaj na koži ili koliko ćete posteljinu prati.
      </p>
      <ul>
        <li>
          <strong>Želite mat i prozračno:</strong> perkal. Zrak lakše prolazi, a tkanina je otporna
          na čvoriće.
        </li>
        <li>
          <strong>Želite mekano i jednostavno:</strong> ranfor, srednje fina pamučna tkanina, ista s
          obje strane.
        </li>
        <li>
          <strong>Želite glatko i sjajno:</strong> saten. Imajte na umu da lakše zapne i da je manje
          prozračan.
        </li>
        <li>
          <strong>Želite blagi sjaj i uzorak koji traje:</strong> damast, jer je uzorak utkan, a ne
          štampan.
        </li>
      </ul>
      <p>
        Prije kupovine pročitajte deklaraciju. Na njoj su sastav (na primjer 100% pamuk) i uputstvo
        za pranje. Naziv tkanine govori kako je tkana, a sastav od čega je.
      </p>

      <h2 id="cesta-pitanja">Česta pitanja</h2>
      <details>
        <summary>Je li saten posteljina od svile?</summary>
        <p>
          Ne nužno. Saten je naziv za način tkanja, a ne za materijal. Najčešća saten posteljina je od
          pamuka, ali postoji i od svile ili sintetike. Pogledajte sastav na deklaraciji.
        </p>
      </details>
      <details>
        <summary>Koja posteljina je najbolja za ljeto?</summary>
        <p>
          Ako vam je vruće tokom noći, birajte prozračnije tkanje poput perkala, kroz koje zrak lakše
          prolazi. Saten je teži i manje prozračan.
        </p>
      </details>
      <details>
        <summary>Da li se uzorak na damastu gubi pranjem?</summary>
        <p>
          Ne. Uzorak nije štampan, nego utkan u tkaninu, pa se ne ispire. Naša damast linija podnosi
          i pranje do 95°C.
        </p>
      </details>
      <details>
        <summary>Šta znači „100% pamuk“ na posteljini?</summary>
        <p>
          Da je tkanina napravljena samo od pamučnih vlakana. To ne govori ništa o tkanju. Ranfor,
          perkal, saten i damast mogu biti 100% pamuk, a ipak se razlikovati po izgledu i osjećaju.
        </p>
      </details>

      <h2 id="zakljucak">Zaključak</h2>
      <p>
        Damast, ranfor, saten i perkal razlikuju se po tkanju, ne po materijalu. Ranfor i perkal su mat
        i čvrsti, saten je gladak i sjajan, a damast ima uzorak utkan u tkaninu. Ako vam se sviđa
        posteljina s blagim sjajem koja dugo traje, pogledajte{" "}
        <Link href="/shop/">posteljinu od pamučnog damasta</Link>. Za pravu veličinu pomoći će vam
        vodič{" "}
        <Link href="/blog/dimenzije-posteljine/">Dimenzije posteljine: koja za koji krevet</Link>, a
        za njegu{" "}
        <Link href="/blog/odrzavanje-posteljine/">Kako održavati posteljinu</Link>.
      </p>
    </>
  );
}
