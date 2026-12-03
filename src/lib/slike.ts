import { VARIJANTE } from "./slike-varijante";

/**
 * srcSet za lokalnu sliku ako postoje manje verzije (scripts/slike-varijante.ts), inače undefined —
 * tada <img> radi kao i prije, samo sa src. Brzina, 03.12.2026.
 */
export function srcSetZa(url: string): string | undefined {
  const v = VARIJANTE[url];
  if (!v) return undefined;
  return [
    ...v.sirine.map((s) => `${url.replace(/\.webp$/, `-${s}w.webp`)} ${s}w`),
    `${url} ${v.original}w`,
  ].join(", ");
}

/** sizes za karticu proizvoda: 1 kolona na mobilnom, 4 na desktopu (max-w-7xl). */
export const SIZES_KARTICA = "(min-width: 1280px) 300px, (min-width: 768px) 25vw, 100vw";
