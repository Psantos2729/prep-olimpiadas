import type { Visual } from '@/features/visual/types';
import { bankVisuals } from './bank';
import { boards } from './boards';
import { cases } from './cases';
import { geometry } from './geometry';
import { graphs } from './graphs';
import { plots } from './plots';

/** Figuras por id de problema: el botón «Ver figura» sale solo en estos. */
export const visuals: Record<string, Visual> = { ...geometry, ...cases, ...boards, ...graphs, ...plots, ...bankVisuals };

export { ideas } from './ideas'; // la idea paso a paso: cuenta como pista
