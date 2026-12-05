// Respuestas numéricas: enteros, fracciones y expresiones simples (2^10, 3*(4+1), -7/2).
// Se reducen a una fracción canónica "p/q" y se compara su hash, para no dejar la respuesta a la vista.

type Frac = [bigint, bigint]; // [numerador, denominador > 0]

const gcd = (a: bigint, b: bigint): bigint => (b === 0n ? (a < 0n ? -a : a) : gcd(b, a % b));
function norm([n, d]: Frac): Frac {
  if (d === 0n) throw new Error('división entre cero');
  if (d < 0n) [n, d] = [-n, -d];
  const g = gcd(n, d) || 1n;
  return [n / g, d / g];
}

/** Evalúa la expresión con fracciones exactas. Lanza Error si no es válida. */
export function evaluate(input: string): Frac {
  const s = input.replace(/\s+/g, '').replace(/[·×]/g, '*').replace(/÷/g, '/').replace(/,/g, '.');
  let i = 0;
  const peek = () => s[i];
  const expr = (): Frac => {
    let v = term();
    while (peek() === '+' || peek() === '-') {
      const op = s[i++];
      const r = term();
      v = norm(op === '+' ? [v[0] * r[1] + r[0] * v[1], v[1] * r[1]] : [v[0] * r[1] - r[0] * v[1], v[1] * r[1]]);
    }
    return v;
  };
  const term = (): Frac => {
    let v = power();
    while (peek() === '*' || peek() === '/') {
      const op = s[i++];
      const r = power();
      v = norm(op === '*' ? [v[0] * r[0], v[1] * r[1]] : [v[0] * r[1], v[1] * r[0]]);
    }
    return v;
  };
  const power = (): Frac => {
    const b = unary();
    if (peek() !== '^') return b;
    i++;
    const [e, ed] = power(); // derecha a izquierda: 2^3^2 = 2^9
    if (ed !== 1n || e < 0n || e > 4096n) throw new Error('exponente no válido');
    return norm([b[0] ** e, b[1] ** e]);
  };
  const unary = (): Frac => {
    if (peek() === '-') { i++; const [n, d] = unary(); return [-n, d]; }
    if (peek() === '+') { i++; return unary(); }
    if (peek() === '(') {
      i++;
      const v = expr();
      if (s[i++] !== ')') throw new Error('falta un paréntesis');
      return v;
    }
    const m = s.slice(i).match(/^\d+(\.\d+)?/);
    if (!m) throw new Error('número no válido');
    i += m[0].length;
    const [whole, dec = ''] = m[0].split('.');
    return norm([BigInt(whole + dec), 10n ** BigInt(dec.length)]);
  };
  if (!s) throw new Error('respuesta vacía');
  const v = expr();
  if (i !== s.length) throw new Error(`no entiendo "${s.slice(i)}"`);
  return v;
}

export const canonical = (input: string) => {
  const [n, d] = evaluate(input);
  return d === 1n ? `${n}` : `${n}/${d}`;
};

/** SHA-256 de "id:respuesta canónica" en hex. El id evita que dos problemas compartan hash. */
export async function answerHash(problemId: string, input: string): Promise<string> {
  const data = new TextEncoder().encode(`${problemId}:${canonical(input)}`);
  const buf = await crypto.subtle.digest('SHA-256', data);
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}
