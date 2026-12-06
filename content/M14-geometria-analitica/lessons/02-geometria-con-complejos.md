# Geometría con complejos

El plan B para un problema de geometría: poner los puntos como números complejos y calcular. Funciona mejor cuando hay **una circunferencia principal**: se toma como la circunferencia unitaria, y entonces cada punto $a$ sobre ella cumple $\bar a = \frac1a$.

## El kit básico (con $|a| = |b| = |c| = 1$)

- **Centros:** circuncentro $0$, baricentro $\frac{a+b+c}{3}$, ortocentro $h = a + b + c$.
- **Alineados:** $z$, $w$, $u$ alineados si y solo si $\frac{z - u}{w - u}$ es real, es decir, igual a su conjugado.
- **Perpendiculares:** $zw \perp uv$ si y solo si $\frac{z - w}{u - v}$ es imaginario puro.
- **Cuerda:** $z$ está en la recta $ab$ si y solo si $z + ab\,\bar z = a + b$.
- **Pie de la perpendicular** desde $p$ a la cuerda $ab$: $\frac12\left(a + b + p - ab\,\bar p\right)$.

## Ejemplo 1: la recta de Euler, en una línea

**Problema.** Con la circunscrita como circunferencia unitaria, prueba que $h = a + b + c$ es el ortocentro y que $O$, $G$, $H$ están alineados.

**Solución.** $h - a = b + c$ y $b - c$: su cociente $\frac{b+c}{b-c}$ tiene conjugado $\frac{1/b + 1/c}{1/b - 1/c} = \frac{c + b}{c - b} = -\frac{b+c}{b-c}$, así que es imaginario puro: $AH \perp BC$. Igual con los otros lados. Y $g = \frac{h}{3}$, así que $0$, $g$, $h$ están alineados. $\blacksquare$

> **Qué aprender:** el truco $\bar a = \frac1a$ convierte cada comprobación en álgebra con fracciones.

## Ejemplo 2: el reflejo del ortocentro

**Problema.** Prueba que el reflejo de $H$ respecto a la recta $BC$ está en la circunferencia circunscrita.

**Solución.** El reflejo de $p$ sobre la cuerda $bc$ es el doble del pie menos $p$: $b + c - bc\,\bar p$. Con $p = h$ y $\bar h = \frac1a + \frac1b + \frac1c$: $$b + c - bc\left(\tfrac1a + \tfrac1b + \tfrac1c\right) = b + c - \tfrac{bc}{a} - c - b = -\tfrac{bc}{a},$$ que tiene módulo $1$. $\blacksquare$

> **Qué aprender:** el reflejo es el punto $-\frac{bc}{a}$. Aprende a reconocer estas expresiones: $-\frac{bc}{a}$ es el segundo corte de la altura desde $A$ con la circunscrita.

## Ejemplo 3: cuerdas perpendiculares

**Problema.** Si $a$, $b$, $c$, $d$ están en la circunferencia unitaria, prueba que $AB \perp CD$ si y solo si $ab + cd = 0$.

**Solución.** $\overline{\left(\tfrac{a - b}{c - d}\right)} = \frac{1/a - 1/b}{1/c - 1/d} = \frac{(b - a)cd}{(d - c)ab} = \frac{cd}{ab}\cdot\frac{a - b}{c - d}$. El cociente es imaginario puro si y solo si su conjugado es su opuesto, es decir, si $\frac{cd}{ab} = -1$. $\blacksquare$

> **Qué aprender:** del mismo modo, $AB \parallel CD$ si y solo si $ab = cd$.

## Ejemplo 4: la recta de Simson

**Problema.** Sea $P$ un punto de la circunscrita de $ABC$. Prueba que los pies de las perpendiculares desde $P$ a $BC$, $CA$ y $AB$ están alineados.

**Solución.** Con $\bar p = \frac1p$, el pie sobre $BC$ es $x = \frac12\left(b + c + p - \frac{bc}{p}\right)$, y el pie sobre $CA$ es $y = \frac12\left(c + a + p - \frac{ca}{p}\right)$. Entonces $2(x - y) = (b - a) - \frac{c(b - a)}{p} = \frac{(b - a)(p - c)}{p}$. Igual, con el pie $z$ sobre $AB$: $2(x - z) = \frac{(c - a)(p - b)}{p}$. El cociente $\frac{x - y}{x - z} = \frac{(b-a)(p-c)}{(c-a)(p-b)}$ es real: al conjugar (cada factor $u - v$ pasa a $\frac{v - u}{uv}$) queda $\frac{(a - b)(c - p)\,ca\,pb}{ab\,pc\,(a - c)(b - p)}$, que es el mismo número. $\blacksquare$

> **Qué aprender:** la regla "$\overline{u - v} = \frac{v - u}{uv}$" para puntos de la circunferencia unitaria hace que estas cuentas cierren solas.

## Ejemplo 5: raíces en una circunferencia

**Problema** (guía de complejos de Jóvenes Talento). Sean $a$, $b$, $c$, $d$ complejos no nulos con $ad - bc \ne 0$ y $|a| \ne |c|$. Prueba que todas las raíces de $(az + b)^n + (cz + d)^n = 0$ están en una circunferencia y halla su radio.

**Solución.** Si $z$ es raíz, $\left(\frac{az + b}{cz + d}\right)^n = -1$, así que $|az + b| = |cz + d|$, o sea $|a|\,|z - p| = |c|\,|z - q|$ con $p = -\frac ba$ y $q = -\frac dc$. Con $k = \frac{|c|}{|a|} \ne 1$, el conjunto $|z - p| = k|z - q|$ es una circunferencia de Apolonio. Sus puntos sobre la recta $pq$ dividen a $pq$ en razón $k$ por dentro y por fuera, y su radio resulta $\frac{k\,|p - q|}{|1 - k^2|}$. Como $|p - q| = \frac{|ad - bc|}{|a|\,|c|}$, el radio es $$\frac{|ad - bc|}{\big|\,|a|^2 - |c|^2\,\big|}. \;\blacksquare$$

> **Qué aprender:** "módulos iguales" es mediatriz; "módulos en razón fija" es circunferencia de Apolonio. Si $|a| = |c|$, las raíces están en una recta.

## Inténtalo tú

Los vértices de un triángulo son $1$, $i$ y $-1$. ¿Cuál es su ortocentro?

<details><summary>Pista</summary>

Están en la circunferencia unitaria: $h = 1 + i - 1 = i$. Tiene sentido: el ángulo en $i$ es recto.

</details>

## Para profundizar

- Evan Chen, [Bashing Geometry with Complex Numbers](https://web.evanchen.cc/handouts/cmplx/en-cmplx.pdf) (en inglés).
- Evan Chen, [EGMO](https://web.evanchen.cc/geombook.html), capítulo 6 (en inglés).
