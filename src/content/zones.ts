import { MODULES } from './load';
import type { ModuleDef } from './types';

// Las 7 zonas de El Ascenso: el héroe sube de la 1 a la 7. El enemigo de cada zona es el examen
// de dominio de su último módulo. Fondos en public/zonas/ (imágenes de Paolo, con permiso).
export interface Zone {
  n: number;
  name: string;
  enemy: string;
  color: string; // acento de la interfaz en esa zona
  backgrounds: string[]; // uno por módulo, en orden; se repiten si hay más módulos
  bossBackground: string;
}

export const ZONES: Zone[] = [
  { n: 1, name: 'El Inicio', enemy: 'El Espantapájaros', color: '#9fd36a', backgrounds: ['inicio-1'], bossBackground: 'inicio-1' },
  { n: 2, name: 'Valle de los Condenados', enemy: 'Caballero Perdido', color: '#b9c0c8', backgrounds: ['valle-1', 'valle-2'], bossBackground: 'valle-2' },
  { n: 3, name: 'Selva de la Perdición', enemy: 'Bestia de la Jungla', color: '#ff5d73', backgrounds: ['selva-2', 'selva-1'], bossBackground: 'selva-1' },
  { n: 4, name: 'Entrada al Palacio', enemy: 'Guardia Real', color: '#b69cff', backgrounds: ['entrada-1', 'entrada-2'], bossBackground: 'entrada-2' },
  { n: 5, name: 'Salones Reales', enemy: 'Caballero del Rey', color: '#ffc45a', backgrounds: ['salones-2', 'salones-1'], bossBackground: 'salones-1' },
  { n: 6, name: 'Pilares del Rey', enemy: 'El Rey (eres tú, en paralelo)', color: '#ff7a45', backgrounds: ['pilares-1'], bossBackground: 'pilares-rey' },
  { n: 7, name: 'Valhalla', enemy: 'Tú mismo, en el interior', color: '#8fe3f0', backgrounds: ['valhalla-1', 'valhalla-2'], bossBackground: 'valhalla-1' },
];

export const zoneOf = (n: number) => ZONES[n - 1];

/** URL del fondo; `import.meta.env.BASE_URL` porque en Pages el sitio vive en /prep-olimpiadas/. */
export const bgUrl = (name: string) => `${import.meta.env.BASE_URL}zonas/${name}.webp`;

/** El examen del último módulo de cada zona es la pelea contra su enemigo. */
export const isBoss = (m: ModuleDef) => MODULES.filter((x) => x.zone === m.zone).at(-1)?.id === m.id;

/** Fondo de un módulo: alterna los de su zona; la pelea usa el fondo del jefe. */
export function sceneOf(m: ModuleDef, boss = false) {
  const z = zoneOf(m.zone);
  if (boss) return z.bossBackground;
  const i = MODULES.filter((x) => x.zone === m.zone).findIndex((x) => x.id === m.id);
  return z.backgrounds[i % z.backgrounds.length];
}
