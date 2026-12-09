import type { Brand } from "./types";
import gale from "./brands/gale";
import modelo from "./brands/modelo";

export type { Brand } from "./types";

// Toda marca nova entra nesta lista.
const BRANDS: Record<string, Brand> = { gale, modelo };

/**
 * Marca desta instalação, escolhida por NEXT_PUBLIC_BRAND no .env.local.
 * Sem a variável vale a Galé, pra instalação antiga continuar igual.
 * O Next embute o valor na hora do build: trocar de marca pede reiniciar
 * o "next dev" ou gerar um build novo.
 */
const requested = (process.env.NEXT_PUBLIC_BRAND || "gale").trim().toLowerCase();

if (!BRANDS[requested]) {
  throw new Error(
    `NEXT_PUBLIC_BRAND="${requested}" não existe. Marcas disponíveis: ${Object.keys(BRANDS).join(", ")}`,
  );
}

export const brand: Brand = BRANDS[requested];

/**
 * CSS que pinta o sistema com as cores da marca. Vai num <style> do layout
 * raiz, depois do globals.css, então sobrescreve os valores de lá.
 */
export function brandCss(b: Brand = brand): string {
  const c = b.colors;
  const accent = Object.entries(c.accent)
    .map(([shade, hex]) => `--color-amber-${shade}: ${hex};`)
    .join(" ");
  return [
    `:root { --color-bg: ${c.background}; --color-primary: ${c.primary}; --color-secondary: ${c.secondary}; ${accent} }`,
    `.dark { --color-bg: ${c.backgroundDark}; --color-primary: ${c.primaryDark}; }`,
  ].join("\n");
}
