import { add, circum, dist, foot, incenter, inradius, lineCut, mid, mul, ortho, sub, type P } from '@/features/visual/geo';
import { along, ang, arrow, circle, dash, dot, fig, fill, line, out, polar, poly, right, seg, text, tri, type Figures } from './draw';

const O: P = [50, 34], on = (d: number, r = 26) => polar(O, r, d);
const axes = seg([8, 34], [92, 34], 'muted') + seg([50, 4], [50, 64], 'muted');
// Triángulo 13-14-15 a escala, con la altura de 12 sobre el lado 14
const k = 4, T: P = [42, 6], L: P = [42 - 5 * k, 6 + 12 * k], R: P = [42 + 9 * k, 6 + 12 * k], base = foot(T, L, R);
const I = incenter(T, L, R), r = inradius(T, L, R);
const [A, B, C]: P[] = [[40, 8], [14, 52], [86, 52]];
// Inversión: circunferencia de centro Q y radio 20
const Q: P = [24, 34], q = 20, inv = (p: P): P => { const d = sub(p, Q); return add(Q, mul(d, (q * q) / (d[0] ** 2 + d[1] ** 2))); };

/** M12, M13 y M14: ejemplos resueltos. */
export const m12c: Figures = {
  'M12-ej-radio-inscrito': fig('La altura mide 12 y parte el 14 en 5 y 9. El radio r del círculo es lo que buscamos.', [circle(I, r, 'amber'), tri(T, L, R, ['', '', '']), dash(T, base, 'green'), right(T, base, R, 'green', 3.5), seg(I, foot(I, L, R), 'amber'), dot(I, '', 'n', 'amber'), text([I[0] + 4, I[1] + 8], 'r', 'amber'), text([26, 28], '13'), text([66, 28], '15'), text([32, 59], '5'), text([60, 59], '9'), text([46, 18], '12', 'green')], 64),
  'M12-ej-dos-radios': fig('Los dos radios del triángulo 13, 14, 15: r es el de adentro y R el de afuera.', (() => {
    const s = 0.8, f = (p: P): P => [12 + s * p[0], 6 + s * p[1]], [a, b, c] = [T, L, R].map(f), o = circum(a, b, c), i = f(I);
    return [circle(o.c, o.r, 'muted'), circle(i, r * s, 'amber'), poly([a, b, c]), seg(o.c, c, 'green'), seg(i, foot(i, b, c), 'amber'), dot(o.c, '', 'n', 'green'), dot(i, '', 'n', 'amber'), along(o.c, c, 'R', -4, 'green'), text([i[0] - 3.5, i[1] + 6], 'r', 'amber')];
  })(), 64),
  'M12-ej-suma-vectores': fig('B + C (verde) es perpendicular al lado BC. Desde A, esa misma flecha llega a H.', (() => {
    const o: P = [50, 38], [a, b, c] = [118, 215, 325].map((d) => polar(o, 28, d)), h = ortho(a, b, c), s = sub(add(b, c), o);
    return [circle(o, 28, 'muted'), poly([a, b, c]), arrow(o, a, 'amber'), arrow(o, b, 'amber'), arrow(o, c, 'amber'), arrow(o, s, 'green'), arrow(a, h, 'green'), out(a, 'A', o), out(b, 'B', o), out(c, 'C', o), text([45.5, 35], 'O'), dot(h, 'H', 'e', 'red')];
  })(), 74),
  'M12-ej-distancia-oh': fig('Lo que se mide: el segmento OH. Los tres radios miden R.', (() => {
    const o: P = [50, 36], [a, b, c] = [118, 215, 325].map((d) => polar(o, 28, d)), h = ortho(a, b, c);
    return [circle(o, 28, 'muted'), poly([a, b, c]), ...[a, b, c].map((p) => dash(o, p, 'muted')), seg(o, h, 'amber'), out(a, 'A', o), out(b, 'B', o), out(c, 'C', o), dot(o, 'O', 'e'), dot(h, 'H', 'n', 'amber')];
  })(), 68),
  'M12-ej-eje-recta': fig('El eje radical (amarillo) es perpendicular a la recta de los centros. Desde P, las tangentes miden lo mismo.', (() => {
    const a: P = [26, 38], b: P = [76, 38], ra = 18, rb = 12, x = 26 + (50 ** 2 + ra ** 2 - rb ** 2) / 100, p: P = [x, 8];
    const touch = (o: P, s: number, side: number) => polar(o, s, (Math.atan2(o[1] - p[1], p[0] - o[0]) * 180) / Math.PI + side * (Math.acos(s / dist(o, p)) * 180) / Math.PI);
    return [circle(a, ra), circle(b, rb), seg(a, b, 'muted'), line([x, 8], [x, 58], 'amber', 4), right(b, [x, 38], p), seg(p, touch(a, ra, 1), 'green'), seg(p, touch(b, rb, -1), 'green'), dot(a, 'O₁', 's'), dot(b, 'O₂', 's'), dot(p, 'P', 'e', 'amber')];
  })(), 64),
  'M12-ej-seno-r': fig('El lado de 6 está enfrente de los 30°. R es el radio de la circunferencia.', (() => {
    const [a, b, c] = [on(105), on(240), on(300)];
    return [ang(b, a, c, '30°', 'amber', 11, 21), circle(O, 26, 'muted'), poly([a, b, c]), seg(O, c, 'green'), out(a, 'A', O), out(b, 'B', O), out(c, 'C', O), dot(O, '', 'n', 'green'), along(O, c, 'R', -4, 'green'), text([50, 61], '6', 'base')];
  })(), 68),

  'M13-ej-imagen-recta': fig('P recorre la recta ℓ y su inverso P′ recorre la circunferencia de diámetro OF′.', (() => {
    const f: P = [58, 34], p: P = [58, 8], f2 = inv(f), p2 = inv(p), m = mid(Q, f2);
    return [circle(Q, q, 'muted'), circle(m, dist(m, Q), 'amber'), line(p, [58, 60], 'base', 3), seg(Q, f, 'muted'), seg(Q, p, 'muted'), right(Q, f, p, 'base', 3.5), seg(p2, f2, 'green'), right(Q, p2, f2, 'green', 2.5), dot(Q, 'O', 'w'), dot(f, 'F', 'e'), dot(p, 'P', 'e'), dot(f2, 'F′', 'se', 'amber'), dot(p2, 'P′', 'n', 'amber'), text([62, 58], 'ℓ')];
  })(), 66),
  'M13-ej-ortogonal': fig('OT es tangente a γ. La recta por O corta a γ en P y Q: uno es el inverso del otro.', (() => {
    const g = 15, c: P = [24 + Math.hypot(q, g), 34], t = polar(Q, q, (Math.atan2(g, q) * 180) / Math.PI), u = polar(Q, 60, -12), e = foot(c, Q, u), w = Math.sqrt(g ** 2 - dist(c, e) ** 2), d = mul(sub(u, Q), w / 60), p = sub(e, d), z = add(e, d);
    return [circle(Q, q, 'muted'), circle(c, g, 'amber'), seg(Q, t, 'green'), seg(c, t), right(Q, t, c, 'base', 3.5), seg(Q, z), dot(Q, 'O', 'w'), dot(t, 'T', 'n', 'green'), dot(p, 'P', 'sw'), dot(z, 'Q', 'e'), text([66, 24], 'γ', 'amber'), text([10, 14], 'ω', 'muted')];
  })(), 60),
  'M13-ej-pares': fig('XAB y XCD son semejantes; entonces también lo son XAC (amarillo) y XBD (verde).', (() => {
    const x: P = [26, 54], a = polar(x, 18, 80), b = polar(x, 30, 112), c = polar(x, 38, 12), d = polar(x, 38 * (30 / 18), 44);
    return [fill([x, a, c]), fill([x, b, d], 'green'), poly([x, a, c], 'amber'), poly([x, b, d], 'green'), dash(a, b, 'base'), dash(c, d, 'base'), dot(x, 'X', 's'), dot(a, 'A', 'nw'), dot(b, 'B', 'w'), dot(c, 'C', 'e'), dot(d, 'D', 'e')];
  })(), 62),
  'M13-ej-bisectrices': fig('Las tres bisectrices y sus pies D, E y F. Se cortan en el incentro I.', (() => {
    const i = incenter(A, B, C), d = lineCut(A, i, B, C), e = lineCut(B, i, C, A), f = lineCut(C, i, A, B);
    return [tri(A, B, C), seg(A, d, 'amber'), seg(B, e, 'amber'), seg(C, f, 'amber'), dot(d, 'D', 's'), dot(e, 'E', 'ne'), dot(f, 'F', 'w'), dot(i, 'I', 'se', 'red')];
  })(), 62),
  'M13-ej-hexagono': fig('Lados opuestos del mismo color: son paralelos, así que no se cortan.', (() => {
    const p = [0, 60, 120, 180, 240, 300].map((d) => on(d, 24));
    return [circle(O, 24, 'muted'), ...p.map((x, i) => line(x, p[(i + 1) % 6], (['amber', 'green', 'red'] as const)[i % 3], 7)), ...p.map((x) => dot(x)), ...p.map((x, i) => text(add(O, mul(sub(x, O), 0.78)), 'ABCDEF'[i]))];
  })(), 66),

  'M14-ej-distancias': fig('Con n = 5: el producto de los cuatro segmentos amarillos es 5.', [axes, circle(O, 26, 'muted'), poly([0, 72, 144, 216, 288].map((d) => on(d)), 'muted'), ...[72, 144, 216, 288].map((d) => seg(on(0), on(d), 'amber')), dot(on(0), '1', 'ne'), ...['ω', 'ω²', 'ω³', 'ω⁴'].map((s, i) => out(on(72 * (i + 1)), s, O, 'base', 6))], 68),
  'M14-ej-cosenos': fig('Cada coseno es la sombra de un vértice en el eje horizontal. 72° y 288° dan la misma; 144° y 216°, también.', [axes, circle(O, 26, 'muted'), poly([0, 72, 144, 216, 288].map((d) => on(d)), 'muted'), dash(on(72), on(288), 'amber'), dash(on(144), on(216), 'green'), ...[0, 72, 144, 216, 288].map((d) => out(on(d), `${d}°`, O, 'base', 6.5)), dot([on(72)[0], 34], '', 'n', 'amber'), dot([on(144)[0], 34], '', 'n', 'green')], 70),
  'M14-ej-filtro': fig('1 + ω cae en la circunferencia de radio 1, a 60°.', [axes, circle(O, 26, 'muted'), arrow(O, on(120), 'green'), arrow(O, on(0), 'green'), dash(on(120), on(60), 'muted'), dash(on(0), on(60), 'muted'), arrow(O, on(60)), ang(on(0), O, on(60), '60°', 'amber', 7, 14), text(on(120, 31), 'ω', 'green'), text([80, 38], '1', 'green'), text(on(60, 32), '1 + ω', 'amber')], 66),
  'M14-ej-espiral': fig('Cada potencia de 1 + i gira 45° y crece por √2: 1, 1 + i, 2i, −2 + 2i, −4.', (() => {
    const o: P = [68, 50], p = [0, 1, 2, 3, 4].map((n) => polar(o, 13 * Math.SQRT2 ** n, 45 * n));
    return [seg([6, 50], [94, 50], 'muted'), seg([68, 8], [68, 58], 'muted'), ...p.map((x, i) => seg(o, x, i === 1 ? 'amber' : 'muted')), ...p.slice(1).map((x, i) => dash(p[i], x, 'green')), ...p.map((x, i) => dot(x, ['1', '', '2i', '−2 + 2i', '−4'][i], ['s', 'e', 'ne', 'n', 's'][i], i === 1 ? 'amber' : 'base')), text([90, 36], '1 + i', 'amber')];
  })(), 62),
};
