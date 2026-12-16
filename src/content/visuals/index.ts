import type { Visual } from '@/features/visual/types';
import { boards } from './boards';
import { cases } from './cases';
import { geometry } from './geometry';
import { graphs } from './graphs';

/** Figuras por id de problema: el botón «Ver figura» sale solo en estos. */
export const visuals: Record<string, Visual> = { ...geometry, ...cases, ...boards, ...graphs };

export { ideas } from './ideas'; // la idea paso a paso: cuenta como pista
