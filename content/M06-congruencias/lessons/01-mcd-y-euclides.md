# Máximo común divisor y el algoritmo de Euclides

El **máximo común divisor** $\gcd(a, b)$ es el mayor entero que divide a $a$ y a $b$. Tres hechos lo resuelven casi todo:

1. **Restar múltiplos no cambia el mcd:** $\gcd(a, b) = \gcd(a - kb, b)$ para todo entero $k$.
2. **Bézout:** existen enteros $x, y$ con $ax + by = \gcd(a, b)$. En particular, si $d \mid a$ y $d \mid b$, entonces $d$ divide a **cualquier combinación** $ax + by$.
3. **Lema de Euclides:** si $a \mid bc$ y $\gcd(a, b) = 1$, entonces $a \mid c$.

## Ejemplo 1: eliminar la variable

**Problema.** Prueba que $\gcd(n^2 + 1, n + 1)$ es $1$ o $2$ para todo entero $n$.

**Solución.** Sea $d$ el mcd. Divide a $n^2 + 1$ y a $(n - 1)(n + 1) = n^2 - 1$, así que divide a la diferencia, $2$. Ambos valores se dan: $n = 2$ da $\gcd(5, 3) = 1$ y $n = 1$ da $\gcd(2, 2) = 2$. $\blacksquare$

> **Qué aprender:** busca una combinación de los dos números en la que **desaparezca $n$**. Lo que quede acota al mcd.

## Ejemplo 2: el algoritmo de Euclides y Bézout

**Problema.** Halla $\gcd(91, 35)$ y enteros $x, y$ con $91x + 35y = \gcd(91, 35)$.

**Solución.** Divisiones sucesivas: $91 = 2 \cdot 35 + 21$, $35 = 1 \cdot 21 + 14$, $21 = 1 \cdot 14 + 7$, $14 = 2 \cdot 7$. El mcd es el último resto no nulo, $7$. Volviendo hacia atrás:
$$7 = 21 - 14 = 21 - (35 - 21) = 2 \cdot 21 - 35 = 2(91 - 2 \cdot 35) - 35 = 2 \cdot 91 - 5 \cdot 35.$$
Así $x = 2$, $y = -5$. $\blacksquare$

> **Qué aprender:** el algoritmo no solo da el mcd: **deshaciéndolo** se obtienen los coeficientes de Bézout.

## Ejemplo 3: mcd de potencias de 2 menos 1

**Problema.** Prueba que $\gcd(2^m - 1, 2^n - 1) = 2^{\gcd(m, n)} - 1$.

**Solución.** Si $m > n$: $2^m - 1 - 2^{m-n}(2^n - 1) = 2^{m-n} - 1$. Así $\gcd(2^m - 1, 2^n - 1) = \gcd(2^{m-n} - 1, 2^n - 1)$: los **exponentes** siguen el algoritmo de Euclides. Al terminar, uno de los exponentes es $\gcd(m, n)$ y el otro $0$, y $\gcd(2^g - 1, 2^0 - 1) = \gcd(2^g - 1, 0) = 2^g - 1$. $\blacksquare$

> **Qué aprender:** cuando una operación sobre los números "se refleja" en los exponentes, el mcd viaja con ella. Vale igual con cualquier base $a \ge 2$.

## Ejemplo 4: factoriales consecutivos

**Problema.** Prueba que $\gcd(n! + 1, (n + 1)! + 1) = 1$ para todo $n \ge 1$.

**Solución.** Sea $d$ el mcd. Divide a $(n + 1)! + 1 - (n + 1)(n! + 1) = 1 - (n + 1) = -n$. Si $d \mid n$, entonces $d \mid n!$, y como $d \mid n! + 1$, $d \mid 1$. $\blacksquare$

> **Qué aprender:** multiplica el número "chico" por lo necesario para que el término grande se cancele.

## Ejemplo 5: el lema de Euclides

**Problema.** Si $\gcd(a, b) = 1$ y $a \mid bc$, prueba que $a \mid c$.

**Solución.** Por Bézout, $ax + by = 1$ para ciertos enteros. Multiplicando por $c$: $c = acx + bcy$. El primer término es múltiplo de $a$, y el segundo también porque $a \mid bc$. $\blacksquare$

> **Qué aprender:** Bézout es la forma de **usar** que $\gcd = 1$. De aquí sale que la factorización en primos es única.

## Inténtalo tú

Sean $a, b$ enteros con $\gcd(a, b) = 1$. Prueba que $\gcd(a + b, a^2 + b^2)$ es $1$ o $2$.

<details><summary>Pista</summary>

$a^2 + b^2 = (a + b)^2 - 2ab$, así que el mcd divide a $2ab$. Un primo que divida a $a$ y a $a + b$ también divide a $b$.

</details>

## Para profundizar

- Justin Stevens, [Olympiad Number Theory Through Challenging Problems](https://s3.amazonaws.com/aops-cdn.artofproblemsolving.com/resources/articles/olympiad-number-theory.pdf), capítulo 1 (en inglés).
- Apunte de OMA Foros: [Divisibilidad](https://omaforos.com.ar/viewtopic.php?t=2131).
