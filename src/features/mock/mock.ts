// Simulacro de olimpiada: 3 problemas del banco de dificultad creciente, como un día de prueba real.
import type { BankProblem } from '@/content/bank';

export const MOCK_MODES = {
  regional: { name: 'Regional (Centroamericana)', slots: [[1, 2], [2, 3], [3]] },
  internacional: { name: 'Internacional (Ibero / IMO)', slots: [[2, 3], [3], [4]] },
} as const;
export type MockMode = keyof typeof MOCK_MODES;
export const MOCK_PASS = 5; // de 7: como en la práctica, 5 o más cuenta como resuelto

/**
 * Elige un problema por casilla: del nivel de la casilla, de un tema que no se repita y que no hayas resuelto.
 * Si no alcanza, primero deja repetir tema y luego acepta ya resueltos.
 */
export function pickMock(bank: BankProblem[], mode: MockMode, solved: (id: string) => boolean, rand = Math.random): BankProblem[] {
  const out: BankProblem[] = [];
  // Del más difícil al más fácil: la casilla difícil tiene menos opciones y no debe quedarse sin problema.
  for (const levels of [...MOCK_MODES[mode].slots].reverse()) {
    const fits = bank.filter((p) => (levels as readonly number[]).includes(p.level) && !out.includes(p));
    const tiers = [
      fits.filter((p) => !solved(p.id) && !out.some((q) => q.topic === p.topic)),
      fits.filter((p) => !solved(p.id)),
      fits,
    ];
    const pool = tiers.find((t) => t.length);
    if (pool) out.unshift(pool[Math.floor(rand() * pool.length)]);
  }
  return out;
}

/** Puntos sobre 21 y cuántos problemas pasaron de MOCK_PASS. */
export const mockTotal = (scores: number[]) => ({ points: scores.reduce((a, b) => a + b, 0), solved: scores.filter((s) => s >= MOCK_PASS).length });
