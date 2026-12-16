// Expresiones en n para el buscador de patrones. Enteros exactos (BigInt): 2^100 o 30! no pierden cifras.
// Acepta + - * / % ^ !, paréntesis y multiplicación implícita (2n, n(n+1)). Sin eval.

export type Fn = (n: bigint) => bigint;

const TOKEN = /\s*(\d+|n|[-+*/%^!()])/y;
const MAX_POW = 5000n, MAX_FACT = 500n;

function fact(k: bigint): bigint {
  if (k < 0n) throw new Error('factorial de un negativo');
  if (k > MAX_FACT) throw new Error('factorial demasiado grande');
  let r = 1n;
  for (let i = 2n; i <= k; i++) r *= i;
  return r;
}

/** Compila la expresión o lanza Error con el motivo en español. */
export function compile(src: string): Fn {
  const toks: string[] = [];
  const text = src.replace(/·|×/g, '*').replace(/\*\*/g, '^').trim();
  TOKEN.lastIndex = 0;
  while (TOKEN.lastIndex < text.length) {
    const at = TOKEN.lastIndex, m = TOKEN.exec(text); // si falla, exec vuelve lastIndex a 0
    if (!m) throw new Error(`No entiendo «${text.slice(at).trim()[0]}»`);
    toks.push(m[1]);
  }
  if (!toks.length) throw new Error('Escribe una expresión en n');
  let i = 0;
  const peek = () => toks[i];
  const eat = (t: string) => {
    if (toks[i] !== t) throw new Error(t === ')' ? 'Falta cerrar un paréntesis' : `Esperaba «${t}»`);
    i++;
  };

  function atom(): Fn {
    const t = toks[i++];
    if (t === undefined) throw new Error('La expresión termina a medias');
    if (t === 'n') return (n) => n;
    if (/^\d+$/.test(t)) {
      const v = BigInt(t);
      return () => v;
    }
    if (t === '(') {
      const e = expr();
      eat(')');
      return e;
    }
    throw new Error(`Sobra «${t}»`);
  }
  function postfix(): Fn {
    let f = atom();
    while (peek() === '!') {
      i++;
      const g = f;
      f = (n) => fact(g(n));
    }
    return f;
  }
  function power(): Fn {
    const b = postfix();
    if (peek() !== '^') return b;
    i++;
    const e = unary(); // derecha a izquierda: 2^3^2 = 2^9
    return (n) => {
      const k = e(n);
      if (k < 0n) throw new Error('exponente negativo');
      if (k > MAX_POW) throw new Error('exponente demasiado grande');
      return b(n) ** k;
    };
  }
  function unary(): Fn {
    if (peek() === '-') {
      i++;
      const f = unary();
      return (n) => -f(n);
    }
    if (peek() === '+') i++;
    return power();
  }
  function term(): Fn {
    let f = unary();
    for (;;) {
      const t = peek();
      const op = t === '*' || t === '/' || t === '%' ? (i++, t) : t === 'n' || t === '(' || /^\d/.test(t ?? '') ? '*' : null;
      if (!op) return f;
      const a = f, b = unary();
      f = op === '*' ? (n) => a(n) * b(n) : op === '/' ? (n) => {
        const d = b(n);
        if (d === 0n) throw new Error('división entre 0');
        if (a(n) % d) throw new Error('no es entero');
        return a(n) / d;
      } : (n) => {
        const d = b(n);
        if (d === 0n) throw new Error('módulo 0');
        return ((a(n) % d) + d) % d;
      };
    }
  }
  function expr(): Fn {
    let f = term();
    while (peek() === '+' || peek() === '-') {
      const op = toks[i++], a = f, b = term();
      f = op === '+' ? (n) => a(n) + b(n) : (n) => a(n) - b(n);
    }
    return f;
  }

  const f = expr();
  if (i < toks.length) throw new Error(toks[i] === ')' ? 'Sobra un paréntesis' : `Sobra «${toks[i]}»`);
  return f;
}

const LIMIT = 1_000_000_000_000n; // factorizar hasta 10^12: divisiones hasta 10^6, al instante

/** Factorización «2^3 · 5» para |v| ≤ 10^12; null si es más grande. */
export function factor(v: bigint): string | null {
  if (v === 0n) return '0';
  const sign = v < 0n ? '−' : '';
  let x = Number(v < 0n ? -v : v);
  if (BigInt(x) > LIMIT) return null;
  if (x === 1) return sign + '1';
  const parts: string[] = [];
  for (let p = 2; p * p <= x; p += p === 2 ? 1 : 2) {
    let e = 0;
    while (x % p === 0) {
      x /= p;
      e++;
    }
    if (e) parts.push(e > 1 ? `${p}^${e}` : `${p}`);
  }
  if (x > 1) parts.push(`${x}`);
  return sign + parts.join(' · ');
}

/** Número largo recortado: «123456…789 (40 cifras)». */
export function short(v: bigint): string {
  const s = v.toString();
  const digits = s.replace('-', '').length;
  return digits <= 18 ? s : `${s.slice(0, s.length - digits + 8)}…${s.slice(-4)} (${digits} cifras)`;
}
