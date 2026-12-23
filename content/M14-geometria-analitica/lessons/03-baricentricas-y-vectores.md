# Baricéntricas y vectores

Las **coordenadas baricéntricas** describen un punto por **cuánto pesa** cada vértice del triángulo. Son ideales cuando el problema habla de cevianas, razones en los lados y áreas.

## Las palabras que vamos a usar

- **Área con corchetes:** $[XYZ]$ es el área del triángulo $XYZ$. **Con signo:** positiva si $X, Y, Z$ van en sentido antihorario y negativa si van en sentido horario.
- **Ceviana:** un segmento de un vértice a un punto del lado opuesto (alturas, medianas y bisectrices son cevianas).
  [[M14-ceviana]]
- **Coordenadas baricéntricas** de $P$ respecto a $ABC$: números $u$, $v$, $w$ con $P = uA + vB + wC$ y $u + v + w = 1$ (**normalizadas**). Muchas veces se escriben $(u : v : w)$ **sin normalizar**: solo importan las proporciones, y para normalizar se divide entre $u + v + w$.
- **Determinante** $3 \times 3$: un número que se calcula de una tabla así:
$$\det\begin{pmatrix}p & q & r\\ s & t & u\\ x & y & z\end{pmatrix} = p(tz - uy) - q(sz - ux) + r(sy - tx).$$

**Un ejemplo muy simple.** El punto medio de $BC$ es $\frac12 B + \frac12 C$: coordenadas $(0, \frac12, \frac12)$, o sin normalizar $(0 : 1 : 1)$. Y $\det\begin{pmatrix}1 & 0 & 0\\ 0 & 1 & 0\\ 0 & 0 & 1\end{pmatrix} = 1 \cdot (1 - 0) - 0 + 0 = 1$.

## Lo que hay que saber

- **Significado como áreas:** $u = \frac{[PBC]}{[ABC]}$, $v = \frac{[APC]}{[ABC]}$, $w = \frac{[ABP]}{[ABC]}$. Por eso $A = (1 : 0 : 0)$: el triángulo $ABC$ entero "pertenece" a $A$.
  [[M14-pesos]]
- **Centros:** baricentro $(1 : 1 : 1)$, incentro $(a : b : c)$, punto de Nagel $(s - a : s - b : s - c)$.
- **Área y alineación:** si $P_1$, $P_2$, $P_3$ tienen coordenadas **normalizadas** $(u_i, v_i, w_i)$, entonces $\frac{[P_1P_2P_3]}{[ABC]}$ es el determinante de la tabla con esas filas. Están **alineados** si y solo si ese determinante es $0$.
- **Rectas por un vértice:** los puntos de la ceviana $AD$ con $D = (0 : d_2 : d_3)$ son los que cumplen $y : z = d_2 : d_3$ (la coordenada de $A$ queda libre).

**Un ejemplo muy simple.** El baricentro normalizado es $(\frac13, \frac13, \frac13)$. Comprobación con áreas: $G$ parte el triángulo en tres de igual área, así que cada una es $\frac13$. ✓

## Para qué sirve y cuál es el objetivo

Calcular razones y áreas en un triángulo sin dibujar paralelas. El objetivo es escribir los puntos del problema en coordenadas y terminar con una cuenta.

## La receta

1. Escribe los puntos de los lados: un punto de $BC$ con $BD : DC = m : n$ es $(0 : n : m)$ (más cerca de $B$ significa más peso en $B$).
   [[M14-lado]]
2. Corta cevianas igualando razones.
3. Normaliza y usa el determinante para áreas o alineaciones.

## Cómo saber si lo hiciste bien

- Las coordenadas normalizadas deben sumar $1$.
- Un punto de un lado tiene un $0$ en la coordenada del vértice opuesto.

## Ejemplo 1: el triángulo de un séptimo

**Problema.** En $ABC$, $D$, $E$, $F$ están en $BC$, $CA$, $AB$ con $BD = \frac13 BC$, $CE = \frac13 CA$, $AF = \frac13 AB$. Las cevianas $AD$, $BE$, $CF$ forman un triángulo en el centro. ¿Qué fracción del área de $ABC$ ocupa?

[[M14-ej-septimo]]

**Paso 1, los puntos.** $D$ está a $\frac13$ de $B$: $D = \frac23 B + \frac13 C = (0 : 2 : 1)$. Igual $E = (1 : 0 : 2)$, $F = (2 : 1 : 0)$.

**Paso 2, cortar $AD$ y $BE$.** En $AD$: $y : z = 2 : 1$. En $BE$: $x : z = 1 : 2$. Con $z = 2$: $y = 4$, $x = 1$. El corte es $(1 : 4 : 2)$.

**Paso 3, los otros dos.** Rotando los papeles de $A$, $B$, $C$: $(2 : 1 : 4)$ y $(4 : 2 : 1)$.

**Paso 4, normalizar.** Cada uno suma $7$, así que se divide entre $7$. El determinante de una tabla con todo dividido entre $7$ queda dividido entre $7^3 = 343$.

**Paso 5, determinante.**
$$\det\begin{pmatrix}1 & 4 & 2\\ 2 & 1 & 4\\ 4 & 2 & 1\end{pmatrix} = 1(1 - 8) - 4(2 - 16) + 2(4 - 4) = -7 + 56 + 0 = 49.$$
Fracción: $\frac{49}{343} = \frac17$. $\blacksquare$

> **Qué aprender:** las cevianas son rectas "con una coordenada libre". Cortar dos de ellas es igualar razones.

## Ejemplo 2: Ceva en baricéntricas

**Problema.** Sean $D = (0 : d_2 : d_3)$, $E = (e_1 : 0 : e_3)$, $F = (f_1 : f_2 : 0)$ en los lados. Prueba que $AD$, $BE$, $CF$ concurren si y solo si $\frac{d_3}{d_2}\cdot\frac{e_1}{e_3}\cdot\frac{f_2}{f_1} = 1$.

[[M13-ceva]]

**Paso 1, las tres rectas.** $(x : y : z)$ está en $AD$ si $\frac yz = \frac{d_2}{d_3}$; en $BE$ si $\frac xz = \frac{e_1}{e_3}$; en $CF$ si $\frac xy = \frac{f_1}{f_2}$.

**Paso 2, cortar dos.** El corte de $AD$ y $BE$ cumple las dos primeras. Dividiéndolas: $\frac xy = \frac{e_1}{e_3} \cdot \frac{d_3}{d_2}$.

**Paso 3, la tercera.** Está en $CF$ si y solo si $\frac{e_1 d_3}{e_3 d_2} = \frac{f_1}{f_2}$, que es la condición del enunciado. $\blacksquare$

> **Qué aprender:** como $\frac{d_3}{d_2} = \frac{BD}{DC}$, esto es exactamente el **teorema de Ceva**: $\frac{BD}{DC}\cdot\frac{CE}{EA}\cdot\frac{AF}{FB} = 1$.

## Ejemplo 3: incentro, baricentro y Nagel

**Problema.** Prueba que el incentro $I$, el baricentro $G$ y el punto de Nagel $N$ están alineados con $NG = 2\,GI$.

[[M14-ej-nagel]]

**Paso 1, normalizar.** $a + b + c = 2s$, así que $I = \frac{(a,\ b,\ c)}{2s}$. Y $(s - a) + (s - b) + (s - c) = 3s - 2s = s$, así que $N = \frac{(s - a,\ s - b,\ s - c)}{s}$.

**Paso 2, sumar.** $N + 2I = \frac{(s - a + a,\ s - b + b,\ s - c + c)}{s} = (1, 1, 1) = 3G$.

**Paso 3, leer.** $G = \frac{N + 2I}{3} = \frac13 N + \frac23 I$: está en el segmento $NI$, a un tercio del camino desde $I$. Así $NG : GI = 2 : 1$. $\blacksquare$

> **Qué aprender:** con coordenadas normalizadas, "$G$ divide a $NI$ en razón $2 : 1$" es una suma de vectores.

## Ejemplo 4: tangentes a la circunferencia de diámetro BC

**Problema** (guía de complejos de Jóvenes Talento). Desde $A$ se trazan las tangentes a la circunferencia de diámetro $BC$, que la tocan en $P$ y $Q$. Prueba que la recta $PQ$ pasa por el ortocentro $H$ de $ABC$.

[[M14-ej-tangentes]]

**Paso 1, origen.** Pon el origen en el punto medio de $BC$ (el centro de la circunferencia). Entonces $C = -B$ y el radio es $\rho = |B|$.

**Paso 2, la polar.** Por el módulo de transformaciones, $PQ$ es la polar de $A$: los puntos $X$ con $X \cdot A = \rho^2$.

**Paso 3, las alturas.** $BH \perp AC$: $(H - B)\cdot(A + B) = 0$. $CH \perp AB$: $(H + B)\cdot(A - B) = 0$.

**Paso 4, expandir y sumar.** La primera da $H\cdot A + H\cdot B - B\cdot A - |B|^2 = 0$; la segunda, $H \cdot A - H\cdot B + B\cdot A - |B|^2 = 0$. Sumando: $2\,H\cdot A - 2|B|^2 = 0$.

**Paso 5, conclusión.** $H \cdot A = \rho^2$: $H$ está en la polar de $A$, la recta $PQ$. $\blacksquare$

> **Qué aprender:** con vectores, la polar respecto a una circunferencia centrada en el origen es una ecuación lineal $X \cdot A = \rho^2$.

## Inténtalo tú

En el triángulo de lados $a = 5$, $b = 6$, $c = 7$, ¿cuál es la primera coordenada **normalizada** del incentro?

<details><summary>Pista</summary>

El incentro es $(a : b : c)$; para normalizar divide entre $a + b + c$.

</details>

## Para profundizar

- Evan Chen, [Barycentric Coordinates in Olympiad Geometry](https://web.evanchen.cc/handouts/bary/bary-full.pdf) (en inglés).
