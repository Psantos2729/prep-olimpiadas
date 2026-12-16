import { useRef, useState, type PointerEvent } from 'react';
import { add, mul, sub, type P } from './geo';
import type { GeoVisual, Shape } from './types';

export const W = 100, H = 70;
const clamp = ([x, y]: P): P => [Math.max(2, Math.min(W - 2, x)), Math.max(2, Math.min(H - 2, y))];
const ok = (p: P) => Number.isFinite(p[0]) && Number.isFinite(p[1]);

/** Dibuja una forma en SVG (también lo usa la idea paso a paso). */
export function drawShape(s: Shape, k: number) {
  const cls = `viz-${s.tone ?? 'muted'}`;
  if ('seg' in s) return ok(s.seg[0]) && ok(s.seg[1]) ? <line key={k} className={cls} x1={s.seg[0][0]} y1={s.seg[0][1]} x2={s.seg[1][0]} y2={s.seg[1][1]} /> : null;
  if ('arrow' in s) {
    const [a, b] = s.arrow, d = sub(b, a), n = Math.hypot(...d) || 1, u = mul(d, 1 / n), m = add(a, mul(d, 0.55));
    const tip = add(m, mul(u, 2)), l = add(m, [-u[1] * 1.6, u[0] * 1.6]), r = add(m, [u[1] * 1.6, -u[0] * 1.6]);
    return (
      <g key={k} className={cls}>
        <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} />
        <polygon className="viz-head" points={`${tip.join(',')} ${l.join(',')} ${r.join(',')}`} />
      </g>
    );
  }
  if ('line' in s) {
    const [a, b] = s.line, d = mul(sub(b, a), 400), p = sub(a, d), q = add(a, d);
    return ok(p) && ok(q) ? <line key={k} className={`${cls} viz-thin`} x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} /> : null;
  }
  if ('circle' in s) return ok(s.circle.c) && Number.isFinite(s.circle.r) ? <circle key={k} className={cls} cx={s.circle.c[0]} cy={s.circle.c[1]} r={s.circle.r} /> : null;
  return ok(s.dot) ? (
    <g key={k} className={`${cls} viz-dot`}>
      <rect x={s.dot[0] - 0.9} y={s.dot[1] - 0.9} width={1.8} height={1.8} />
      <text x={s.dot[0] + 1.6} y={s.dot[1] - 1.4}>{s.label}</text>
    </g>
  ) : null;
}

/** Figura arrastrable: mueves los cuadritos grandes y todo lo demás se recalcula. */
export function GeoView({ v }: { v: GeoVisual }) {
  const [pts, setPts] = useState(v.points);
  const [drag, setDrag] = useState<string | null>(null);
  const svg = useRef<SVGSVGElement>(null);

  const move = (e: PointerEvent) => {
    const m = svg.current?.getScreenCTM();
    if (!drag || !m) return;
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
    setPts({ ...pts, [drag]: clamp([p.x, p.y]) });
  };

  return (
    <>
      <svg ref={svg} className="viz-geo" viewBox={`0 0 ${W} ${H}`} onPointerMove={move}
        onPointerUp={() => setDrag(null)} onPointerLeave={() => setDrag(null)} role="img" aria-label="Figura que se puede arrastrar">
        {v.draw(pts).map(drawShape)}
        {Object.entries(pts).map(([name, [x, y]]) => (
          <g key={name} className="viz-handle" onPointerDown={(e) => { e.currentTarget.setPointerCapture?.(e.pointerId); setDrag(name); }}>
            <rect x={x - 1.6} y={y - 1.6} width={3.2} height={3.2} />
            <rect className="viz-hit" x={x - 4} y={y - 4} width={8} height={8} />
            <text x={x + 2.2} y={y - 2}>{name}</text>
          </g>
        ))}
      </svg>
      <ul className="viz-measures">
        {v.measures(pts).map(([label, value]) => <li key={label}><span className="muted">{label}</span> <strong>{value}</strong></li>)}
      </ul>
    </>
  );
}
