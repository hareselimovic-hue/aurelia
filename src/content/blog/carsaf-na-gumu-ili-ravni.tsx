// Objavljeno 25.12.2026 — /aurelia-blog. Činjenice o proizvodima: src/lib/products.ts
// (carsaf-150x240, carsaf-220x240, carsaf-na-gumu-bracni-220x240, glat setovi, puni set bračni).
// Opšte (za nas, ne u tekstu): elastika s vremenom popusti, teže se slaže, teško se razlikuju
// duža i kraća strana — sleepfoundation.org/bedding-information/flat-sheet-vs-fitted-sheet;
// hoteli: ravni čaršaf lakše se pegla i slaže, jedan tip za sve krevete (zaliha), može i kao
// donji i kao gornji, gosti često vole gumu — lodgingmagazine.com/?p=65177,
// yahoo.com/lifestyle/why-most-hotel-beds-don-200527472.html; visina dušeka kod gume —
// sleepfoundation.org, top7.hr/lifestyle/najbolje-plahte-gumicom.
// Naslovna (korisnik 25.12.2026: ne naše sobe s proizvoda): Pexels 4153165 (cottonbro studio).
// Kanibalizacija: /shop/carsafi/ cilja kupovinu ("čaršafi"), ovaj članak informativno pitanje
// "na gumu ili ravni" i linkuje na kategoriju.
import Link from "next/link";

import type { ClanakMeta } from "@/lib/blog";

export const clanak: ClanakMeta = {
  slug: "carsaf-na-gumu-ili-ravni",
  naslov: "Čaršaf na gumu ili ravni čaršaf: koji odabrati",
  metaNaslov: "Čaršaf na gumu ili ravni: razlike i izbor",
  opis: "Čaršaf na gumu ili ravni čaršaf? Razlike u namještanju, visini dušeka, pranju i trajanju, i koji je bolji izbor za dom, a koji za apartman.",
  ukratko:
    "Čaršaf na gumu se brže namješta i ne izvlači se tokom noći, pa je praktičan za svakodnevni krevet kod kuće. Ravni čaršaf daje zategnut, hotelski izgled, lakše se pegla i slaže i odgovara dušecima različite visine. Oba su od pamuka, razlika je u kroju.",
  kategorija: "Savjeti",
  objavljeno: "2026-12-25",
  minutaCitanja: 5,
  slika: {
    url: "/images/blog/carsaf-na-gumu-ili-ravni-namjestanje-carsafa.webp",
    alt: "Ruke zatežu bijeli čaršaf preko kreveta tokom namještanja",
  },
  ogSlika: "/og/blog/carsaf-na-gumu-ili-ravni.jpg", // šablon iz scripts/og-slike.ts, od naslovne
  poglavlja: [
    { id: "razlika", naslov: "Razlika je u kroju, ne u tkanini" },
    { id: "na-gumu", naslov: "Kada je bolji čaršaf na gumu" },
    { id: "ravni", naslov: "Kada je bolji ravni čaršaf" },
    { id: "apartman", naslov: "Čaršaf na gumu ili ravni za apartman" },
    { id: "namjestanje", naslov: "Kako namjestiti i složiti čaršaf" },
  ],
  proizvodi: [
    "carsaf-na-gumu-bracni-220x240",
    "carsaf-220x240",
    "carsaf-150x240",
    "posteljina-od-damasta-glat-bracna",
  ],
  status: "objavljeno",
};

export function Sadrzaj() {
  return (
    <>
      <p>
        Čaršaf na gumu ili ravni čaršaf? Pitanje izgleda sitno dok se krevet ne namješta svaki dan.
        Jedni ne podnose čaršaf koji se ujutro zgužva na sredini kreveta. Drugi ne vole gumu koja se
        ne da lijepo složiti u ormar. Oba izbora imaju smisla, samo za različite navike.
      </p>
      <p>
        U nastavku je poređenje u jednoj tabeli, pa kada je koji bolji, šta je drugačije kod
        apartmana i kako se svaki od njih namješta i slaže.
      </p>

      <h2 id="razlika">Razlika je u kroju, ne u tkanini</h2>
      <p>
        Ravni čaršaf je pravougaono platno koje se prostre preko dušeka, a krajevi se uvuku ispod
        sa svih strana. Čaršaf na gumu ima elastičan rub našiven oko cijelog oboda, pa sam obuhvati
        uglove dušeka. Tkanina može biti ista. Kod nas su ravni čaršafi od glatkog damasta, a čaršaf
        na gumu od 100% pamuka.
      </p>
      <table>
        <thead>
          <tr>
            <th scope="col">Osobina</th>
            <th scope="col">Čaršaf na gumu</th>
            <th scope="col">Ravni čaršaf</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Namještanje</td>
            <td>Brže, navuče se na uglove</td>
            <td>Sporije, krajevi se uvlače ispod dušeka</td>
          </tr>
          <tr>
            <td>Tokom noći</td>
            <td>Ne izvlači se i ne gužva</td>
            <td>Drži ako je dobro uvučen</td>
          </tr>
          <tr>
            <td>Visina dušeka</td>
            <td>Mora odgovarati dubini čaršafa</td>
            <td>Odgovara i nižim i višim dušecima</td>
          </tr>
          <tr>
            <td>Peglanje i slaganje</td>
            <td>Teže, guma ne leži ravno</td>
            <td>Lako, slaže se kao svaki pravougaonik</td>
          </tr>
          <tr>
            <td>Trajanje</td>
            <td>Elastika s vremenom popusti</td>
            <td>Nema dijela koji se troši brže od tkanine</td>
          </tr>
          <tr>
            <td>Upotreba</td>
            <td>Samo na dušeku</td>
            <td>Na dušeku, kao gornji čaršaf ili prekrivač</td>
          </tr>
        </tbody>
      </table>

      <h2 id="na-gumu">Kada je bolji čaršaf na gumu</h2>
      <p>
        Čaršaf na gumu je bolji kad vam je najvažnije da krevet ostane uredan cijelu noć i da se
        brzo presvlači. Elastični rub drži platno zategnutim i kad se neko mnogo okreće u snu. Zato
        ga biraju domaćinstva s djecom i svi koji ne vole jutarnje popravljanje kreveta.
      </p>
      <ul>
        <li>
          <strong>Nemiran san:</strong> čaršaf se ne izvlači ispod dušeka i ne skuplja na sredini.
        </li>
        <li>
          <strong>Česta promjena posteljine:</strong> skida se i stavlja za kraće vrijeme, bez
          podizanja dušeka sa svih strana.
        </li>
      </ul>

      <h3>Visina dušeka je presudna</h3>
      <p>
        Kod čaršafa na gumu nije dovoljno da se slažu širina i dužina. Rub mora preći i preko visine
        dušeka, inače guma ne obuhvati uglove i čaršaf skače s kreveta. Proizvođači zato navode ili
        dubinu čaršafa ili najveću visinu dušeka za koju je namijenjen. Prije kupovine izmjerite
        dušek zajedno s nadmadracem, ako ga imate.
      </p>
      <p>
        Naš{" "}
        <Link href="/shop/carsaf-na-gumu-bracni-220x240/">čaršaf na gumu 220×240 cm</Link> je
        namijenjen bračnim dušecima do oko 200 cm širine. Elastika daje nekoliko centimetara
        prostora i za deblje dušeke. Za Single krevet čaršaf na gumu trenutno nemamo, nego samo
        ravni. Detaljno mjerenje kreveta opisano je u vodiču{" "}
        <Link href="/blog/dimenzije-posteljine/">Dimenzije posteljine: koja za koji krevet</Link>.
      </p>

      <figure>
        {/* eslint-disable-next-line @next/next/no-img-element -- lokalna slika */}
        <img
          src="/images/products/carsaf-na-gumu-detalj.webp"
          alt="Smotan bijeli pamučni čaršaf na gumu s vidljivim elastičnim rubom"
          loading="lazy"
        />
        <figcaption>Elastični rub ide oko cijelog čaršafa i obuhvati uglove dušeka.</figcaption>
      </figure>

      <h2 id="ravni">Kada je bolji ravni čaršaf</h2>
      <p>
        Ravni čaršaf je bolji kad želite zategnut, hotelski izgled kreveta i kad vam je važno da se
        čaršaf lako pegla i slaže. Uvučen ispod dušeka, leži ravno i bez nabora. Pošto nema gume,
        visina dušeka mu ne smeta: viši dušek samo potroši više platna sa strane.
      </p>
      <p>
        Većina hotela zato koristi ravne čaršafe. Razlozi su praktični:
      </p>
      <ul>
        <li>
          <strong>Pranje i peglanje:</strong> ravni čaršaf se ispegla i složi bez muke, a guma se
          ne da lijepo ispeglati ni složiti u ravnu gomilu.
        </li>
        <li>
          <strong>Jedan čaršaf za sve:</strong> isti ravni čaršaf može biti donji ili gornji, a
          jedna dimenzija često pokrije više kreveta. Zaliha je jednostavnija.
        </li>
        <li>
          <strong>Trajanje:</strong> elastika s vremenom popusti, a kod ravnog čaršafa nema dijela
          koji se troši brže od same tkanine.
        </li>
      </ul>
      <p>
        Ravni čaršaf ima još jednu prednost: ljeti može poslužiti kao lagani pokrivač umjesto
        jorgana. Naši ravni čaršafi su od glatkog bijelog damasta, gustoće tkanja TC250 i 180 g/m²:{" "}
        <Link href="/shop/carsaf-150x240/">čaršaf 150×240 cm</Link> za Single krevet 90×200 i{" "}
        <Link href="/shop/carsaf-220x240/">čaršaf 220×240 cm</Link> za bračni krevet 160×200.
      </p>

      <h2 id="apartman">Čaršaf na gumu ili ravni za apartman</h2>
      <p>
        U izdavanju se čaršaf mijenja nakon svakog gosta, pa odluka zavisi od toga šta vam oduzima
        više vremena: presvlačenje ili pranje i slaganje. Čaršaf na gumu se brže stavlja na krevet.
        Ravni čaršaf se brže pegla, slaže i lakše ga je imati u rezervi.
      </p>
      <p>
        Ako krevet treba izgledati kao u hotelu, ravni čaršaf je prirodan izbor. Zato je dio glat
        setova:{" "}
        <Link href="/shop/posteljina-od-damasta-glat-bracna/">
          Posteljina od damasta glat — bračna
        </Link>{" "}
        sadrži ravni čaršaf 220×240 cm, a Single set čaršaf 150×240 cm. Isti čaršaf se dokupljuje
        zasebno, pa rezerva izgleda potpuno isto kao komad na krevetu.
      </p>
      <p>
        Ako vam je važnije brzo presvlačenje bračnog kreveta,{" "}
        <Link href="/shop/puni-set-posteljine-bracni/">Puni set posteljine — bračni krevet</Link>{" "}
        uz posteljinu od damasta ima čaršaf na gumu, peškire i stopu za noge. Koliko kompleta
        treba po krevetu, objašnjeno je u članku{" "}
        <Link href="/blog/koliko-posteljine-za-apartman/">
          Koliko kompleta posteljine i peškira treba za apartman
        </Link>
        .
      </p>

      <h2 id="namjestanje">Kako namjestiti i složiti čaršaf</h2>
      <h3>Ravni čaršaf s hotelskim uglom</h3>
      <ol>
        <li>Prostrite čaršaf tako da s obje strane kreveta visi podjednako platna.</li>
        <li>Uvucite kraj kod uzglavlja i kod nogu ispod dušeka.</li>
        <li>
          Na uglu podignite bočni dio čaršafa gore, tako da napravi trougao na dušeku, a ono što
          visi ispod uvucite.
        </li>
        <li>Spustite trougao preko ivice i uvucite i njega. Ugao ostaje oštar i zategnut.</li>
        <li>Isto ponovite na ostalim uglovima, pa uvucite bočne strane.</li>
      </ol>

      <h3>Čaršaf na gumu</h3>
      <p>
        Prvo navucite dva ugla na jednoj kraćoj strani dušeka, zatim dijagonalno suprotni ugao, pa
        posljednji. Ako ne znate koja je duža strana, raširite čaršaf: duža strana ima duži rub
        između dva ugla.
      </p>
      <p>
        Za slaganje držite čaršaf za dva ugla s iste strane i uvucite jedan ugao u drugi. Ponovite
        s druga dva ugla, pa spojite oba para. Kad su svi uglovi jedan u drugom, položite čaršaf na
        sto, poravnajte gumu i složite ga kao pravougaonik.
      </p>

      <h2 id="cesta-pitanja">Česta pitanja</h2>
      <details>
        <summary>Šta je bolje, čaršaf na gumu ili ravni čaršaf?</summary>
        <p>
          Nijedan nije bolji u svemu. Čaršaf na gumu je praktičniji za svakodnevni krevet jer se
          ne pomjera i brže se namješta. Ravni čaršaf daje hotelski izgled, lakše se pegla i slaže
          i odgovara dušecima različite visine.
        </p>
      </details>
      <details>
        <summary>Zašto hoteli koriste ravne čaršafe?</summary>
        <p>
          Zato što se lakše peglaju i slažu, jedan čaršaf može biti i donji i gornji, a zaliha je
          jednostavnija. Kod ravnog čaršafa nema ni elastike koja s vremenom popusti.
        </p>
      </details>
      <details>
        <summary>Mogu li ravni čaršaf koristiti umjesto čaršafa na gumu?</summary>
        <p>
          Možete, samo ga treba dobro uvući ispod dušeka sa svih strana. Ravni čaršaf mora biti
          veći od dušeka: za bračni krevet 160×200 cm to je čaršaf 220×240 cm, a za Single 90×200
          cm čaršaf 150×240 cm.
        </p>
      </details>
      <details>
        <summary>Šta ako čaršaf na gumu ne odgovara mom dušeku?</summary>
        <p>
          Javite nam se u roku od 14 dana od prijema paketa. Ako je čaršaf nekorišten, neopran i u
          originalnom pakovanju, dogovorit ćemo zamjenu ili povrat. Detalji su na stranici{" "}
          <Link href="/reklamacije-i-povrat/">Reklamacije i povrat</Link>.
        </p>
      </details>

      <h2 id="zakljucak">Zaključak</h2>
      <p>
        Čaršaf na gumu birajte kad vam je važno brzo namještanje i krevet bez nabora do jutra, uz
        uslov da odgovara visini dušeka. Ravni čaršaf birajte za hotelski izgled, lakše peglanje i
        dušeke različite visine. Oba kroja su na stranici <Link href="/shop/carsafi/">Čaršafi</Link>.
      </p>
    </>
  );
}
