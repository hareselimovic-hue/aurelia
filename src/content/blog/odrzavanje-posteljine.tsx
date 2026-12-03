// Objavljeno 28.11.2026 — /aurelia-blog. Činjenice o proizvodima: src/lib/products.ts (damast uska
// i bračna: pranje do 95°C; glat: temperatura nije navedena → "prema deklaraciji"; TC250 i
// 180 g/m² podnose učestalo pranje). Opšte (za nas, ne u tekstu): učestalost pranja (sedmično,
// 2 sedmice ako se krevet rjeđe koristi, kućni ljubimci i ljeto češće, jastučnice sedmično) —
// sleepfoundation.org; svijetlo i tamno odvojeno — sleepfoundation.org; omekšivač ostavlja sloj
// na tkanini i u mašini — consumerreports.org, livingetc.com; pretrpana mašina, dodatno ispiranje
// za posteljinu — consumerreports.org, aol.com; stalno vrlo vruće pranje brže troši, skuplja i
// blijedi pamuk — homesandgardens.com; čuvanje: platno umjesto plastike, suho i hladno, labavo
// složeno, set u jastučnici, ne na betonu — amerisleep.com, soakandsleep.com, pigletinbed.com.
import Link from "next/link";

import type { ClanakMeta } from "@/lib/blog";

export const clanak: ClanakMeta = {
  slug: "odrzavanje-posteljine",
  naslov: "Kako održavati posteljinu: pranje, sušenje i čuvanje",
  metaNaslov: "Održavanje posteljine — pranje, sušenje i čuvanje",
  opis: "Održavanje posteljine korak po korak: koliko često prati, na kojoj temperaturi, zašto bez omekšivača i kako čuvati posteljinu da ostane svježa.",
  ukratko:
    "Posteljinu perite jednom sedmično, svijetlu odvojeno od tamne, bez pretrpavanja mašine i s malo ili nimalo omekšivača. Temperaturu birajte prema deklaraciji: pamučni damast iz naše ponude podnosi pranje do 95°C, ali to ne treba svaki put. Prije spremanja posteljina mora biti potpuno suha i čuva se u platnu, ne u plastici.",
  kategorija: "Njega",
  objavljeno: "2026-11-28",
  minutaCitanja: 5,
  slika: {
    url: "/images/products/bracna-2-stol.webp",
    alt: "Složena bijela posteljina od pamučnog damasta na drvenom stolu",
  },
  poglavlja: [
    { id: "koliko-cesto", naslov: "Koliko često prati posteljinu" },
    { id: "pranje", naslov: "Kako prati posteljinu" },
    { id: "susenje", naslov: "Sušenje i peglanje" },
    { id: "cuvanje", naslov: "Kako čuvati posteljinu" },
    { id: "damast", naslov: "Njega pamučnog damasta" },
  ],
  proizvodi: [
    "posteljina-od-damasta-bracna",
    "posteljina-od-damasta-glat-bracna",
    "posteljina-od-damasta-uska-linija",
    "posteljina-od-damasta-glat-single",
  ],
  status: "objavljeno",
};

export function Sadrzaj() {
  return (
    <>
      <p>
        Koliko će posteljina trajati zavisi i od navika koje se ponavljaju svake sedmice: koliko je
        vruća voda, koliko deterdženta ide u mašinu, da li je mašina pretrpana i da li se koristi
        omekšivač. Isto je i sa čuvanjem, jer vlaga u ormaru kvari i potpuno čistu posteljinu.
      </p>
      <p>
        U nastavku je održavanje posteljine korak po korak: koliko često je prati, kako je oprati i
        osušiti, gdje je čuvati i na šta paziti kod pamučnog damasta.
      </p>

      <h2 id="koliko-cesto">Koliko često prati posteljinu</h2>
      <p>
        Posteljinu je najbolje prati jednom sedmično. Ako krevet koristite rjeđe, na primjer kad ste
        često na putu, dovoljno je svake dvije sedmice. Jastučnice perite sedmično, jer su najbliže
        licu i kosi.
      </p>
      <p>
        Češće pranje ima smisla ljeti, kad se više znoji, i ako kućni ljubimac spava na krevetu.
        Može pomoći i osobama sa sezonskim alergijama.
      </p>

      <h2 id="pranje">Kako prati posteljinu</h2>
      <p>
        Prije svakog pranja pogledajte deklaraciju na posteljini. Na njoj su temperatura i način
        pranja za taj materijal. Svijetlu posteljinu perite odvojeno od tamne, da se boja ne bi
        prenijela.
      </p>

      <h3>Temperatura</h3>
      <p>
        Viša temperatura bolje uklanja nečistoću, ali stalno pranje na vrlo vrućoj vodi brže troši
        pamučna vlakna. Posteljina se tada brže skuplja i blijedi. Za redovno pranje birajte nižu
        temperaturu koju deklaracija dozvoljava, a višu ostavite za povremeno temeljno pranje, na
        primjer poslije bolesti u kući. Za bijelu pamučnu posteljinu to je najčešće 60°C. Više o
        tome u članku{" "}
        <Link href="/blog/kako-bijela-posteljina-ostaje-bijela/">
          Kako bijela posteljina ostaje bijela
        </Link>
        .
      </p>

      <h3>Deterdžent i omekšivač</h3>
      <p>
        Više deterdženta ne znači čistiju posteljinu. Višak se teže ispere i ostaje u tkanini i u
        mašini. Doza s pakovanja je dovoljna.
      </p>
      <p>
        Omekšivač koristite rijetko ili nikako. On ostavlja tanak sloj na vlaknima, pa tkanina
        djeluje mekše, ali slabije diše i slabije upija vlagu. Taj sloj se taloži i u samoj mašini.
      </p>

      <h3>Ne pretrpavajte mašinu</h3>
      <p>
        Slifer i čaršaf zauzimaju mnogo prostora u bubnju. U pretrpanoj mašini veš se ne pomjera
        dovoljno, pa se neravnomjerno opere i ostaju tragovi deterdženta. Perite manje komada
        odjednom, a za veliku bračnu posteljinu uključite dodatno ispiranje ako ga mašina ima.
      </p>

      <h2 id="susenje">Sušenje i peglanje</h2>
      <p>
        Posteljinu izvadite iz mašine odmah poslije pranja. Ako dugo stoji mokra u bubnju, gužva se
        i može poprimiti miris vlage. Prije sušenja je dobro istresite i prostrite ravno, da se manje
        gužva.
      </p>
      <p>
        Sušenje na zraku je nježnije za tkaninu. Ako koristite mašinu za sušenje, pratite
        deklaraciju i ne sušite duže nego što treba. Najvažnije je da posteljina bude potpuno suha
        prije nego što je složite u ormar.
      </p>
      <p>
        Pamučna posteljina se najlakše pegla dok je još blago vlažna. Peglanje nije obavezno, ali
        daje uredniji izgled, posebno kod bijele posteljine i ravnih čaršafa.
      </p>

      <h2 id="cuvanje">Kako čuvati posteljinu</h2>
      <p>
        Posteljinu čuvajte na suhom i hladnom mjestu, u platnu, a ne u plastici. Plastična kesa ili
        zatvorena kutija zadržavaju vlagu. Posteljina tada poprimi miris ustajalosti, može požutjeti
        ili dobiti fleke od plijesni.
      </p>
      <ul>
        <li>
          <strong>Platnena vreća ili korpa</strong> umjesto plastike, da tkanina diše.
        </li>
        <li>
          <strong>Cijeli set u jednoj jastučnici:</strong> Slifer, čaršaf i drugu jastučnicu složite
          i stavite u jastučnicu iz istog seta. Tako je set uvijek na okupu.
        </li>
        <li>
          <strong>Labavo složeno</strong>, bez jakog pritiskanja, da ne ostanu oštri pregibi.
        </li>
        <li>
          <strong>Ne na betonu</strong> ni uz vlažan zid, jer beton prenosi vlagu.
        </li>
      </ul>
      <p>
        Ako posteljinu dugo ne koristite, povremeno provjerite ormar. Ako osjetite vlagu, operite je i
        dobro osušite prije upotrebe.
      </p>

      <h2 id="damast">Njega pamučnog damasta</h2>
      <p>
        Pamučni damast je gusta, izdržljiva tkanina, pa za njega važi sve navedeno iznad. Kod damasta
        s uzorkom, kao što je{" "}
        <Link href="/shop/posteljina-od-damasta-bracna/">
          Posteljina od damasta — bračna
        </Link>
        , uzorak je utkan u tkaninu, a ne štampan. Zato se ne gubi ni nakon čestog pranja.
      </p>
      <p>
        Naša damast linija, i bračna i{" "}
        <Link href="/shop/posteljina-od-damasta-uska-linija/">uska linija</Link>, podnosi pranje do
        95°C. To je korisno za povremenu dezinfekciju, ali za svakodnevno pranje nije potrebno. Za
        glat liniju pratite temperaturu s deklaracije.
      </p>
      <figure>
        {/* eslint-disable-next-line @next/next/no-img-element -- lokalna slika, isti obrazac kao ostatak sajta */}
        <img
          src="/images/products/glat-single-5-detalj.webp"
          alt="Detalj bijele posteljine od glatkog damasta na Single krevetu"
          loading="lazy"
        />
        <figcaption>Posteljina od glatkog damasta na Single krevetu</figcaption>
      </figure>
      <p>
        Glatki damast iz hotelske linije, na primjer{" "}
        <Link href="/shop/posteljina-od-damasta-glat-bracna/">
          Posteljina od damasta glat — bračna
        </Link>
        , ima gustoću tkanja TC250 i težinu 180 g/m². Napravljen je za smještaj u kojem se posteljina
        mijenja i pere nakon svakog gosta, pa dobro podnosi učestalo pranje. I ovdje vrijedi isto
        pravilo: manje omekšivača i mašina koja nije pretrpana.
      </p>

      <h2 id="cesta-pitanja">Česta pitanja</h2>
      <details>
        <summary>Na kojoj temperaturi prati pamučnu posteljinu?</summary>
        <p>
          Na temperaturi s deklaracije. Za redovno pranje birajte nižu dozvoljenu temperaturu, a
          višu ostavite za povremeno temeljno pranje. Naša damast linija podnosi do 95°C.
        </p>
      </details>
      <details>
        <summary>Treba li koristiti omekšivač za posteljinu?</summary>
        <p>
          Bolje rijetko ili nikako. Omekšivač ostavlja sloj na vlaknima, pa tkanina slabije diše i
          upija, a taj sloj se taloži i u mašini.
        </p>
      </details>
      <details>
        <summary>Zašto posteljina u ormaru miriše na vlagu?</summary>
        <p>
          Najčešće zato što nije bila potpuno suha kad je složena, ili zato što stoji u plastici koja
          zadržava vlagu. Operite je, dobro osušite i čuvajte u platnenoj vreći na suhom mjestu.
        </p>
      </details>
      <details>
        <summary>Koliko često mijenjati jastučnice?</summary>
        <p>
          Jednom sedmično, kao i ostatak posteljine. Ako imate osjetljivu kožu ili alergije, možete i
          češće.
        </p>
      </details>

      <h2 id="zakljucak">Zaključak</h2>
      <p>
        Održavanje posteljine svodi se na nekoliko navika: pranje jednom sedmično, temperatura prema
        deklaraciji, malo deterdženta, bez omekšivača i mašina koja nije pretrpana. Posteljinu
        spremite tek kad je potpuno suha i čuvajte je u platnu. Ako tražite posteljinu koja dobro
        podnosi česta pranja, pogledajte{" "}
        <Link href="/shop/">posteljinu od pamučnog damasta</Link>, a za izbor prave veličine vodič{" "}
        <Link href="/blog/dimenzije-posteljine/">Dimenzije posteljine: koja za koji krevet</Link>.
      </p>
    </>
  );
}
