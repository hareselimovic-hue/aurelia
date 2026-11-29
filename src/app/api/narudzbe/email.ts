// Slanje mailova nakon narudžbe — vidi route.ts TODO (23.08.2026): email je JEDINI kanal potvrde
// obećan kupcu na checkout formi, i jedini način da vlasnik sazna za novu narudžbu (nema telefona).
// Provajder: Resend, domen aurelia.ba verifikovan (DKIM + SPF na send.aurelia.ba poddomenu).
//
// HTML je namjerno table-based sa isključivo inline stilovima (23.08.2026, korisnički zahtjev za
// ljepšim izgledom) — mail klijenti (pogotovo Outlook desktop) ignorišu <style> blokove i moderni
// CSS (flex/grid), pa je tabela jedini layout koji pouzdano izgleda isto svugdje. Iz istog razloga
// nema web fonta (Fraunces/DM Sans sa sajta) — Georgia/system-ui fallback je jedino što je garantovano
// dostupno bez učitavanja eksternog resursa koji većina klijenata blokira po defaultu.

import { Resend } from "resend";

import { formatPrice } from "@/lib/format";

import type { NacinPlacanja, NarudzbaKupac, NarudzbaStavka } from "./types";

const OD_ADRESA = "Aurelia <narudzbe@aurelia.ba>";
const VLASNIK_EMAIL = "info@aurelia.ba";

// Paleta preuzeta iz globals.css (--background, --foreground, --primary, --secondary, --accent) —
// isti brend izgled kao na sajtu, samo hex umjesto OKLCH (mail klijenti ne podržavaju oklch()).
const BOJA = {
  pozadinaStranice: "#F1EAE0",
  pozadinaKartice: "#FFFFFF",
  tamna: "#2A2521",
  bronza: "#8A6634",
  bronzaTamnija: "#6E4F26",
  tekst: "#2A2521",
  tekstMuted: "#7A7267",
  granica: "#EFE2C5",
  kutijaBg: "#FAF6F0",
};

const NAZIVI_NACINA_PLACANJA: Record<NacinPlacanja, string> = {
  pouzece: "Pouzeće",
  "bankovni-transfer": "Bankovni transfer",
  kartica: "Kartica (online plaćanje)",
};

function getResendKlijent(): Resend | null {
  const kljuc = process.env.RESEND_API_KEY;
  if (!kljuc) return null;
  return new Resend(kljuc);
}

type NarudzbaZaEmail = {
  brojNarudzbe: string;
  kupac: NarudzbaKupac;
  nacinPlacanja: NacinPlacanja;
  stavke: NarudzbaStavka[];
  popust?: { kod: string; procenat: number; iznos: number } | null;
  // `ukupnaCijena` ovdje je već KONAČAN iznos (stavke + dostava, izračunato u route.ts) — dostava
  // se prosljeđuje odvojeno samo da se prikaže kao svoj red u tabeli/tekstu maila.
  cijenaDostave: number;
  ukupnaCijena: number;
};

function stavkeHtmlRedovi(stavke: NarudzbaStavka[]): string {
  return stavke
    .map(
      (s, i) => `
      <tr>
        <td style="padding:14px 0;border-top:${i === 0 ? "none" : `1px solid ${BOJA.granica}`};font-family:Georgia,'Times New Roman',serif;font-size:15px;color:${BOJA.tekst};">
          ${s.naziv}${s.dimenzija ? `<br><span style="font-family:Arial,Helvetica,sans-serif;font-size:12px;color:${BOJA.tekstMuted};">${s.dimenzija}</span>` : ""}
        </td>
        <td align="center" style="padding:14px 0;border-top:${i === 0 ? "none" : `1px solid ${BOJA.granica}`};font-family:Arial,Helvetica,sans-serif;font-size:13px;color:${BOJA.tekstMuted};white-space:nowrap;">
          ${s.kolicina}×
        </td>
        <td align="right" style="padding:14px 0;border-top:${i === 0 ? "none" : `1px solid ${BOJA.granica}`};font-family:Arial,Helvetica,sans-serif;font-size:14px;color:${BOJA.tekst};white-space:nowrap;">
          ${formatPrice(s.cijenaPoKomadu * s.kolicina)}
        </td>
      </tr>`
    )
    .join("");
}

function stavkeTekst(stavke: NarudzbaStavka[]): string {
  return stavke
    .map(
      (s) =>
        `- ${s.naziv}${s.dimenzija ? ` (${s.dimenzija})` : ""} x${s.kolicina} @ ${formatPrice(s.cijenaPoKomadu)} = ${formatPrice(s.cijenaPoKomadu * s.kolicina)}`
    )
    .join("\n");
}

function popustTekst(narudzba: NarudzbaZaEmail): string {
  return narudzba.popust
    ? `Popust (${narudzba.popust.kod}, ${narudzba.popust.procenat}%): −${formatPrice(narudzba.popust.iznos)}\n`
    : "";
}

function stavkeTabela(narudzba: NarudzbaZaEmail): string {
  const { stavke, popust, cijenaDostave, ukupnaCijena } = narudzba;
  return `
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">
      ${stavkeHtmlRedovi(stavke)}
      ${
        popust
          ? `<tr>
        <td colspan="2" style="padding:12px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:13px;color:${BOJA.tekstMuted};">
          Popust (${popust.kod}, ${popust.procenat}%)
        </td>
        <td align="right" style="padding:12px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:14px;color:${BOJA.bronzaTamnija};white-space:nowrap;">
          −${formatPrice(popust.iznos)}
        </td>
      </tr>`
          : ""
      }
      <tr>
        <td colspan="2" style="padding:12px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:13px;color:${BOJA.tekstMuted};">
          Dostava
        </td>
        <td align="right" style="padding:12px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:14px;color:${BOJA.tekst};white-space:nowrap;">
          ${cijenaDostave === 0 ? "Besplatno" : formatPrice(cijenaDostave)}
        </td>
      </tr>
      <tr>
        <td colspan="2" style="padding:16px 0 0;border-top:2px solid ${BOJA.bronza};font-family:Arial,Helvetica,sans-serif;font-size:14px;font-weight:bold;color:${BOJA.tekst};">
          Ukupno
        </td>
        <td align="right" style="padding:16px 0 0;border-top:2px solid ${BOJA.bronza};font-family:Arial,Helvetica,sans-serif;font-size:17px;font-weight:bold;color:${BOJA.bronzaTamnija};white-space:nowrap;">
          ${formatPrice(ukupnaCijena)}
        </td>
      </tr>
    </table>`;
}

/** Sivo-bijela info kutija (bg kutijaBg) sa label/vrijednost redovima — koristi se za dostavu i za podatke kupca. */
function infoKutija(redovi: { label: string; vrijednost: string }[]): string {
  const stavkeHtml = redovi
    .map(
      (r) => `
      <tr>
        <td style="padding:4px 12px 4px 0;font-family:Arial,Helvetica,sans-serif;font-size:12px;color:${BOJA.tekstMuted};white-space:nowrap;vertical-align:top;">
          ${r.label}
        </td>
        <td style="padding:4px 0;font-family:Arial,Helvetica,sans-serif;font-size:14px;color:${BOJA.tekst};">
          ${r.vrijednost}
        </td>
      </tr>`
    )
    .join("");
  return `
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;background-color:${BOJA.kutijaBg};border-radius:8px;">
      <tr>
        <td style="padding:18px 20px;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">
            ${stavkeHtml}
          </table>
        </td>
      </tr>
    </table>`;
}

/**
 * Zajednička ljuska (header sa wordmarkom + footer) za oba tipa maila. Tekstualni "AURELIA" wordmark
 * umjesto <img> loga — mail klijenti po defaultu blokiraju slike dok korisnik ne klikne "prikaži
 * slike", pa bi header inače bio prazan pri prvom otvaranju.
 */
function emailShell(opts: { pretpregled: string; naslov: string; sadrzaj: string }): string {
  return `<!DOCTYPE html>
<html lang="bs">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="color-scheme" content="light" />
    <title>${opts.naslov}</title>
  </head>
  <body style="margin:0;padding:0;background-color:${BOJA.pozadinaStranice};">
    <div style="display:none;max-height:0;overflow:hidden;opacity:0;mso-hide:all;">
      ${opts.pretpregled}
    </div>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:${BOJA.pozadinaStranice};">
      <tr>
        <td align="center" style="padding:32px 16px;">
          <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background-color:${BOJA.pozadinaKartice};border-radius:12px;overflow:hidden;">
            <tr>
              <td align="center" style="background-color:${BOJA.tamna};padding:28px 24px;">
                <span style="font-family:Georgia,'Times New Roman',serif;font-size:24px;letter-spacing:4px;color:${BOJA.bronza};">AURELIA</span>
                <div style="font-family:Arial,Helvetica,sans-serif;font-size:10px;letter-spacing:2px;text-transform:uppercase;color:#B8AFA0;margin-top:6px;">
                  Premium posteljina
                </div>
              </td>
            </tr>
            <tr>
              <td style="padding:36px 32px;">
                ${opts.sadrzaj}
              </td>
            </tr>
            <tr>
              <td style="padding:20px 32px 28px;border-top:1px solid ${BOJA.granica};">
                <p style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:1.6;color:${BOJA.tekstMuted};">
                  Aurelia · Bosna i Hercegovina<br />
                  <a href="mailto:info@aurelia.ba" style="color:${BOJA.bronza};text-decoration:none;">info@aurelia.ba</a>
                  &nbsp;·&nbsp;
                  <a href="https://aurelia.ba/" style="color:${BOJA.bronza};text-decoration:none;">aurelia.ba</a>
                </p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

/** Potvrda kupcu — obećana na checkout formi kao JEDINI kanal potvrde (nema telefonskog fallbacka). */
export async function posaljiPotvrduKupcu(narudzba: NarudzbaZaEmail): Promise<void> {
  const resend = getResendKlijent();
  if (!resend) {
    console.error(
      `RESEND_API_KEY nije postavljen — potvrda za narudžbu ${narudzba.brojNarudzbe} NIJE poslana kupcu.`
    );
    return;
  }

  const nacinPlacanjaNaziv = NAZIVI_NACINA_PLACANJA[narudzba.nacinPlacanja];

  const sadrzaj = `
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;margin-bottom:8px;">
      <tr>
        <td>
          <span style="display:inline-block;padding:4px 12px;background-color:${BOJA.granica};color:${BOJA.bronzaTamnija};font-family:Arial,Helvetica,sans-serif;font-size:11px;font-weight:bold;letter-spacing:0.5px;border-radius:20px;">
            NARUDŽBA #${narudzba.brojNarudzbe}
          </span>
        </td>
      </tr>
    </table>
    <h1 style="margin:16px 0 8px;font-family:Georgia,'Times New Roman',serif;font-weight:normal;font-size:24px;color:${BOJA.tekst};">
      Hvala na narudžbi, ${narudzba.kupac.imePrezime}!
    </h1>
    <p style="margin:0 0 28px;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.7;color:${BOJA.tekstMuted};">
      Narudžba je potvrđena. Informacije o isporuci šaljemo na ovu istu email adresu čim paket bude spreman za slanje.
    </p>
    ${stavkeTabela(narudzba)}
    <div style="height:24px;line-height:24px;font-size:1px;">&nbsp;</div>
    ${infoKutija([
      { label: "Plaćanje", vrijednost: nacinPlacanjaNaziv },
      {
        label: "Dostava na",
        vrijednost: `${narudzba.kupac.adresa}, ${narudzba.kupac.postanskiBroj} ${narudzba.kupac.grad}`,
      },
    ])}
    <p style="margin:28px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:1.6;color:${BOJA.tekstMuted};">
      Pitanja o narudžbi? Samo odgovorite direktno na ovaj email.
    </p>
  `;

  const html = emailShell({
    pretpregled: `Narudžba #${narudzba.brojNarudzbe} je potvrđena — ${formatPrice(narudzba.ukupnaCijena)}`,
    naslov: `Potvrda narudžbe #${narudzba.brojNarudzbe}`,
    sadrzaj,
  });

  const text = `Hvala na narudžbi, ${narudzba.kupac.imePrezime}!

Vaša narudžba pod brojem #${narudzba.brojNarudzbe} je potvrđena. Informacije o isporuci šaljemo na ovu istu email adresu čim paket bude spreman za slanje.

${stavkeTekst(narudzba.stavke)}

${popustTekst(narudzba)}Dostava: ${narudzba.cijenaDostave === 0 ? "Besplatno" : formatPrice(narudzba.cijenaDostave)}
Ukupno: ${formatPrice(narudzba.ukupnaCijena)}
Način plaćanja: ${nacinPlacanjaNaziv}
Dostava na: ${narudzba.kupac.adresa}, ${narudzba.kupac.postanskiBroj} ${narudzba.kupac.grad}

Pitanja? Odgovorite direktno na ovaj email ili nam pišite na info@aurelia.ba.`;

  const { error } = await resend.emails.send({
    from: OD_ADRESA,
    to: narudzba.kupac.email,
    replyTo: VLASNIK_EMAIL,
    subject: `Potvrda narudžbe #${narudzba.brojNarudzbe} — Aurelia`,
    html,
    text,
  });

  if (error) {
    console.error(`Slanje potvrde kupcu za narudžbu ${narudzba.brojNarudzbe} nije uspjelo:`, error);
  }
}

/** Obavještenje vlasniku — jedini način da neko sazna za narudžbu dok ne postoji prava baza/admin. */
export async function posaljiObavjestenjeVlasniku(narudzba: NarudzbaZaEmail): Promise<void> {
  const resend = getResendKlijent();
  if (!resend) {
    console.error(
      `RESEND_API_KEY nije postavljen — obavještenje za narudžbu ${narudzba.brojNarudzbe} NIJE poslano vlasniku.`
    );
    return;
  }

  const nacinPlacanjaNaziv = NAZIVI_NACINA_PLACANJA[narudzba.nacinPlacanja];

  const sadrzaj = `
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;margin-bottom:8px;">
      <tr>
        <td>
          <span style="display:inline-block;padding:4px 12px;background-color:${BOJA.bronza};color:#FFFFFF;font-family:Arial,Helvetica,sans-serif;font-size:11px;font-weight:bold;letter-spacing:0.5px;border-radius:20px;">
            NOVA NARUDŽBA
          </span>
        </td>
      </tr>
    </table>
    <h1 style="margin:16px 0 24px;font-family:Georgia,'Times New Roman',serif;font-weight:normal;font-size:24px;color:${BOJA.tekst};">
      #${narudzba.brojNarudzbe} — ${formatPrice(narudzba.ukupnaCijena)}
    </h1>
    ${stavkeTabela(narudzba)}
    <div style="height:24px;line-height:24px;font-size:1px;">&nbsp;</div>
    ${infoKutija([
      { label: "Kupac", vrijednost: narudzba.kupac.imePrezime },
      {
        label: "Email",
        vrijednost: `<a href="mailto:${narudzba.kupac.email}" style="color:${BOJA.bronzaTamnija};">${narudzba.kupac.email}</a>`,
      },
      {
        label: "Telefon",
        vrijednost: `<a href="tel:${narudzba.kupac.telefon.replace(/\s/g, "")}" style="color:${BOJA.bronzaTamnija};">${narudzba.kupac.telefon}</a>`,
      },
      {
        label: "Adresa",
        vrijednost: `${narudzba.kupac.adresa}, ${narudzba.kupac.postanskiBroj} ${narudzba.kupac.grad}`,
      },
      { label: "Plaćanje", vrijednost: nacinPlacanjaNaziv },
      ...(narudzba.kupac.napomena
        ? [{ label: "Napomena", vrijednost: narudzba.kupac.napomena }]
        : []),
    ])}
    <p style="margin:28px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:1.6;color:${BOJA.tekstMuted};">
      Odgovorite direktno na ovaj email da kontaktirate kupca.
    </p>
  `;

  const html = emailShell({
    pretpregled: `Nova narudžba #${narudzba.brojNarudzbe} — ${formatPrice(narudzba.ukupnaCijena)} od ${narudzba.kupac.imePrezime}`,
    naslov: `Nova narudžba #${narudzba.brojNarudzbe}`,
    sadrzaj,
  });

  const text = `Nova narudžba #${narudzba.brojNarudzbe}

${stavkeTekst(narudzba.stavke)}

${popustTekst(narudzba)}Dostava: ${narudzba.cijenaDostave === 0 ? "Besplatno" : formatPrice(narudzba.cijenaDostave)}
Ukupno: ${formatPrice(narudzba.ukupnaCijena)}

Kupac: ${narudzba.kupac.imePrezime}
Email: ${narudzba.kupac.email}
Telefon: ${narudzba.kupac.telefon}
Adresa: ${narudzba.kupac.adresa}, ${narudzba.kupac.postanskiBroj} ${narudzba.kupac.grad}
Način plaćanja: ${nacinPlacanjaNaziv}${narudzba.kupac.napomena ? `\nNapomena: ${narudzba.kupac.napomena}` : ""}`;

  const { error } = await resend.emails.send({
    from: OD_ADRESA,
    to: VLASNIK_EMAIL,
    replyTo: narudzba.kupac.email,
    subject: `Nova narudžba #${narudzba.brojNarudzbe} — ${formatPrice(narudzba.ukupnaCijena)}`,
    html,
    text,
  });

  if (error) {
    console.error(
      `Slanje obavještenja vlasniku za narudžbu ${narudzba.brojNarudzbe} nije uspjelo:`,
      error
    );
  }
}

/** "Paket poslan" — okida se ručno iz /admin/narudzbe kad vlasnik označi narudžbu kao poslanu. */
export async function posaljiObavjestenjePoslano(
  narudzba: Pick<NarudzbaZaEmail, "brojNarudzbe" | "kupac">
): Promise<void> {
  const resend = getResendKlijent();
  if (!resend) {
    console.error(
      `RESEND_API_KEY nije postavljen — obavještenje o slanju za narudžbu ${narudzba.brojNarudzbe} NIJE poslano.`
    );
    return;
  }

  const sadrzaj = `
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;margin-bottom:8px;">
      <tr>
        <td>
          <span style="display:inline-block;padding:4px 12px;background-color:${BOJA.granica};color:${BOJA.bronzaTamnija};font-family:Arial,Helvetica,sans-serif;font-size:11px;font-weight:bold;letter-spacing:0.5px;border-radius:20px;">
            NARUDŽBA #${narudzba.brojNarudzbe}
          </span>
        </td>
      </tr>
    </table>
    <h1 style="margin:16px 0 8px;font-family:Georgia,'Times New Roman',serif;font-weight:normal;font-size:24px;color:${BOJA.tekst};">
      Vaš paket je poslan!
    </h1>
    <p style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.7;color:${BOJA.tekstMuted};">
      Narudžba #${narudzba.brojNarudzbe} je na putu do vas, na adresu: ${narudzba.kupac.adresa}, ${narudzba.kupac.postanskiBroj} ${narudzba.kupac.grad}.
    </p>
    <p style="margin:28px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:1.6;color:${BOJA.tekstMuted};">
      Pitanja o dostavi? Samo odgovorite direktno na ovaj email.
    </p>
  `;

  const html = emailShell({
    pretpregled: `Narudžba #${narudzba.brojNarudzbe} je poslana i na putu je do vas`,
    naslov: `Vaš paket je poslan — #${narudzba.brojNarudzbe}`,
    sadrzaj,
  });

  const text = `Vaš paket je poslan!

Narudžba #${narudzba.brojNarudzbe} je na putu do vas, na adresu: ${narudzba.kupac.adresa}, ${narudzba.kupac.postanskiBroj} ${narudzba.kupac.grad}.

Pitanja o dostavi? Samo odgovorite direktno na ovaj email.`;

  const { error } = await resend.emails.send({
    from: OD_ADRESA,
    to: narudzba.kupac.email,
    replyTo: VLASNIK_EMAIL,
    subject: `Vaš paket je poslan — narudžba #${narudzba.brojNarudzbe}`,
    html,
    text,
  });

  if (error) {
    console.error(
      `Slanje obavještenja o slanju za narudžbu ${narudzba.brojNarudzbe} nije uspjelo:`,
      error
    );
  }
}

/**
 * Promo kod iz popupa "ostavi email, dobij 10%" (korisnik, 19.11.2026). Vraća false ako slanje nije
 * uspjelo — popup tada kupcu kaže da pokuša ponovo (kod se vidi i u popupu, ali mail je obećan).
 */
export async function posaljiPromoKodKupcu(opts: {
  email: string;
  kod: string;
  procenat: number;
}): Promise<boolean> {
  const resend = getResendKlijent();
  if (!resend) {
    console.error(`RESEND_API_KEY nije postavljen — promo kod ${opts.kod} NIJE poslan na ${opts.email}.`);
    return false;
  }

  const link = `https://aurelia.ba/shop/?promo=${encodeURIComponent(opts.kod)}`;

  const sadrzaj = `
    <h1 style="margin:0 0 8px;font-family:Georgia,'Times New Roman',serif;font-weight:normal;font-size:24px;color:${BOJA.tekst};">
      Vaš popust od ${opts.procenat}%
    </h1>
    <p style="margin:0 0 24px;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.7;color:${BOJA.tekstMuted};">
      Hvala što ste se prijavili. Unesite ovaj kod pri plaćanju i dobijate ${opts.procenat}% popusta na proizvode u korpi.
    </p>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;background-color:${BOJA.kutijaBg};border:1px dashed ${BOJA.bronza};border-radius:8px;">
      <tr>
        <td align="center" style="padding:22px 16px;font-family:Georgia,'Times New Roman',serif;font-size:28px;letter-spacing:3px;color:${BOJA.bronzaTamnija};">
          ${opts.kod}
        </td>
      </tr>
    </table>
    <table role="presentation" cellpadding="0" cellspacing="0" style="margin:28px auto 0;">
      <tr>
        <td align="center" style="background-color:#3F5F7A;border-radius:8px;">
          <a href="${link}" style="display:inline-block;padding:14px 28px;font-family:Arial,Helvetica,sans-serif;font-size:14px;font-weight:bold;color:#FFFFFF;text-decoration:none;">
            Kupujte s popustom
          </a>
        </td>
      </tr>
    </table>
    <p style="margin:28px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:1.6;color:${BOJA.tekstMuted};">
      Kod važi za jednu narudžbu. Klikom na dugme kod se automatski primjenjuje u korpi. Popust se ne odnosi na dostavu.
    </p>
  `;

  const html = emailShell({
    pretpregled: `Vaš kod za ${opts.procenat}% popusta: ${opts.kod}`,
    naslov: `Vaš popust od ${opts.procenat}%`,
    sadrzaj,
  });

  const text = `Hvala što ste se prijavili!

Vaš kod za ${opts.procenat}% popusta: ${opts.kod}

Unesite ga pri plaćanju na aurelia.ba ili otvorite ovaj link i kod će biti automatski primijenjen:
${link}

Kod važi za jednu narudžbu. Popust se ne odnosi na dostavu.`;

  const { error } = await resend.emails.send({
    from: OD_ADRESA,
    to: opts.email,
    replyTo: VLASNIK_EMAIL,
    subject: `Vaš kod za ${opts.procenat}% popusta — Aurelia`,
    html,
    text,
  });

  if (error) {
    console.error(`Slanje promo koda ${opts.kod} na ${opts.email} nije uspjelo:`, error);
    return false;
  }
  return true;
}

/**
 * Podsjetnik 2 dana nakon dodjele ako kod još nije iskorišten (korisnik, 24.11.2026). Šalje ga
 * dnevni cron /api/cron/podsjetnik-kod/. Vraća false ako slanje nije uspjelo (cron tada pokuša sutra).
 */
export async function posaljiPodsjetnikKoda(opts: {
  email: string;
  kod: string;
  procenat: number;
}): Promise<boolean> {
  const resend = getResendKlijent();
  if (!resend) {
    console.error(`RESEND_API_KEY nije postavljen — podsjetnik za ${opts.kod} NIJE poslan.`);
    return false;
  }

  const link = `https://aurelia.ba/shop/?promo=${encodeURIComponent(opts.kod)}`;

  const sadrzaj = `
    <h1 style="margin:0 0 8px;font-family:Georgia,'Times New Roman',serif;font-weight:normal;font-size:24px;color:${BOJA.tekst};">
      Vaš popust od ${opts.procenat}% još čeka
    </h1>
    <p style="margin:0 0 24px;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.7;color:${BOJA.tekstMuted};">
      Prije dva dana ste dobili lični kod za ${opts.procenat}% popusta, ali ga još niste iskoristili.
      Posteljina, peškiri i čaršafi od 100% pamuka — dostava po cijeloj BiH, plaćanje pouzećem.
    </p>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;background-color:${BOJA.kutijaBg};border:1px dashed ${BOJA.bronza};border-radius:8px;">
      <tr>
        <td align="center" style="padding:22px 16px;font-family:Georgia,'Times New Roman',serif;font-size:28px;letter-spacing:3px;color:${BOJA.bronzaTamnija};">
          ${opts.kod}
        </td>
      </tr>
    </table>
    <table role="presentation" cellpadding="0" cellspacing="0" style="margin:28px auto 0;">
      <tr>
        <td align="center" style="background-color:#3F5F7A;border-radius:8px;">
          <a href="${link}" style="display:inline-block;padding:14px 28px;font-family:Arial,Helvetica,sans-serif;font-size:14px;font-weight:bold;color:#FFFFFF;text-decoration:none;">
            Iskoristite popust
          </a>
        </td>
      </tr>
    </table>
    <p style="margin:28px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:1.6;color:${BOJA.tekstMuted};">
      Klikom na dugme kod se automatski primjenjuje u korpi. Kod važi za jednu narudžbu, popust se ne odnosi na dostavu.
      Ovo je jedini podsjetnik koji šaljemo za ovaj kod.
    </p>
  `;

  const html = emailShell({
    pretpregled: `Vaš kod ${opts.kod} za ${opts.procenat}% popusta još nije iskorišten`,
    naslov: `Vaš popust od ${opts.procenat}% još čeka`,
    sadrzaj,
  });

  const text = `Vaš popust od ${opts.procenat}% još čeka

Prije dva dana ste dobili lični kod za ${opts.procenat}% popusta, ali ga još niste iskoristili.

Kod: ${opts.kod}

Otvorite ovaj link i kod će biti automatski primijenjen u korpi:
${link}

Kod važi za jednu narudžbu. Popust se ne odnosi na dostavu. Ovo je jedini podsjetnik koji šaljemo za ovaj kod.`;

  const { error } = await resend.emails.send({
    from: OD_ADRESA,
    to: opts.email,
    replyTo: VLASNIK_EMAIL,
    subject: `Vaš popust od ${opts.procenat}% još čeka — Aurelia`,
    html,
    text,
  });

  if (error) {
    console.error(`Podsjetnik za kod ${opts.kod} na ${opts.email} nije poslan:`, error);
    return false;
  }
  return true;
}

function esc(t: string): string {
  return t
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function dugme(href: string, tekst: string, boja = "#3F5F7A"): string {
  return `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:20px auto 0;">
      <tr>
        <td align="center" style="background-color:${boja};border-radius:8px;">
          <a href="${href}" style="display:inline-block;padding:14px 28px;font-family:Arial,Helvetica,sans-serif;font-size:14px;font-weight:bold;color:#FFFFFF;text-decoration:none;">${tekst}</a>
        </td>
      </tr>
    </table>`;
}

/**
 * Mail nakon isporuke (korisnik, 26.11.2026): recenzija + lični link za prijatelje. Link za prijatelje
 * NE zavisi od recenzije. Šalje ga dnevni cron (src/lib/cron-poslovi.ts) 4 dana nakon "poslano".
 */
export async function posaljiMailNakonIsporuke(opts: {
  email: string;
  ime: string;
  linkRecenzije: string;
  linkPreporuke: string;
  /** Stranica za dijeljenje bez ?na= (vidi linkPodijeli u preporuke-konstante.ts). */
  linkPodijeli: string;
  procenat: number;
  maksPrijatelja: number;
}): Promise<boolean> {
  const resend = getResendKlijent();
  if (!resend) {
    console.error(`RESEND_API_KEY nije postavljen — mail nakon isporuke NIJE poslan na ${opts.email}.`);
    return false;
  }

  // Gmail blokira viber:// i prepravlja wa.me — dugmad vode na našu stranicu koja otvara aplikaciju.
  const viber = `${opts.linkPodijeli}?na=viber`;
  const whatsapp = `${opts.linkPodijeli}?na=whatsapp`;

  const sadrzaj = `
    <h1 style="margin:0 0 8px;font-family:Georgia,'Times New Roman',serif;font-weight:normal;font-size:24px;color:${BOJA.tekst};">
      ${esc(opts.ime)}, nadamo se da ste zadovoljni
    </h1>
    <p style="margin:0 0 24px;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.7;color:${BOJA.tekstMuted};">
      Hvala što ste kupili kod nas — nadamo se da vam je narudžba stigla uredno i da uživate u njoj.
      Kao zahvalu, imamo mali poklon koji možete podijeliti.
    </p>

    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;background-color:${BOJA.kutijaBg};border:1px solid ${BOJA.granica};border-radius:8px;">
      <tr>
        <td style="padding:24px 22px;">
          <p style="margin:0 0 6px;font-family:Georgia,'Times New Roman',serif;font-size:19px;color:${BOJA.tekst};">
            Poklonite prijatelju ${opts.procenat}%
          </p>
          <p style="margin:0 0 16px;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.7;color:${BOJA.tekstMuted};">
            Pošaljite svoj lični link prijateljima. Oni dobijaju <strong style="color:${BOJA.tekst};">${opts.procenat}% na prvu narudžbu</strong>,
            a vi za svakog ko naruči dobijate <strong style="color:${BOJA.tekst};">svoj kod za ${opts.procenat}%</strong> — do ${opts.maksPrijatelja} prijatelja, svaki kod posebno na mail.
          </p>
          <p style="margin:0;padding:12px 14px;background-color:#FFFFFF;border:1px dashed ${BOJA.bronza};border-radius:6px;font-family:Arial,Helvetica,sans-serif;font-size:14px;color:${BOJA.bronzaTamnija};word-break:break-all;">
            <a href="${opts.linkPodijeli}" style="color:${BOJA.bronzaTamnija};text-decoration:none;">${opts.linkPreporuke.replace("https://", "")}</a>
          </p>
          <p style="margin:8px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:12px;color:${BOJA.tekstMuted};">
            Ovaj link je za vaše prijatelje — vama ne daje popust.
          </p>
          <table role="presentation" cellpadding="0" cellspacing="0" style="margin-top:14px;">
            <tr>
              <td style="background-color:#7360F2;border-radius:8px;">
                <a href="${viber}" style="display:inline-block;padding:11px 18px;font-family:Arial,Helvetica,sans-serif;font-size:13px;font-weight:bold;color:#FFFFFF;text-decoration:none;">Pošalji na Viber</a>
              </td>
              <td style="width:10px;"></td>
              <td style="background-color:#25D366;border-radius:8px;">
                <a href="${whatsapp}" style="display:inline-block;padding:11px 18px;font-family:Arial,Helvetica,sans-serif;font-size:13px;font-weight:bold;color:#FFFFFF;text-decoration:none;">Pošalji na WhatsApp</a>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>

    <p style="margin:36px 0 0;font-family:Georgia,'Times New Roman',serif;font-size:19px;color:${BOJA.tekst};text-align:center;">
      Ostavite recenziju
    </p>
    <p style="margin:6px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.7;color:${BOJA.tekstMuted};text-align:center;">
      Vaše mišljenje nam puno znači, a drugim kupcima pomaže da odaberu. Traje 30 sekundi.
    </p>
    ${dugme(opts.linkRecenzije, "Ocijenite kupovinu")}
  `;

  const html = emailShell({
    pretpregled: "Hvala što ste kupili kod nas — nekoliko riječi od Aurelije",
    naslov: "Nadamo se da ste zadovoljni",
    sadrzaj,
  });

  const text = `${opts.ime}, nadamo se da ste zadovoljni

Hvala što ste kupili kod nas. Kao zahvalu, imamo mali poklon koji možete podijeliti.

Poklonite prijatelju ${opts.procenat}%
Pošaljite svoj lični link prijateljima — oni dobijaju ${opts.procenat}% na prvu narudžbu, a vi za svakog ko naruči dobijate svoj kod za ${opts.procenat}% (do ${opts.maksPrijatelja} prijatelja).
Pošaljite im ovaj link: ${opts.linkPreporuke}
Ili otvorite stranicu za dijeljenje: ${opts.linkPodijeli}

Ostavite recenziju (30 sekundi):
${opts.linkRecenzije}`;

  const { error } = await resend.emails.send({
    from: OD_ADRESA,
    to: opts.email,
    replyTo: VLASNIK_EMAIL,
    subject: "Nadamo se da ste zadovoljni narudžbom",
    html,
    text,
  });

  if (error) {
    console.error(`Mail nakon isporuke na ${opts.email} nije poslan:`, error);
    return false;
  }
  return true;
}

/** Nagrada kupcu kad prijatelj naruči preko njegovog linka — svaki prijatelj = poseban kod i mail. */
export async function posaljiNagraduPreporuke(opts: {
  email: string;
  kod: string;
  procenat: number;
  imePrijatelja: string;
  redniBroj: number;
  maksPrijatelja: number;
  vaziDo: Date;
}): Promise<boolean> {
  const resend = getResendKlijent();
  if (!resend) {
    console.error(`RESEND_API_KEY nije postavljen — nagrada ${opts.kod} NIJE poslana.`);
    return false;
  }

  const link = `https://aurelia.ba/shop/?promo=${encodeURIComponent(opts.kod)}`;
  const datum = opts.vaziDo.toLocaleDateString("bs-BA", {
    day: "numeric",
    month: "numeric",
    year: "numeric",
    timeZone: "Europe/Sarajevo",
  });
  const preostalo = opts.maksPrijatelja - opts.redniBroj;

  const sadrzaj = `
    <h1 style="margin:0 0 8px;font-family:Georgia,'Times New Roman',serif;font-weight:normal;font-size:24px;color:${BOJA.tekst};">
      Hvala na preporuci!
    </h1>
    <p style="margin:0 0 24px;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.7;color:${BOJA.tekstMuted};">
      ${esc(opts.imePrijatelja)} je naručio/la preko vašeg linka. Kao zahvalu, evo vašeg koda za
      <strong style="color:${BOJA.tekst};">${opts.procenat}% popusta</strong> na sljedeću narudžbu.
    </p>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;background-color:${BOJA.kutijaBg};border:1px dashed ${BOJA.bronza};border-radius:8px;">
      <tr>
        <td align="center" style="padding:22px 16px;font-family:Georgia,'Times New Roman',serif;font-size:28px;letter-spacing:3px;color:${BOJA.bronzaTamnija};">
          ${opts.kod}
        </td>
      </tr>
    </table>
    ${dugme(link, "Iskoristite popust")}
    <p style="margin:28px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:1.6;color:${BOJA.tekstMuted};">
      Kod važi do ${datum}, za jednu narudžbu; popust se ne odnosi na dostavu.
      ${preostalo > 0 ? `Vaš link vrijedi još za ${preostalo} prijatelja — za svakog novi kod.` : "Iskoristili ste sve preporuke — hvala vam!"}
    </p>
  `;

  const html = emailShell({
    pretpregled: `${opts.imePrijatelja} je naručio/la preko vašeg linka — vaš kod za ${opts.procenat}%`,
    naslov: "Hvala na preporuci!",
    sadrzaj,
  });

  const text = `Hvala na preporuci!

${opts.imePrijatelja} je naručio/la preko vašeg linka. Vaš kod za ${opts.procenat}% popusta: ${opts.kod}

Kod se automatski primjenjuje preko ovog linka:
${link}

Važi do ${datum}, za jednu narudžbu. Popust se ne odnosi na dostavu.`;

  const { error } = await resend.emails.send({
    from: OD_ADRESA,
    to: opts.email,
    replyTo: VLASNIK_EMAIL,
    subject: `Vaš prijatelj je naručio — evo ${opts.procenat}% za vas`,
    html,
    text,
  });

  if (error) {
    console.error(`Nagrada ${opts.kod} na ${opts.email} nije poslana:`, error);
    return false;
  }
  return true;
}

/** Obavještenje vlasniku o novoj prijavi iz popupa ("mail koji nama dođe"). */
export async function posaljiObavjestenjePrijava(opts: { email: string; kod: string }): Promise<void> {
  const resend = getResendKlijent();
  if (!resend) return;

  const { error } = await resend.emails.send({
    from: OD_ADRESA,
    to: VLASNIK_EMAIL,
    replyTo: opts.email,
    subject: `Nova prijava za popust — ${opts.email}`,
    text: `Nova prijava iz popupa na aurelia.ba

Email: ${opts.email}
Poslan kod: ${opts.kod}
Vrijeme: ${new Date().toISOString()}`,
  });

  if (error) {
    console.error(`Obavještenje o prijavi ${opts.email} nije poslano:`, error);
  }
}

/** Obavještenje vlasniku o novoj recenziji (korisnik, 29.11.2026) — čeka odobrenje u /admin/recenzije/. */
export async function posaljiObavjestenjeRecenzija(opts: {
  brojNarudzbe: string;
  imeKupca: string;
  email: string;
  ime: string;
  ocjene: { naziv: string; ocjena: number; komentar: string | null }[];
}): Promise<void> {
  const resend = getResendKlijent();
  if (!resend) return;

  const zvjezdice = (n: number) => "★".repeat(n) + "☆".repeat(5 - n);
  const najniza = Math.min(...opts.ocjene.map((o) => o.ocjena));
  const redovi = opts.ocjene
    .map((o) => `${zvjezdice(o.ocjena)} (${o.ocjena}/5) — ${o.naziv}${o.komentar ? `\n   "${o.komentar}"` : ""}`)
    .join("\n");

  const { error } = await resend.emails.send({
    from: OD_ADRESA,
    to: VLASNIK_EMAIL,
    replyTo: opts.email,
    subject: `Nova recenzija ${najniza <= 3 ? "⚠ " : ""}— ${opts.ime} (${opts.ocjene.map((o) => o.ocjena).join(", ")}★)`,
    text: `Nova recenzija na aurelia.ba

Kupac: ${opts.imeKupca} (${opts.email})
Prikazano ime: ${opts.ime}
Narudžba: ${opts.brojNarudzbe}

${redovi}

Recenzija čeka odobrenje: https://aurelia.ba/admin/recenzije/
Odgovorom na ovaj mail pišete direktno kupcu.`,
  });

  if (error) {
    console.error(`Obavještenje o recenziji ${opts.brojNarudzbe} nije poslano:`, error);
  }
}

/**
 * Potvrda prijave u nagradnu igru (/nagradna-igra/, korisnik 21.11.2026) + lični kod za 10% ako ga
 * email još nije iskoristio (`kod` = null → samo potvrda prijave). Vraća false ako slanje nije uspjelo.
 */
export async function posaljiPotvrduNagradneIgre(opts: {
  email: string;
  kod: string | null;
  procenat: number;
  izvlacenjeTekst: string;
  instagramUrl: string;
}): Promise<boolean> {
  const resend = getResendKlijent();
  if (!resend) {
    console.error(`RESEND_API_KEY nije postavljen — potvrda nagradne igre NIJE poslana na ${opts.email}.`);
    return false;
  }

  const link = opts.kod ? `https://aurelia.ba/shop/?promo=${encodeURIComponent(opts.kod)}` : null;

  const kodBlok = opts.kod
    ? `
    <p style="margin:28px 0 12px;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.7;color:${BOJA.tekst};">
      A dok čekate izvlačenje — vaš lični kod za <strong>${opts.procenat}% popusta</strong> na proizvode u korpi:
    </p>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;background-color:${BOJA.kutijaBg};border:1px dashed ${BOJA.bronza};border-radius:8px;">
      <tr>
        <td align="center" style="padding:22px 16px;font-family:Georgia,'Times New Roman',serif;font-size:28px;letter-spacing:3px;color:${BOJA.bronzaTamnija};">
          ${opts.kod}
        </td>
      </tr>
    </table>
    <table role="presentation" cellpadding="0" cellspacing="0" style="margin:24px auto 0;">
      <tr>
        <td align="center" style="background-color:#3F5F7A;border-radius:8px;">
          <a href="${link}" style="display:inline-block;padding:14px 28px;font-family:Arial,Helvetica,sans-serif;font-size:14px;font-weight:bold;color:#FFFFFF;text-decoration:none;">
            Kupujte s popustom
          </a>
        </td>
      </tr>
    </table>
    <p style="margin:16px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:1.6;color:${BOJA.tekstMuted};text-align:center;">
      Kod važi za jednu narudžbu i ne utiče na šanse u izvlačenju. Popust se ne odnosi na dostavu.
    </p>`
    : "";

  const sadrzaj = `
    <h1 style="margin:0 0 8px;font-family:Georgia,'Times New Roman',serif;font-weight:normal;font-size:24px;color:${BOJA.tekst};">
      Prijavljeni ste u nagradnu igru
    </h1>
    <p style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.7;color:${BOJA.tekstMuted};">
      Hvala na prijavi! Dobitnika izvlačimo ${opts.izvlacenjeTekst} i javljamo mu se na ovaj email.
      Uslov je da pratite naš <a href="${opts.instagramUrl}" style="color:${BOJA.bronzaTamnija};">Instagram profil</a> —
      provjerite da ste ga zapratili.
    </p>
    ${kodBlok}
  `;

  const html = emailShell({
    pretpregled: opts.kod
      ? `Prijavljeni ste — i evo vašeg koda za ${opts.procenat}% popusta`
      : "Prijavljeni ste u Aurelia nagradnu igru",
    naslov: "Prijava u nagradnu igru",
    sadrzaj,
  });

  const text = `Prijavljeni ste u Aurelia nagradnu igru!

Dobitnika izvlačimo ${opts.izvlacenjeTekst} i javljamo mu se na ovaj email. Uslov je da pratite naš Instagram profil: ${opts.instagramUrl}
${
  opts.kod
    ? `
Vaš lični kod za ${opts.procenat}% popusta: ${opts.kod}
Kupujte s popustom (kod se automatski primjenjuje): ${link}
Kod važi za jednu narudžbu i ne utiče na šanse u izvlačenju.`
    : ""
}`;

  const { error } = await resend.emails.send({
    from: OD_ADRESA,
    to: opts.email,
    replyTo: VLASNIK_EMAIL,
    subject: opts.kod
      ? `Prijavljeni ste + vaš kod za ${opts.procenat}% popusta — Aurelia`
      : "Prijavljeni ste u nagradnu igru — Aurelia",
    html,
    text,
  });

  if (error) {
    console.error(`Potvrda nagradne igre na ${opts.email} nije poslana:`, error);
    return false;
  }
  return true;
}
