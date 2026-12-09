import { Brand } from './brand.types';
import gale from './brands/gale';
import modelo from './brands/modelo';

export type { Brand } from './brand.types';

// Toda marca nova entra nesta lista.
const BRANDS: Record<string, Brand> = { gale, modelo };

let cached: Brand | null = null;

/**
 * Marca desta instalação, escolhida pela variável BRAND do .env. Sem ela
 * vale a Galé, pra uma instalação antiga continuar igual sem configurar nada.
 *
 * É uma função, e não uma constante, porque o .env só chega em process.env
 * quando o Prisma é carregado: ler BRAND na hora em que este arquivo é
 * importado pode pegar o ambiente ainda vazio.
 *
 * Um id que não existe derruba a subida do servidor: melhor falhar na hora
 * do que mandar e-mail com o nome de outra empresa.
 */
export function getBrand(): Brand {
  if (cached) return cached;
  const id = (process.env.BRAND || 'gale').trim().toLowerCase();
  const found = BRANDS[id];
  if (!found) {
    throw new Error(
      `BRAND="${id}" não existe. Marcas disponíveis: ${Object.keys(BRANDS).join(', ')}`,
    );
  }
  cached = found;
  return found;
}
