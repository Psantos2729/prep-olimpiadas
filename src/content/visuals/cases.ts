import type { CasesVisual } from '@/features/visual/types';

/** b^e mod m con enteros grandes. */
function powMod(b: bigint, e: bigint, m: bigint): bigint {
  let r = 1n % m;
  for (b %= m; e > 0n; e >>= 1n, b = (b * b) % m) if (e & 1n) r = (r * b) % m;
  return r;
}
const isSquare = (x: bigint) => { if (x < 0n) return false; let r = BigInt(Math.round(Math.sqrt(Number(x)))); while (r * r > x) r--; while ((r + 1n) ** 2n <= x) r++; return r * r === x ? r : false; };
/** Factores primos por división (sirve hasta ~10¹⁵). */
function factor(x: number): string {
  const out: string[] = [];
  for (let p = 2; p * p <= x; p++) {
    let k = 0;
    while (x % p === 0) { x /= p; k++; }
    if (k) out.push(k > 1 ? `${p}^${k}` : String(p));
  }
  if (x > 1) out.push(String(x));
  return out.join(' · ');
}
/** Formas de cubrir un tablero 3 × n con dominós (DP por columnas con máscara de 3 bits). */
function dominoes3(n: number): number {
  let ways = new Map([[0, 1]]);
  for (let col = 0; col < n; col++) {
    const next = new Map<number, number>();
    const fill = (mask: number, row: number, out: number, w: number) => {
      if (row === 3) return void next.set(out, (next.get(out) ?? 0) + w);
      if (mask & (1 << row)) return fill(mask, row + 1, out, w);
      fill(mask, row + 1, out | (1 << row), w); // horizontal: ocupa la columna siguiente
      if (row < 2 && !(mask & (1 << (row + 1)))) fill(mask, row + 2, out, w); // vertical
    };
    for (const [m, w] of ways) fill(m, 0, 0, w);
    ways = next;
  }
  return ways.get(0) ?? 0;
}

export const cases: Record<string, CasesVisual> = {
  'M06-E09': {
    kind: 'cases', note: 'Restos módulo 7. Busca cada cuánto se repite la fila y en qué n da 0 la suma.', from: 1, to: 30,
    columns: ['n', '2ⁿ mod 7', '3ⁿ mod 7', '(2ⁿ + 3ⁿ) mod 7'],
    row: (n) => { const a = powMod(2n, BigInt(n), 7n), b = powMod(3n, BigInt(n), 7n); return [n, String(a), String(b), String((a + b) % 7n)]; },
  },
  'M06-E12': {
    kind: 'cases', note: '¿Para qué n sale «sí»? Mira qué tienen en común y cómo pasar de uno al siguiente.', from: 1, to: 120,
    columns: ['n', '(2ⁿ + 1) mod n', '¿n divide?'],
    row: (n) => { const r = (powMod(2n, BigInt(n), BigInt(n)) + 1n) % BigInt(n); return [n, String(r), r === 0n ? 'sí' : '']; },
  },
  'M07-E05': {
    kind: 'cases', note: 'Busca los n con resto 0. ¿Qué tiene que pasar con el menor primo que divide a n?', from: 2, to: 300,
    columns: ['n', '(2ⁿ + 1) mod n²', '¿n² divide?'],
    row: (n) => { const m = BigInt(n * n), r = (powMod(2n, BigInt(n), m) + 1n) % m; return [n, String(r), r === 0n ? 'sí' : '']; },
  },
  'M07-E12': {
    kind: 'cases', note: '¿Cuándo sale un cuadrado? Escribe y² − 1 = (y − 1)(y + 1) y piensa en las potencias de 2.', from: 0, to: 40,
    columns: ['x', '1 + 2ˣ + 2²ˣ⁺¹', '¿cuadrado?'],
    row: (x) => { const v = 1n + 2n ** BigInt(x) + 2n ** BigInt(2 * x + 1), r = isSquare(v); return [x, String(v), r === false ? '' : `sí, ${r}²`]; },
  },
  'M06-E08': {
    kind: 'cases', note: 'Primos que aparecen en los primeros términos. ¿Hay algún primo que nunca salga?', from: 1, to: 12,
    columns: ['n', 'aₙ = 2ⁿ + 3ⁿ + 6ⁿ − 1', 'factores'],
    row: (n) => { const v = 2 ** n + 3 ** n + 6 ** n - 1; return [n, v, factor(v)]; },
  },
  'M08-E11': {
    kind: 'cases', note: 'Formas de subir n escalones con pasos de 1, 2 o 3. ¿Cómo sale cada fila de las anteriores?', from: 1, to: 8,
    columns: ['n', 'formas'],
    row: (n) => { const f = [1, 1, 2]; for (let k = 3; k <= n; k++) f[k] = f[k - 1] + f[k - 2] + f[k - 3]; return [n, f[n]]; },
  },
  'M08-E04': {
    kind: 'cases', note: 'Tableros 3 × n más cortos. ¿Por qué los impares dan 0? Busca una regla entre los pares.', from: 1, to: 6,
    columns: ['n', 'formas de cubrir 3 × n'],
    row: (n) => [n, dominoes3(n)],
  },
};
