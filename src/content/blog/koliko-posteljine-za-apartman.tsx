// Objavljeno 19.12.2026 — /aurelia-blog. Činjenice o proizvodima i sastavu setova: src/lib/products.ts.
// Iskustvo (korisnik, 19.12.2026): 3 kompleta po krevetu; po gostu 1 veliki i 1 mali peškir za
// boravke 2–3 dana; pranje u profesionalnom vešeraju; zamjena zbog habanja i fleka.
// Opšte (za nas, ne u tekstu): pravilo 3 kompleta (krevet / pranje / ormar) i više od tri kad se
// pere van objekta — minoan.com/blog/linens-buying-guide, redawning.com (linen laundry management);
// rezervni komplet i ista boja radi zajedničkog pranja — airbnb.com/resources 377 i 610.
// Peškiri i stope × 3 u tabeli = isto pravilo (korisnik potvrdio objavom 19.12.2026).
// Pranje jorgana / dva jorgana po krevetu: src/app/(prodavnica)/shop/jastuci-i-jorgani/page.tsx.
// Slike (korisnik 19.12.2026: ne iste fotke s proizvoda): Pexels 9462740 (Liliana Drew, naslovna)
// i 31902663 (Juan Pinales, u tekstu).
import Link from "next/link";

import type { ClanakMeta } from "@/lib/blog";

export const clanak: ClanakMeta = {
  slug: "koliko-posteljine-za-apartman",
  naslov: "Koliko kompleta posteljine i peškira treba za apartman",
  metaNaslov: "Koliko posteljine i peškira treba za apartman",
  opis: "Koliko posteljine treba za apartman: tri kompleta po krevetu, veliki i mali peškir po gostu. Tabela za dva, tri i četiri gosta i savjeti za vešeraj.",
  ukratko:
    "Za apartman koji se izdaje računajte tri kompleta posteljine po krevetu: jedan je na krevetu, drugi u pranju, treći spreman u ormaru. Za boravke od dva do tri dana svakom gostu pripremite jedan veliki i jedan mali peškir. Ako veš ide u vešeraj i vraća se tek za nekoliko dana, dodajte još jedan komplet.",
  kategorija: "Za apartmane",
  objavljeno: "2026-12-19",
  minutaCitanja: 5,
  slika: {
    url: "/images/blog/koliko-posteljine-za-apartman-presvlacenje-kreveta.webp",
    alt: "Dvije osobe presvlače krevet bijelom posteljinom u svijetloj spavaćoj sobi",
  },
  poglavlja: [
    { id: "tri-kompleta", naslov: "Zašto tri kompleta posteljine po krevetu" },
    { id: "peskiri", naslov: "Koliko peškira treba po gostu" },
    { id: "tabela", naslov: "Tabela: koliko posteljine i peškira za vaš apartman" },
    { id: "veseraj", naslov: "Kad tri kompleta nisu dovoljna" },
    { id: "zamjena", naslov: "Habanje i fleke: planirajte zamjenu" },
  ],
  proizvodi: [
    "puni-set-posteljine-glat-bracni",
    "puni-set-posteljine-glat-single",
    "posteljina-od-damasta-glat-bracna",
    "peskir-140x70",
  ],
  status: "objavljeno",
};

export function Sadrzaj() {
  return (
    <>
      <p>
        Koliko posteljine treba za apartman najbolje se vidi onog dana kad jedan gost odlazi ujutro,
        a drugi stiže popodne. Ako je jedini rezervni komplet još na pranju, krevet nema čime da se
        presvuče. Ako je ormar pretrpan, novac stoji na polici.
      </p>
      <p>
        Aurelia je nastala u apartmanima, pa ovaj račun znamo iz prakse. U nastavku je pravilo po
        kojem računamo posteljinu i peškire, tabela za najčešće rasporede kreveta i situacije u
        kojima treba dodati još koji komad.
      </p>

      <h2 id="tri-kompleta">Zašto tri kompleta posteljine po krevetu</h2>
      <p>
        U našim apartmanima držimo tri kompleta posteljine po krevetu. Svaki ima svoje mjesto:
      </p>
      <ul>
        <li>
          <strong>Prvi je na krevetu</strong>, spreman za gosta ili već u upotrebi.
        </li>
        <li>
          <strong>Drugi je u pranju</strong>, od prethodnog gosta.
        </li>
        <li>
          <strong>Treći je u ormaru</strong>, čist i složen, za dan kad nešto ne ide po planu.
        </li>
      </ul>
      <figure>
        {/* eslint-disable-next-line @next/next/no-img-element -- lokalna slika, isti obrazac kao ostatak sajta */}
        <img
          src="/images/blog/koliko-posteljine-za-apartman-slozen-komplet.webp"
          alt="Složen komplet bijele posteljine na krevetu"
          loading="lazy"
        />
        <figcaption>Treći komplet čeka čist i složen.</figcaption>
      </figure>
      <p>
        S dva kompleta sve radi dok se veš vraća na vrijeme. Čim vešeraj kasni ili gost zatraži
        čistu posteljinu usred boravka, rezerve više nema. Treći komplet pokriva upravo takve dane.
      </p>
      <p>
        Pod kompletom mislimo na sve što se skida s kreveta nakon gosta: Slifer, čaršaf i
        jastučnice. Za Single krevet to je jedna jastučnica, za bračni dvije. Ako niste sigurni koja
        mjera ide na koji krevet, pogledajte{" "}
        <Link href="/blog/dimenzije-posteljine/">tabelu dimenzija posteljine</Link>.
      </p>

      <h2 id="peskiri">Koliko peškira treba po gostu</h2>
      <p>
        Za kraće boravke, od dva do tri dana, svakom gostu ostavljamo jedan veliki i jedan mali
        peškir. Veliki je za tuširanje, mali za lice i ruke. U našoj ponudi to su{" "}
        <Link href="/shop/peskir-140x70/">peškir 65×130 cm</Link> i{" "}
        <Link href="/shop/peskir-85x45/">peškir 50×100 cm</Link>. U kupatilo ide i jedna{" "}
        <Link href="/shop/stopa-za-noge/">stopa za noge</Link>.
      </p>
      <p>
        Peškire računajte po broju gostiju, a posteljinu po broju kreveta. Bračni krevet je jedan
        komplet posteljine, ali dva gosta, dakle dva velika i dva mala peškira.
      </p>
      <p>
        Za duži boravak pripremite i zamjenu. Dogovorite s gostom kada ćete donijeti čiste peškire
        ili mu odmah ostavite dodatni komplet u ormaru.
      </p>

      <h2 id="tabela">Tabela: koliko posteljine i peškira za vaš apartman</h2>
      <p>
        Prvo izračunajte šta treba za jedan boravak, pa to pomnožite s tri. Na primjer, četiri
        gosta trebaju četiri velika peškira. Još četiri su na pranju i četiri čista u ormaru, pa je
        ukupno dvanaest.
      </p>
      <table>
        <thead>
          <tr>
            <th scope="col">Raspored</th>
            <th scope="col">Posteljina za boravak</th>
            <th scope="col">Peškiri za boravak</th>
            <th scope="col">Ukupno s rezervom</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>1 bračni krevet, 2 gosta</td>
            <td>1 bračni komplet</td>
            <td>2 velika i 2 mala</td>
            <td>3 bračna kompleta, 6 velikih i 6 malih peškira</td>
          </tr>
          <tr>
            <td>1 bračni i 1 Single, 3 gosta</td>
            <td>1 bračni i 1 Single komplet</td>
            <td>3 velika i 3 mala</td>
            <td>3 bračna i 3 Single kompleta, 9 velikih i 9 malih peškira</td>
          </tr>
          <tr>
            <td>1 bračni i 2 Single, 4 gosta</td>
            <td>1 bračni i 2 Single kompleta</td>
            <td>4 velika i 4 mala</td>
            <td>3 bračna i 6 Single kompleta, 12 velikih i 12 malih peškira</td>
          </tr>
          <tr>
            <td>2 bračna kreveta, 4 gosta</td>
            <td>2 bračna kompleta</td>
            <td>4 velika i 4 mala</td>
            <td>6 bračnih kompleta, 12 velikih i 12 malih peškira</td>
          </tr>
        </tbody>
      </table>
      <p>
        Uz to idu i tri stope za noge po kupatilu: jedna u upotrebi, jedna na pranju i jedna u ormaru. Ako gosti koriste kauč
        na razvlačenje, računajte ga kao još jedan krevet.
      </p>

      <h3>Kako to naručiti bez sabiranja</h3>
      <p>
        Puni setovi su složeni tako da jedan set pokrije jedan boravak.{" "}
        <Link href="/shop/puni-set-posteljine-glat-bracni/">
          Puni set posteljine glat — bračni krevet
        </Link>{" "}
        ima Slifer, čaršaf, dvije jastučnice, dva velika i dva mala peškira i stopu za noge. Za
        apartman s jednim bračnim krevetom tri takva seta pokrivaju
        sve iz prvog reda tabele, zajedno sa stopama.
      </p>
      <p>
        <Link href="/shop/puni-set-posteljine-glat-single/">
          Puni set posteljine glat — Single krevet
        </Link>{" "}
        pokriva dva Single kreveta i dva gosta. Setovi su povoljniji od istih komada kupljenih
        pojedinačno, pa se isplate kad apartman opremate od početka.
      </p>

      <h2 id="veseraj">Kad tri kompleta nisu dovoljna</h2>
      <p>
        Mi posteljinu dajemo na pranje profesionalnom vešeraju. To štedi vrijeme, ali znači da dio
        tekstila uvijek nije u apartmanu. Zato broj kompleta zavisi od toga koliko brzo se veš
        vraća. Četvrti komplet ima smisla u ovim slučajevima:
      </p>
      <ul>
        <li>vešeraj vraća veš tek za nekoliko dana ili ne radi vikendom,</li>
        <li>gosti se u sezoni smjenjuju gotovo svaki dan,</li>
        <li>apartman je udaljen, pa ne možete brzo donijeti rezervu.</li>
      </ul>
      <p>
        Prije nego što odaberete vešeraj, pitajte za rok povrata i da li preuzimaju i dostavljaju.
        Komade prebrojte kad odlaze i kad se vrate. Najjednostavnije je da sva posteljina i svi
        peškiri budu bijeli, jer se tada peru zajedno i svaki komad ide uz svaki krevet iste mjere.
      </p>
      <p>
        Ako imate više apartmana s istim krevetima, rezervu možete držati na jednom mjestu. Isti
        komplet tada pokriva onaj apartman kojem tog dana zatreba.
      </p>

      <h2 id="zamjena">Habanje i fleke: planirajte zamjenu</h2>
      <p>
        Posteljinu najčešće mijenjamo zbog dvije stvari: habanja i fleka. Habanje dolazi postepeno,
        s brojem pranja. Fleka dođe odjednom i često pogodi samo jedan komad, na primjer
        jastučnicu, dok je ostatak kompleta ispravan.
      </p>
      <p>Zato pomaže nekoliko navika:</p>
      <ul>
        <li>
          <strong>Pregledajte komade pri skidanju s kreveta.</strong> Komad s flekom odvojite i
          pokažite vešeraju, da ga tretiraju prije pranja.
        </li>
        <li>
          <strong>Rotirajte komplete.</strong> Čisto stavite na dno hrpe, a uzimajte s vrha. Tako se
          svi komadi troše ravnomjerno.
        </li>
        <li>
          <strong>Držite se iste linije.</strong> Kad je sve isto, zamijenite samo jedan komad
          umjesto cijelog kompleta.
        </li>
      </ul>
      <p>
        U našoj hotelskoj liniji od glatkog damasta Slifer, čaršaf i jastučnica mogu se kupiti i
        pojedinačno, kroz{" "}
        <Link href="/shop/posteljina-od-damasta-glat-bracna/">
          Posteljinu od damasta glat — bračnu
        </Link>{" "}
        ili Single verziju. Bijela boja traži malo više pažnje pri pranju, a šta tu pomaže pisali
        smo u članku{" "}
        <Link href="/blog/kako-bijela-posteljina-ostaje-bijela/">
          Kako bijela posteljina ostaje bijela
        </Link>
        .
      </p>

      <h2 id="cesta-pitanja">Česta pitanja</h2>
      <details>
        <summary>Jesu li dva kompleta posteljine po krevetu dovoljna?</summary>
        <p>
          Mogu biti, ako veš perete sami i između gostiju imate bar jedan slobodan dan. Ako
          novi gost stiže istog dana kad prethodni odlazi ili veš ide u vešeraj, sigurnija su tri.
        </p>
      </details>
      <details>
        <summary>Koliko jorgana treba za apartman?</summary>
        <p>
          Dobro je imati dva po krevetu: jedan u upotrebi, drugi u pranju ili rezervi. Jorgan se
          pere rjeđe od posteljine, jer ga štiti Slifer. Naši su na stranici{" "}
          <Link href="/shop/jastuci-i-jorgani/">Jastuci i jorgani</Link>.
        </p>
      </details>
      <details>
        <summary>Koja boja posteljine je najbolja za apartman?</summary>
        <p>
          Bijela. Krevet izgleda čisto i uredno, posteljina i peškiri se peru zajedno, a novi komad
          se lako uklopi uz postojeće.
        </p>
      </details>
      <details>
        <summary>Treba li gostu ostaviti rezervne peškire?</summary>
        <p>
          Za dva do tri dana dovoljan je jedan veliki i jedan mali peškir po gostu. Za duži boravak
          ostavite dodatni komplet ili dogovorite zamjenu tokom boravka.
        </p>
      </details>

      <h2 id="zakljucak">Zaključak</h2>
      <p>
        Računajte tri kompleta posteljine po krevetu. Peškira pripremite jedan veliki i jedan mali po gostu, također puta tri. Ako se veš sporo vraća iz vešeraja, dodajte četvrti komplet. Setove, čaršafe i
        peškire za apartman možete pogledati na stranici{" "}
        <Link href="/shop/">posteljina od pamučnog damasta</Link>.
      </p>
    </>
  );
}
