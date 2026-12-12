import { describe, expect, it } from 'vitest';
import type { ModuleDef } from '@/content/types';
import { capScore, examPercent, moduleStatus, retryWaitMs, RETRY_WAIT_MS } from './mastery';

const mod = (id: string, prerequisites: string[] = []) => ({ id, prerequisites }) as ModuleDef;

describe('moduleStatus', () => {
  it('abre un módulo solo cuando todos sus requisitos están dominados', () => {
    expect(moduleStatus(mod('M00'), {})).toBe('open');
    expect(moduleStatus(mod('M02', ['M00', 'M01']), { M00: { best: 90, passedAt: 'x' } })).toBe('locked');
    expect(moduleStatus(mod('M02', ['M00']), { M00: { best: 90, passedAt: 'x' } })).toBe('open');
    expect(moduleStatus(mod('M00'), { M00: { best: 90, passedAt: 'x' } })).toBe('mastered');
    // Un repaso fallido reabre el módulo, pero el siguiente sigue abierto.
    const reopened = { M00: { best: 90, passedAt: 'x', reopened: true } };
    expect(moduleStatus(mod('M00'), reopened)).toBe('open');
    expect(moduleStatus(mod('M01', ['M00']), reopened)).toBe('open');
  });
});

describe('retryWaitMs', () => {
  const fail = '2026-12-05T10:00:00Z';
  it('cuenta la hora de espera tras reprobar', () => {
    expect(retryWaitMs({ best: 50, lastFailAt: fail }, Date.parse(fail) + 1000)).toBe(RETRY_WAIT_MS - 1000);
    expect(retryWaitMs({ best: 50, lastFailAt: fail }, Date.parse(fail) + RETRY_WAIT_MS)).toBe(0);
    expect(retryWaitMs(undefined)).toBe(0);
  });
});

it('examPercent: 7 puntos por problema', () => {
  expect(examPercent([7, 7, 5, 0])).toBe(68);
  expect(examPercent([])).toBe(0);
});

it('capScore: cada nivel de ayuda baja el tope del problema', () => {
  expect(capScore(7)).toBe(7);
  expect(capScore(7, 1)).toBe(5);
  expect(capScore(4, 1)).toBe(4);
  expect(capScore(7, 2)).toBe(3);
  expect(capScore(7, 3)).toBe(0);
});
