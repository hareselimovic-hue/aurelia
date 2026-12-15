"use client";

// Galerija proizvodne stranice (src/app/shop/[slug]/page.tsx).
// - Mobitel (13.12.2026, korisnik): jedna kvadratna slika koja se lista prstom (scroll-snap) + red
//   sličica ispod + brojač "1 / 6". Kvadrat (ne 3:4) da naslov i cijena stanu na prvi ekran.
// - Desktop (15.12.2026, korisnik: "galerija preko desktopa ružna"): isti prikaz kao mobitel —
//   jedna kvadratna slika + strelice + brojač + red sličica, a galerija ostaje vidljiva (sticky)
//   dok se skrola opis desno. Ranije: mreža svih slika (3:4) jedna ispod druge, predugačka.
// - Klik na sliku otvara prikaz preko cijelog ekrana (07.11.2026): strelice/tastatura (← →, Esc)
//   i swipe. Placeholder slike se ne otvaraju — nema šta uvećati.

import { useState, useRef, useCallback } from "react";
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import { ChevronLeftIcon, ChevronRightIcon, XIcon } from "lucide-react";

import { PlaceholderImage } from "@/components/placeholder-image";
import { cn } from "@/lib/utils";
import { PLACEHOLDER_IMAGE } from "@/lib/products";
import { srcSetZa } from "@/lib/slike";

type Slika = { url: string; alt: string };

export function Galerija({ slike }: { slike: Slika[] }) {
  const prave = slike.filter((s) => s.url !== PLACEHOLDER_IMAGE);
  const [otvorena, setOtvorena] = useState<number | null>(null);
  const [aktivna, setAktivna] = useState(0);
  const dodirX = useRef<number | null>(null);
  const traka = useRef<HTMLDivElement>(null);
  const slicice = useRef<HTMLDivElement>(null);

  const pomjeri = (korak: number) =>
    setOtvorena((i) =>
      i === null ? i : (i + korak + prave.length) % prave.length,
    );

  // Sličica aktivne slike uvijek vidljiva u redu sličica (horizontalno, bez pomjeranja stranice).
  const pokaziSlicicu = useCallback((i: number) => {
    const red = slicice.current;
    const el = red?.children[i] as HTMLElement | undefined;
    if (!red || !el) return;
    const lijevo = el.offsetLeft - red.offsetLeft;
    if (lijevo < red.scrollLeft)
      red.scrollTo({ left: lijevo - 8, behavior: "smooth" });
    else if (lijevo + el.offsetWidth > red.scrollLeft + red.clientWidth)
      red.scrollTo({
        left: lijevo + el.offsetWidth - red.clientWidth + 8,
        behavior: "smooth",
      });
  }, []);

  const naSkrol = () => {
    const el = traka.current;
    if (!el || el.clientWidth === 0) return;
    const i = Math.round(el.scrollLeft / el.clientWidth);
    if (i !== aktivna) {
      setAktivna(i);
      pokaziSlicicu(i);
    }
  };

  const idiNa = (i: number, glatko = true) => {
    const el = traka.current;
    if (!el) return;
    el.scrollTo({
      left: i * el.clientWidth,
      behavior: glatko ? "smooth" : "auto",
    });
  };

  return (
    <div className="min-w-0 md:sticky md:top-24 md:self-start">
      <div className="group/galerija relative">
        <div
          ref={traka}
          onScroll={naSkrol}
          className={cn(
            "flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain rounded-lg",
            "[scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
          )}
        >
          {slike.map((slika, i) => {
            return (
              <div
                key={`${slika.url}-${i}`}
                className="relative aspect-square w-full shrink-0 snap-center snap-always overflow-hidden bg-muted"
              >
                {slika.url === PLACEHOLDER_IMAGE ? (
                  <PlaceholderImage alt={slika.alt} />
                ) : (
                  <button
                    type="button"
                    onClick={() => setOtvorena(prave.indexOf(slika))}
                    className="block h-full w-full cursor-zoom-in"
                    aria-label={`Uvećaj sliku: ${slika.alt}`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element -- lokalne slike, bez next/image domain configa */}
                    <img
                      src={slika.url}
                      srcSet={srcSetZa(slika.url)}
                      sizes="(min-width: 1280px) 620px, (min-width: 768px) 50vw, 100vw"
                      alt={slika.alt}
                      loading={i === 0 ? undefined : "lazy"}
                      fetchPriority={i === 0 ? "high" : undefined}
                      draggable={false}
                      className="h-full w-full object-cover"
                    />
                  </button>
                )}
              </div>
            );
          })}
        </div>

        {slike.length > 1 && (
          <span
            className="pointer-events-none absolute right-3 bottom-3 rounded-full bg-foreground/75 px-2.5 py-1 text-xs font-semibold tabular-nums text-background"
            aria-live="polite"
          >
            {aktivna + 1} / {slike.length}
          </span>
        )}

        {/* Strelice — desktop (mišem se ne može "povući" slika kao prstom). */}
        {slike.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => idiNa((aktivna - 1 + slike.length) % slike.length)}
              className="absolute top-1/2 left-3 hidden -translate-y-1/2 rounded-full bg-background/85 p-2 text-foreground shadow-sm transition-opacity hover:bg-background md:flex md:opacity-0 md:group-hover/galerija:opacity-100 md:focus-visible:opacity-100"
              aria-label="Prethodna slika"
            >
              <ChevronLeftIcon className="size-5" />
            </button>
            <button
              type="button"
              onClick={() => idiNa((aktivna + 1) % slike.length)}
              className="absolute top-1/2 right-3 hidden -translate-y-1/2 rounded-full bg-background/85 p-2 text-foreground shadow-sm transition-opacity hover:bg-background md:flex md:opacity-0 md:group-hover/galerija:opacity-100 md:focus-visible:opacity-100"
              aria-label="Sljedeća slika"
            >
              <ChevronRightIcon className="size-5" />
            </button>
          </>
        )}
      </div>

      {/* Sličice — mobitel i desktop. */}
      {slike.length > 1 && (
        <div
          ref={slicice}
          className="mt-3 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:gap-3"
          aria-label="Slike proizvoda"
        >
          {slike.map((slika, i) => (
            <button
              key={`mini-${slika.url}-${i}`}
              type="button"
              onClick={() => idiNa(i)}
              aria-label={`Slika ${i + 1} od ${slike.length}`}
              aria-current={i === aktivna ? "true" : undefined}
              className={cn(
                "relative aspect-square w-16 shrink-0 overflow-hidden rounded-md border-2 bg-muted transition-[border-color,opacity] md:w-20 md:hover:opacity-100",
                i === aktivna
                  ? "border-foreground"
                  : "border-transparent opacity-70",
              )}
            >
              {slika.url === PLACEHOLDER_IMAGE ? (
                <PlaceholderImage alt="" />
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={slika.url}
                  srcSet={srcSetZa(slika.url)}
                  sizes="80px"
                  alt=""
                  loading="lazy"
                  draggable={false}
                  className="h-full w-full object-cover"
                />
              )}
            </button>
          ))}
        </div>
      )}

      <DialogPrimitive.Root
        open={otvorena !== null}
        onOpenChange={(open) => {
          if (open) return;
          // Galerija ostaje na slici koju je kupac zadnju gledao preko cijelog ekrana.
          if (otvorena !== null) {
            const i = slike.indexOf(prave[otvorena]);
            if (i >= 0) idiNa(i, false);
          }
          setOtvorena(null);
        }}
      >
        <DialogPrimitive.Portal>
          <DialogPrimitive.Backdrop className="fixed inset-0 z-50 bg-black/90" />
          <DialogPrimitive.Popup
            className="fixed inset-0 z-50 flex items-center justify-center outline-none"
            onKeyDown={(e) => {
              if (e.key === "ArrowLeft") pomjeri(-1);
              if (e.key === "ArrowRight") pomjeri(1);
            }}
            onTouchStart={(e) => (dodirX.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              if (dodirX.current === null) return;
              const razlika = e.changedTouches[0].clientX - dodirX.current;
              if (Math.abs(razlika) > 50) pomjeri(razlika < 0 ? 1 : -1);
              dodirX.current = null;
            }}
          >
            <DialogPrimitive.Title className="sr-only">
              {otvorena !== null ? prave[otvorena]?.alt : ""}
            </DialogPrimitive.Title>

            {otvorena !== null && prave[otvorena] && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={prave[otvorena].url}
                alt={prave[otvorena].alt}
                className="max-h-[90vh] max-w-[94vw] rounded-md object-contain"
              />
            )}

            <DialogPrimitive.Close
              className="absolute top-4 right-4 rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
              aria-label="Zatvori"
            >
              <XIcon className="size-6" />
            </DialogPrimitive.Close>

            {prave.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => pomjeri(-1)}
                  className="absolute left-3 rounded-full bg-white/10 p-2 text-white hover:bg-white/20 md:left-6"
                  aria-label="Prethodna slika"
                >
                  <ChevronLeftIcon className="size-7" />
                </button>
                <button
                  type="button"
                  onClick={() => pomjeri(1)}
                  className="absolute right-3 rounded-full bg-white/10 p-2 text-white hover:bg-white/20 md:right-6"
                  aria-label="Sljedeća slika"
                >
                  <ChevronRightIcon className="size-7" />
                </button>
                <p className="absolute bottom-4 text-sm text-white/80">
                  {(otvorena ?? 0) + 1} / {prave.length}
                </p>
              </>
            )}
          </DialogPrimitive.Popup>
        </DialogPrimitive.Portal>
      </DialogPrimitive.Root>
    </div>
  );
}
