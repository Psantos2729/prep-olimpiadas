# Baricéntricas y vectores

En **coordenadas baricéntricas** respecto a $ABC$, un punto $P$ se escribe $P = uA + vB + wC$ con $u + v + w = 1$ (coordenadas **normalizadas**). Muchas veces se escribe $(u : v : w)$ sin normalizar: basta dividir entre $u + v + w$.

## Lo que hay que saber

- $u = \frac{[PBC]}{[ABC]}$, con áreas con signo. Por eso $A = (1:0:0)$, el punto medio de $BC$ es $(0:1:1)$.
- **Centros:** baricentro $(1:1:1)$, incentro $(a:b:c)$, punto de Nagel $(s-a : s-b : s-c)$, simediano $(a^2 : b^2 : c^2)$.
- **Área:** si $P_1$, $P_2$, $P_3$ tienen coordenadas normalizadas $(u_i, v_i, w_i)$, entonces $\frac{[P_1P_2P_3]}{[ABC]}$ es el determinante de la matriz de sus coordenadas. Tres puntos están alineados si ese determinante es $0$.
- **Vectores:** con el origen en un punto conveniente, "perpendicular" es producto punto cero, y "potencia" es $|X - O|^2 - r^2$.

## Ejemplo 1: el triángulo de un séptimo

**Problema.** En $ABC$, sean $D$, $E$, $F$ en $BC$, $CA$, $AB$ con $BD = \frac13 BC$, $CE = \frac13 CA$, $AF = \frac13 AB$. Las cevianas $AD$, $BE$, $CF$ forman un triángulo central. ¿Qué fracción del área de $ABC$ ocupa?

**Solución.** $D = (0 : 2 : 1)$, $E = (1 : 0 : 2)$, $F = (2 : 1 : 0)$. Un punto de $AD$ cumple $y : z = 2 : 1$ y uno de $BE$ cumple $x : z = 1 : 2$; con $z = 2$ el corte es $(1 : 4 : 2)$. Por simetría cíclica los otros vértices son $(2 : 1 : 4)$ y $(4 : 2 : 1)$. Normalizando entre $7$: $$\frac{1}{343}\det\begin{pmatrix}1 & 4 & 2\\ 2 & 1 & 4\\ 4 & 2 & 1\end{pmatrix} = \frac{49}{343} = \frac17.$$ $\blacksquare$

> **Qué aprender:** las cevianas son rectas "con una coordenada libre". Cortar dos de ellas es igualar razones.

## Ejemplo 2: Ceva en baricéntricas

**Problema.** Sean $D = (0 : d_2 : d_3)$, $E = (e_1 : 0 : e_3)$, $F = (f_1 : f_2 : 0)$ en los lados. Prueba que $AD$, $BE$, $CF$ concurren si y solo si $\frac{d_3}{d_2}\cdot\frac{e_1}{e_3}\cdot\frac{f_2}{f_1} = 1$.

**Solución.** Un punto $(x : y : z)$ está en $AD$ si $y : z = d_2 : d_3$, en $BE$ si $x : z = e_1 : e_3$ y en $CF$ si $x : y = f_1 : f_2$. Las dos primeras determinan un punto con $\frac yz = \frac{d_2}{d_3}$ y $\frac xz = \frac{e_1}{e_3}$; está en $CF$ si y solo si $\frac xy = \frac{e_1 d_3}{e_3 d_2} = \frac{f_1}{f_2}$, que es la condición. $\blacksquare$

> **Qué aprender:** como $\frac{d_3}{d_2} = \frac{BD}{DC}$, esto es exactamente el teorema de Ceva.

## Ejemplo 3: incentro, baricentro y Nagel

**Problema.** Prueba que el incentro $I$, el baricentro $G$ y el punto de Nagel $N$ están alineados con $NG = 2\,GI$.

**Solución.** Normalizando, $I = \frac{(a, b, c)}{2s}$ y $N = \frac{(s-a,\, s-b,\, s-c)}{s}$. Entonces $N + 2I = \frac{(s - a + a,\; s - b + b,\; s - c + c)}{s} = (1, 1, 1) = 3G$. Así $G = \frac{N + 2I}{3}$: está en el segmento $NI$ y lo divide en razón $NG : GI = 2 : 1$. $\blacksquare$

> **Qué aprender:** con coordenadas normalizadas, "$G$ divide a $NI$ en razón $2 : 1$" es una suma de vectores.

## Ejemplo 4: tangentes a la circunferencia de diámetro BC

**Problema** (guía de complejos de Jóvenes Talento). Desde $A$ se trazan las tangentes a la circunferencia de diámetro $BC$, que la tocan en $P$ y $Q$. Prueba que la recta $PQ$ pasa por el ortocentro $H$ de $ABC$.

**Solución.** Pon el origen en el punto medio $M$ de $BC$, de modo que $C = -B$ y el radio es $\rho = |B|$. La recta $PQ$ es la polar de $A$: los puntos $X$ con $X \cdot A = \rho^2$. Como $H$ es el ortocentro, $(H - B)\cdot(A - C) = 0$ y $(H - C)\cdot(A - B) = 0$, es decir, $(H - B)\cdot(A + B) = 0$ y $(H + B)\cdot(A - B) = 0$. Expandiendo y sumando: $2\,H \cdot A - 2|B|^2 = 0$, o sea $H \cdot A = \rho^2$. Así $H$ está en la polar de $A$. $\blacksquare$

> **Qué aprender:** con vectores, la polar respecto a una circunferencia centrada en el origen es una ecuación lineal $X \cdot A = \rho^2$.

## Inténtalo tú

En el triángulo de lados $a = 5$, $b = 6$, $c = 7$, ¿cuál es la primera coordenada **normalizada** del incentro?

<details><summary>Pista</summary>

$\frac{a}{a + b + c} = \frac{5}{18}$.

</details>

## Para profundizar

- Evan Chen, [Barycentric Coordinates in Olympiad Geometry](https://web.evanchen.cc/handouts/bary/bary-full.pdf) (en inglés).
