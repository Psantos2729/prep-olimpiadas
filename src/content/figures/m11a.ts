import { circum, foot, incenter, lineCut, mid, ortho, reflect, secondCut, sub, type P } from '@/features/visual/geo';
import { along, ang, arc, arrow, circle, dash, dot, fig, fill, line, out, polar, poly, right, seg, text, tick, tri, type Figures } from './draw';

const O: P = [50, 32], on = (d: number, r = 25) => polar(O, r, d);
const A = on(110), B = on(205), C = on(335);
const base = circle(O, 25, 'muted');
const [TA, TB, TC]: P[] = [[42, 8], [16, 52], [86, 52]]; // triángulo acutángulo con lugar para las alturas
const E = foot(TB, TC, TA), F = foot(TC, TA, TB), D = foot(TA, TB, TC), H = ortho(TA, TB, TC);
const cyc = [on(120), on(205), on(320), on(40)];
const names = ['A', 'B', 'C', 'D'], quad = poly(cyc) + cyc.map((p, i) => out(p, names[i], O)).join('');

/** M11, lecciones 1 (ángulos inscritos) y 2 (cuadriláteros cíclicos). */
export const m11a: Figures = {
  'M11-circunscrita': fig('La circunscrita pasa por los tres vértices. Los tres radios miden igual.', [circle(O, 25, 'amber'), ...[A, B, C].map((p) => dash(O, p)), tri(A, B, C), dot(O, 'O', 'n', 'amber')], 66),
  'M11-mismo-arco': fig('A y D miran el mismo arco BC (rojo): sus ángulos son iguales.', (() => {
    const a = on(120), d = on(60);
    return [ang(B, a, C, '', 'amber', 8), ang(B, d, C, '', 'amber', 8), base, arc(O, 25, 205, 335, 'red'), seg(a, B), seg(a, C), seg(d, B), seg(d, C), out(a, 'A', O), out(d, 'D', O), out(B, 'B', O), out(C, 'C', O)];
  })(), 66),
  'M11-tangente-cuerda': fig('El ángulo entre la tangente y la cuerda AB es igual al de C: los dos encierran el arco rojo.', (() => {
    const a = on(270), b = on(10), c = on(140), t: P = [92, a[1]];
    return [ang(t, a, b, '', 'amber', 10), ang(a, c, b, '', 'amber', 10), base, arc(O, 25, 270, 370, 'red'), seg([12, a[1]], t), poly([a, b, c]), out(b, 'B', O), out(c, 'C', O), dot(a, 'A', 's')];
  })(), 66),
  'M11-cuerdas-dentro': fig('Cuerdas que se cortan dentro: el ángulo es la mitad de la suma de los arcos rojo y verde.', (() => {
    const a = on(150), c = on(215), b = on(350), d = on(35), p = lineCut(a, b, c, d);
    return [ang(a, p, c, '', 'amber', 9), ang(b, p, d, '', 'amber', 9), base, arc(O, 25, 150, 215, 'red'), arc(O, 25, 350, 395, 'green'), seg(a, b), seg(c, d), dot(p)];
  })(), 64),
  'M11-secantes-fuera': fig('Secantes desde fuera: el ángulo es la mitad de la resta, arco rojo menos arco verde.', (() => {
    const o: P = [34, 32], p: P = [94, 32], q = (d: number) => polar(o, 24, d), a = q(130), b = q(230), a2 = secondCut({ c: o, r: 24 }, a, sub(p, a)), b2 = secondCut({ c: o, r: 24 }, b, sub(p, b));
    const g = Math.asin((o[1] - a2[1]) / 24) * 180 / Math.PI;
    return [ang(a, p, b, '', 'amber', 12), circle(o, 24, 'muted'), arc(o, 24, 130, 230, 'red'), arc(o, 24, 360 - g, 360 + g, 'green'), seg(p, a), seg(p, b), dot(a), dot(b), dot(a2), dot(b2), dot(p, 'P', 'n')];
  })(), 64),
  'M11-ej-central': fig('El inscrito en A y el central en O miran el mismo arco BC.', (() => {
    const b = on(220), c = on(320), a = on(105);
    return [ang(b, a, c, '50°', 'green', 9, 15), ang(b, O, c, '?', 'amber', 6, 11), base, arc(O, 25, 220, 320, 'red'), poly([a, b, c]), seg(O, b, 'amber'), seg(O, c, 'amber'), out(a, 'A', O), out(b, 'B', O), out(c, 'C', O), dot(O, 'O', 'e')];
  })(), 66),
  'M11-ej-tangente': fig('El ángulo TAB copia al ángulo C.', (() => {
    const o: P = [60, 32], c = polar(o, 24, 330), a = polar(o, 24, 130), b = polar(o, 24, 200), t = lineCut(a, polar(a, 10, 220), b, c);
    return [ang(t, a, b, '?', 'amber', 8, 13), ang(a, c, b, '35°', 'green', 9, 16), circle(o, 24, 'muted'), poly([a, b, c]), seg(t, a, 'amber'), seg(t, b), out(a, 'A', o), dot(b, 'B', 's'), out(c, 'C', o), dot(t, 'T', 's')];
  })(), 62),
  'M11-ej-cuerdas': fig('El ángulo en P es exterior al triángulo PBC: suma los de B y C.', (() => {
    const a = on(140), c = on(220), b = on(355), d = on(35), p = lineCut(a, b, c, d);
    return [ang(a, p, c, '?', 'amber', 8, 13), ang(p, b, c, '', 'red', 9), ang(b, c, p, '', 'green', 9), base, arc(O, 25, 140, 220, 'red'), arc(O, 25, 355, 395, 'green'), seg(a, b), seg(c, d), dash(b, c), text(on(180, 31), '80°', 'red'), text(on(15, 31), '40°', 'green'), out(a, 'A', O), out(b, 'B', O), out(c, 'C', O), out(d, 'D', O), dot(p, 'P', 'n')];
  })(), 64),
  'M11-altura': fig('Una altura baja desde un vértice y llega en 90° al lado opuesto. D es su pie.', [seg(TA, D, 'amber'), right(TA, D, TC), tri(TA, TB, TC), dot(D, 'D', 's', 'amber')], 60),
  'M11-ej-pies': fig('E y F ven el segmento BC con 90°: caen en la circunferencia de diámetro BC.', (() => {
    const a: P = [44, 9], b: P = [18, 49], c: P = [82, 49], m = mid(b, c), e = foot(b, c, a), f = foot(c, a, b);
    return [arc(m, 32, 0, 180, 'green'), poly([a, b, c]), seg(b, e, 'amber'), seg(c, f, 'amber'), right(b, e, c, 'amber', 3.5), right(c, f, b, 'amber', 3.5), dot(a, 'A', 'n'), dot(b, 'B', 's'), dot(c, 'C', 's'), out(e, 'E', m), out(f, 'F', m)];
  })(), 59),
  'M11-incentro': fig('Las tres bisectrices se cortan en el incentro I.', (() => {
    const i = incenter(TA, TB, TC);
    return [ang(TA, TB, i, '', 'amber', 9), ang(i, TB, TC, '', 'amber', 11), ang(TA, TC, i, '', 'green', 9), ang(i, TC, TB, '', 'green', 11), ang(TB, TA, i, '', 'red', 7), ang(i, TA, TC, '', 'red', 9), tri(TA, TB, TC), ...[TA, TB, TC].map((p) => seg(p, i, 'muted')), dot(i, 'I', 's')];
  })(), 60),
  'M11-senos': fig('Cada lado lleva la letra del ángulo que tiene enfrente. R es el radio.', [base, tri(A, B, C), dash(O, on(180), 'amber'), dot(O, 'O', 'e', 'amber'), text([40, 35.5], 'R', 'amber'), along(B, C, 'a', 4.5), along(C, A, 'b', 5), along(A, B, 'c', 5)], 66),
  'M11-ortocentro': fig('Las tres alturas se cortan en el ortocentro H.', [seg(TA, D, 'amber'), seg(TB, E, 'amber'), seg(TC, F, 'amber'), right(TA, D, TC, 'muted', 3.5), right(TB, E, TC, 'muted', 3.5), right(TC, F, TB, 'muted', 3.5), tri(TA, TB, TC), dot(D), out(E, 'E', TB), out(F, 'F', TC), dot(H, 'H', 'se', 'red')], 60),

  // Lección 2
  'M11-ciclico': fig('Cíclico: los cuatro vértices están en la circunferencia. Ángulos opuestos (amarillo + verde): 180°.', [ang(cyc[3], cyc[0], cyc[1], '', 'amber', 7), ang(cyc[1], cyc[2], cyc[3], '', 'green', 7), base, quad], 66),
  'M11-no-ciclico': fig('No cíclico: la circunferencia por A, B y C no pasa por D.', (() => {
    const d = on(40, 14);
    return [base, poly([cyc[0], cyc[1], cyc[2], d]), ...cyc.slice(0, 3).map((p, i) => out(p, names[i], O)), dot(d, 'D', 'e', 'red')];
  })(), 66),
  'M11-criterio-lado': fig('Desde B y desde C se ve el lado AD con el mismo ángulo.', [ang(cyc[0], cyc[1], cyc[3], '', 'amber', 9), ang(cyc[0], cyc[2], cyc[3], '', 'amber', 9), base, quad, seg(cyc[1], cyc[3], 'amber'), seg(cyc[0], cyc[2], 'amber'), seg(cyc[0], cyc[3], 'red')], 66),
  'M11-criterio-exterior': fig('El exterior en C es igual al interior de enfrente, A.', (() => {
    const o: P = [40, 32], q = [120, 215, 325, 50].map((d) => polar(o, 25, d)), e: P = [q[2][0] + 26, q[2][1]];
    return [ang(q[3], q[0], q[1], '', 'amber', 8), ang(e, q[2], q[3], '', 'amber', 8), circle(o, 25, 'muted'), poly(q), dash(q[2], e), ...q.map((p, i) => i === 2 ? dot(p, 'C', 's') : out(p, names[i], o))];
  })(), 66),
  'M11-reflejar': fig('P′ es el reflejo de P: al otro lado de la recta, a la misma distancia y en perpendicular.', [line([14, 30], [86, 30], 'base', 0), dash([50, 8], [50, 52]), right([50, 8], [50, 30], [86, 30]), tick([50, 8], [50, 30]), tick([50, 30], [50, 52]), dot([50, 8], 'P', 'e'), dot([50, 52], 'P′', 'e', 'amber'), text([90, 30], 'ℓ')], 60),
  'M11-dirigido': fig('El ángulo dirigido dice cuánto gira la recta ℓ, siempre en sentido antihorario, hasta quedar sobre m.', (() => {
    const c: P = [50, 32];
    return [line(polar(c, 30, 15), polar(c, 30, 195), 'base', 4), line(polar(c, 26, 75), polar(c, 26, 255), 'base', 2), arc(c, 16, 15, 66, 'amber'), arrow(polar(c, 16, 62), polar(c, 16.2, 74)), text(polar(c, 38, 15), 'ℓ'), text(polar(c, 32, 73), 'm'), dot(c)];
  })(), 64),
  'M11-ej-ortocentro': fig('Con dos ángulos rectos, A, F, H, E están en la circunferencia de diámetro AH.', (() => {
    const o = mid(TA, H);
    return [circle(o, Math.hypot(...sub(TA, o)), 'green'), seg(TB, E, 'muted'), seg(TC, F, 'muted'), seg(E, F, 'amber'), right(TB, E, TC, 'base', 3.5), right(TC, F, TB, 'base', 3.5), tri(TA, TB, TC), out(E, 'E', TB), out(F, 'F', TC), dot(H, 'H', 's')];
  })(), 60),
  'M11-ej-miquel': fig('Las tres circunferencias (una por cada esquina) pasan por el mismo punto M.', (() => {
    const a: P = [46, 8], b: P = [12, 66], c: P = [90, 66], d: P = [48, 66], e: P = [66, 34.4], f: P = [28.4, 38];
    const k = [circum(a, e, f), circum(b, f, d), circum(c, d, e)], m = secondCut(k[0], f, [k[0].c[1] - k[1].c[1], k[1].c[0] - k[0].c[0]]);
    return [circle(k[0].c, k[0].r, 'amber'), circle(k[1].c, k[1].r, 'green'), circle(k[2].c, k[2].r, 'red'), tri(a, b, c), dot(d, 'D', 's'), dot(e, 'E', 'ne'), dot(f, 'F', 'nw'), dot(m, 'M', 'e')];
  })(), 82),
  'M11-ej-reflejo-h': fig('Al reflejar H en BC cae justo sobre la circunferencia.', (() => {
    const h = ortho(A, B, C), f = foot(A, B, C), h2 = reflect(h, f);
    return [base, tri(A, B, C), dash(A, h2), tick(h, f), tick(f, h2), dot(h, 'H', 'e'), dot(h2, 'H′', 'se', 'amber')];
  })(), 66),
  'M11-ej-brahmagupta': fig('La recta por P perpendicular a AB corta a CD en su punto medio M.', (() => {
    const p: P = [44, 30];
    const cutAt = (u: P): P[] => { const b = u[0] * (p[0] - O[0]) + u[1] * (p[1] - O[1]), k = Math.sqrt(b * b - ((p[0] - O[0]) ** 2 + (p[1] - O[1]) ** 2 - 625)); return [-b - k, -b + k].map((t) => [p[0] + u[0] * t, p[1] + u[1] * t]); };
    const s = Math.SQRT1_2, [a, c] = cutAt([s, s]), [d, b] = cutAt([-s, s]).reverse(), x = foot(p, a, b), m = mid(c, d);
    return [base, poly([a, b, c, d]), seg(a, c, 'muted'), seg(b, d, 'muted'), seg(x, m, 'amber'), right(p, x, a, 'amber', 3), right(a, p, d, 'base', 3), tick(c, m), tick(m, d), ...[a, b, c, d].map((q, i) => out(q, names[i], O)), out(m, 'M', p, 'amber'), dot(p, 'P', 's')];
  })(), 66),
  'M11-try-antipoda': fig('BHCA′ es un paralelogramo: sus diagonales se cortan en M.', (() => {
    const h = ortho(A, B, C), a2 = reflect(A, O), m = mid(B, C);
    return [fill([B, h, C, a2]), base, tri(A, B, C), poly([B, h, C, a2], 'amber'), dash(A, a2), dash(h, a2), dot(h, 'H', 'n'), out(a2, 'A′', O), dot(m, 'M', 'sw'), dot(O, 'O', 'e')];
  })(), 66),
};
