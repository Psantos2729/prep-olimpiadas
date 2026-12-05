# Polinomios con coeficientes enteros e interpolación

## El lema clave

Si $P$ tiene **coeficientes enteros** y $a, b$ son enteros, entonces
$$a - b \;\mid\; P(a) - P(b).$$
Sale de que $a - b$ divide a $a^k - b^k = (a - b)(a^{k-1} + \cdots + b^{k-1})$ para cada $k$.

## Interpolación

Por $n+1$ puntos con abscisas distintas pasa **exactamente un** polinomio de grado $\le n$ (existencia: fórmula de Lagrange; unicidad: la diferencia de dos tendría $n+1$ raíces). Por eso los valores de $P$ en pocos puntos lo determinan.

## Ejemplo 1: un polinomio imposible

**Problema.** ¿Existe un polinomio con coeficientes enteros tal que $P(1) = 2$ y $P(3) = 5$?

**Solución.** No: tendría que cumplirse $3 - 1 \mid P(3) - P(1)$, es decir $2 \mid 3$. $\blacksquare$

> **Qué aprender:** antes de buscar el polinomio, revisa las divisibilidades $a - b \mid P(a) - P(b)$. Descartan muchísimo.

## Ejemplo 2: Lagrange a mano

**Problema.** Halla el polinomio de grado $\le 2$ con $P(0) = 1$, $P(1) = 3$ y $P(2) = 7$.

**Solución.** Escribe $P(x) = ax^2 + bx + c$. Con $P(0) = 1$, $c = 1$. Después $a + b = 2$ y $4a + 2b = 6$, de donde $a = 1$, $b = 1$: $P(x) = x^2 + x + 1$. Por unicidad es el único. $\blacksquare$

> **Qué aprender:** con pocos puntos basta un sistema. La fórmula de Lagrange sirve sobre todo para **demostrar** cosas, no para calcular.

## Ejemplo 3: diferencias finitas

**Problema.** $P$ tiene grado $3$ y $P(1) = 1$, $P(2) = 8$, $P(3) = 27$, $P(4) = 65$. Halla $P(5)$.

**Solución.** $P(x) - x^3$ tiene grado $\le 3$ y se anula en $1, 2, 3$, así que $P(x) - x^3 = c(x-1)(x-2)(x-3)$. Con $x = 4$: $65 - 64 = 6c$, $c = \frac16$. Entonces $P(5) = 125 + \frac16 \cdot 4 \cdot 3 \cdot 2 = 129$. $\blacksquare$

> **Qué aprender:** resta lo que $P$ "parece ser" y factoriza lo que queda. (Otra vía: en un polinomio de grado $3$, la tercera diferencia de valores consecutivos es constante.)

## Ejemplo 4: encontrar $N$ con divisibilidades

**Problema.** $P$ tiene coeficientes enteros, $P(21) = 17$, $P(32) = -247$ y $P(37) = 33$. Si $P(N) = N + 51$ para algún entero $N$, halla $N$.

**Solución.** Por el lema, $N - 21 \mid P(N) - P(21) = N + 34$, y como $N - 21 \mid N - 21$, resulta $N - 21 \mid 55$. Igual, $N - 37 \mid N + 18$ da $N - 37 \mid 55$. Los dos números $N - 21$ y $N - 37$ dividen a $55$ y se diferencian en $16$: revisando los divisores $\pm1, \pm5, \pm11, \pm55$, solo sirven $(5, -11)$ y $(11, -5)$, o sea $N = 26$ o $N = 32$. Pero $N = 32$ no sirve: $P(32) = -247 \ne 83$. Para $N = 26$, el tercer dato da $26 - 32 \mid (26 + 51) - (-247)$, es decir $-6 \mid 324$, que se cumple. La respuesta es $N = 26$. $\blacksquare$

> **Qué aprender:** de "$a - b \mid P(a) - P(b)$" se pasa a "$a - b \mid$ un número fijo" restando un múltiplo de $a - b$. Después solo quedan pocos candidatos.

## Ejemplo 5: el valor $2$ en cuatro puntos

**Problema.** $P$ tiene coeficientes enteros y $P(a) = P(b) = P(c) = P(d) = 2$ para cuatro enteros distintos. Prueba que $P(n) \ne 5$ para todo entero $n$.

**Solución.** $P(x) - 2 = (x-a)(x-b)(x-c)(x-d)\,Q(x)$ con $Q$ de coeficientes enteros (dividir entre $x - a$ con $a$ entero conserva coeficientes enteros). Si $P(n) = 5$, entonces $(n-a)(n-b)(n-c)(n-d)\,Q(n) = 3$. Los cuatro primeros factores son enteros **distintos** que dividen a $3$, así que son $1, -1, 3, -3$ en algún orden. Su producto es $9$, que no divide a $3$. Contradicción. $\blacksquare$

> **Qué aprender:** $3$ tiene solo cuatro divisores; cuatro factores distintos los agotan. Con **tres** puntos el argumento falla (busca tú un ejemplo): contar bien los divisores es todo el problema.

## Inténtalo tú

$P$ tiene coeficientes enteros y $P(0)$ y $P(1)$ son impares. Prueba que $P$ no tiene raíces enteras.

<details><summary>Pista</summary>

Todo entero $n$ es par o impar. Usa el lema con $b = 0$ o $b = 1$ para ver la paridad de $P(n)$.

</details>

## Para profundizar

- Yufei Zhao, [Integer Polynomials](https://yufeizhao.com/olympiad/intpoly.pdf) (en inglés).
- Apunte de OMA Foros: [Lema útil de polinomios](https://omaforos.com.ar/viewtopic.php?t=321).
