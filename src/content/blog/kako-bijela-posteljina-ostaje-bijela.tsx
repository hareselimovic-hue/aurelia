// Objavljeno 03.12.2026 — /aurelia-blog, po carouselu aurelia-social/carousels/
// biljeznica-bijela-posteljina-v2 (01.12.2026). Korisnikovi savjeti iz carousela: bijelo uz
// bijelo, 60° redovno / 95° povremeno i nakon gosta, mašina do tri četvrtine, sunce, navlaka
// naopako, izvaditi odmah, pamučna vreća.
// Proizvodi: products.ts — 95°C SAMO damast (uska i bračna); glat: „prema deklaraciji“.
// Opšte (za nas, ne u tekstu): uzroci sivila (višak deterdženta ostaje u vlaknima i privlači
// prljavštinu, pretrpana mašina slabo ispira, prenos boje, tvrda voda, znoj i ulja kože) —
// consumerreports.org, homesandgardens.com, support.aeg.co.uk, aol.com; 60°C za pamučnu
// posteljinu, provjeriti deklaraciju — which.co.uk, t3.com; sunce prirodno osvježava bijelo
// (umjereno) — purple.com, sleepfoundation.org; kiseonični izbjeljivač (natrijev perkarbonat)
// umjesto hlornog, namakanje u toploj vodi, hlor može „zaključati“ naslage tvrde vode —
// sleepfoundation.org/how-to-whiten-sheets, tomsguide.com, homesandgardens.com.
// Fotografije iz carousela NISU korištene (izvor nepoznat) — vlastite fotke proizvoda.
import Link from "next/link";

import type { ClanakMeta } from "@/lib/blog";

export const clanak: ClanakMeta = {
  slug: "kako-bijela-posteljina-ostaje-bijela",
  naslov: "Kako bijela posteljina ostaje bijela",
  metaNaslov: "Bijela posteljina — kako da ostane bijela",
  opis: "Bijela posteljina ostaje bijela uz nekoliko navika: pranje samo s bijelim, prava temperatura, mašina koja nije pretrpana i sušenje na zraku.",
  ukratko:
    "Bijelu posteljinu perite samo s bijelim vešom, na 60°C za redovno pranje ako deklaracija dozvoljava, s dozom deterdženta s pakovanja i bez omekšivača. Mašinu punite do otprilike tri četvrtine, a sušite napolju kad god možete. Ako je posteljina već posivjela, pomaže namakanje s kiseoničnim izbjeljivačem.",
  kategorija: "Njega",
  objavljeno: "2026-12-03",
  minutaCitanja: 5,
  slika: {
    url: "/images/products/glat-bracna-5-odozgo.webp",
    alt: "Bračni krevet s bijelom posteljinom od glatkog damasta, pogled odozgo",
  },
  poglavlja: [
    { id: "zasto-posivi", naslov: "Zašto bijela posteljina posivi" },
    { id: "bijelo-uz-bijelo", naslov: "Bijelo perite samo uz bijelo" },
    { id: "temperatura", naslov: "Na koliko stepeni prati bijelu posteljinu" },
    { id: "masina", naslov: "Mašina, deterdžent i omekšivač" },
    { id: "susenje", naslov: "Sunce i svjež zrak" },
    { id: "vratiti-bjelinu", naslov: "Kako vratiti bjelinu posivjeloj posteljini" },
  ],
  proizvodi: [
    "posteljina-od-damasta-bracna",
    "posteljina-od-damasta-glat-bracna",
    "posteljina-od-damasta-uska-linija",
    "carsaf-220x240",
  ],
  status: "objavljeno",
};

export function Sadrzaj() {
  return (
    <>
      <p>
        Bijela posteljina je najljepša onog dana kad je prvi put stavite na krevet. Da tako i ostane,
        dovoljno je nekoliko navika pri svakom pranju. Sivilo dolazi postepeno, pranje za pranjem, i
        isto tako se može spriječiti.
      </p>
      <p>
        U nastavku je kako bijela posteljina ostaje bijela: zašto uopšte posivi, s čim je prati, na
        koliko stepeni, kako je sušiti i šta uraditi kad je već izgubila sjaj.
      </p>

      <h2 id="zasto-posivi">Zašto bijela posteljina posivi</h2>
      <p>Bijela posteljina najčešće posivi iz tri razloga:</p>
      <ol>
        <li>Pere se zajedno s obojenim vešom, pa na nju prelazi boja.</li>
        <li>Mašina je prepuna, pa se deterdžent ne ispere do kraja.</li>
        <li>Ide previše deterdženta i omekšivača.</li>
      </ol>
      <p>
        Ostaci deterdženta i omekšivača talože se u vlaknima i privlače prljavštinu. Na dnevnom
        svjetlu tkanina tada izgleda sivo, iako je čista. Svoje dodaju i znoj i prirodna ulja kože,
        posebno kad se nakupljaju kroz mnogo pranja.
      </p>
      <p>
        Ako je voda u vašem kraju tvrda, minerali iz vode se vežu s deterdžentom i ostavljaju tanak
        sloj na tkanini. I to bijelu posteljinu vremenom čini tamnijom, pa je kod tvrde vode još
        važnije ne pretjerivati s deterdžentom.
      </p>

      <h2 id="bijelo-uz-bijelo">Bijelo perite samo uz bijelo</h2>
      <p>
        Bijelu posteljinu perite samo s bijelim vešom. I jedna tamnoplava čarapa može cijeloj mašini
        dati sivi ton. Najbolje je bijelu posteljinu prati zasebno ili s bijelim peškirima i
        čaršafima.
      </p>
      <p>
        Prije pranja Slifer i jastučnice okrenite naopačke i zatvorite, da se unutra ne skupljaju
        drugi komadi veša.
      </p>

      <h2 id="temperatura">Na koliko stepeni prati bijelu posteljinu</h2>
      <p>
        Za redovno pranje bijele pamučne posteljine birajte 60°C, ako deklaracija to dozvoljava. To je
        temperatura koju za pamučnu posteljinu preporučuje većina stručnih izvora. Na nižoj temperaturi
        se teže uklone bakterije i grinje.
      </p>
      <p>
        95°C ostavite za povremeno temeljno pranje, na primjer kad je na krevetu spavao gost ili poslije
        bolesti u kući. Naša damast linija, i{" "}
        <Link href="/shop/posteljina-od-damasta-bracna/">bračna</Link> i{" "}
        <Link href="/shop/posteljina-od-damasta-uska-linija/">uska</Link>, podnosi pranje do 95°C. Za
        glat liniju pratite temperaturu s deklaracije.
      </p>

      <h2 id="masina">Mašina, deterdžent i omekšivač</h2>
      <p>
        Mašinu punite do otprilike tri četvrtine. Veš mora imati prostora da se okreće i ispere. Ako je
        bubanj pun do vrha, deterdžent ostaje u tkanini i posteljina vremenom posivi.
      </p>
      <p>
        Deterdžent dozirajte po uputstvu s pakovanja, jer višak ostaje u vlaknima.
        Omekšivač za bijelu posteljinu izostavite: on ostavlja sloj na tkanini, a baš taj sloj se
        vremenom vidi kao sivilo.
      </p>
      <ul>
        <li>
          <strong>Prije pranja:</strong> navlake okrenite naopačke i zatvorite.
        </li>
        <li>
          <strong>Poslije pranja:</strong> izvadite posteljinu čim mašina stane i odmah je prostrite.
        </li>
        <li>
          <strong>U ormaru:</strong> čuvajte je na suhom, u pamučnoj vreći umjesto u plastici.
        </li>
      </ul>

      <h2 id="susenje">Sunce i svjež zrak</h2>
      <p>
        Kad god možete, bijelu posteljinu sušite napolju. Dnevno svjetlo bijelu tkaninu prirodno
        osvježi. Sunce neće ukloniti tvrdokorne fleke, ali uz
        redovno pranje pomaže da bijela ostane bijela.
      </p>
      <p>
        Ako sušite unutra, prostrite je ravno i ne ostavljajte je dugo vlažnu. Prije spremanja u ormar
        mora biti potpuno suha. Više o tome pročitajte u članku{" "}
        <Link href="/blog/odrzavanje-posteljine/">Kako održavati posteljinu</Link>.
      </p>
      <figure>
        {/* eslint-disable-next-line @next/next/no-img-element -- lokalna slika, isti obrazac kao ostatak sajta */}
        <img
          src="/images/products/carsaf-1.webp"
          alt="Bijeli čaršaf od glatkog damasta preko ugla kreveta na drvenom podu"
          loading="lazy"
        />
        <figcaption>Bijeli čaršaf od glatkog damasta</figcaption>
      </figure>

      <h2 id="vratiti-bjelinu">Kako vratiti bjelinu posivjeloj posteljini</h2>
      <p>
        Ako je posteljina već posivjela, pomaže namakanje s kiseoničnim izbjeljivačem. To je
        izbjeljivač na bazi natrijevog perkarbonata, često s oznakom „oxi“ na pakovanju.
      </p>
      <ol>
        <li>U toploj vodi otopite kiseonični izbjeljivač po uputstvu s pakovanja.</li>
        <li>Posteljinu namačite otprilike sat vremena.</li>
        <li>Zatim je operite kao i obično, bez omekšivača.</li>
      </ol>
      <p>
        Kiseonični izbjeljivač je blaži prema pamuku od hlornog izbjeljivača (varikine). Hlorni
        izbjeljivač kod tvrde vode može dodatno učvrstiti naslage u tkanini. Prije bilo kakvog
        izbjeljivača pogledajte deklaraciju na posteljini.
      </p>

      <h2 id="cesta-pitanja">Česta pitanja</h2>
      <details>
        <summary>Zašto je posteljina siva iako je čista?</summary>
        <p>
          Najčešće zbog ostataka deterdženta i omekšivača u vlaknima. Oni privlače prljavštinu, pa
          tkanina na dnevnom svjetlu izgleda sivo. Manje deterdženta, bez omekšivača i mašina koja nije
          pretrpana obično rješavaju problem.
        </p>
      </details>
      <details>
        <summary>Na koliko stepeni prati bijelu posteljinu?</summary>
        <p>
          Za redovno pranje na 60°C, ako deklaracija dozvoljava. Povremeno, i kad je na krevetu spavao
          gost, može i 95°C. Naša damast linija podnosi do 95°C.
        </p>
      </details>
      <details>
        <summary>Koliko često prati bijelu posteljinu?</summary>
        <p>
          Jednom sedmično, kao i svaku posteljinu. Ljeti, kad se više znoji, ili ako kućni ljubimac
          spava na krevetu, može i češće.
        </p>
      </details>
      <details>
        <summary>Može li bijela posteljina u mašinu za sušenje?</summary>
        <p>
          Može, ako deklaracija to dozvoljava. Ne sušite je duže nego što treba i izvadite je čim se
          osuši. Kad god je moguće, sušenje napolju je nježnije i dodatno osvježi bijelu tkaninu.
        </p>
      </details>
      <details>
        <summary>Može li se bijela posteljina prati s varikinom?</summary>
        <p>
          Bolje je koristiti kiseonični izbjeljivač, jer je blaži prema pamuku. Varikina kod tvrde vode
          može dodatno učvrstiti naslage u tkanini. U svakom slučaju prvo pogledajte deklaraciju.
        </p>
      </details>

      <h2 id="zakljucak">Zaključak</h2>
      <p>
        Bijela posteljina ostaje bijela uz nekoliko navika: bijelo uz bijelo, 60°C za redovno pranje,
        mašina do tri četvrtine, doza deterdženta s pakovanja, bez omekšivača i sušenje na zraku kad
        god je moguće. Ako tražite bijelu posteljinu koja podnosi i pranje na 95°C, pogledajte{" "}
        <Link href="/shop/posteljina-od-damasta-bracna/">posteljinu od pamučnog damasta</Link>, a za
        hotelski izgled kreveta{" "}
        <Link href="/shop/posteljina-od-damasta-glat-bracna/">glat liniju</Link>.
      </p>
    </>
  );
}
