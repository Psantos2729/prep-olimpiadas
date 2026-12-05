# Biyecciones y binomiales

$\binom nk$ cuenta los subconjuntos de $k$ elementos de un conjunto de $n$. Casi todo problema de conteo de olimpiada se resuelve **transformando** los objetos en otros que ya sabes contar, mediante una **biyección** (una correspondencia uno a uno).

## Herramientas básicas

- **Estrellas y barras:** las soluciones de $x_1 + \cdots + x_k = n$ en enteros $\ge 0$ son $\binom{n + k - 1}{k - 1}$ (ordenar $n$ estrellas y $k - 1$ barras).
- **Caminos:** de $(0, 0)$ a $(a, b)$ con pasos a la derecha y arriba hay $\binom{a + b}{a}$ caminos.
- **Complemento e inclusión-exclusión:** contar lo que **no** se quiere suele ser más fácil.

## Ejemplo 1: estrellas y barras

**Problema.** ¿Cuántas soluciones tiene $x_1 + x_2 + x_3 + x_4 = 10$ en enteros no negativos?

**Solución.** Cada solución es una fila de $10$ estrellas y $3$ barras: $x_1$ estrellas antes de la primera barra, etc. Hay $\binom{13}{3} = 286$ filas. $\blacksquare$

> **Qué aprender:** si las variables deben ser $\ge 1$, cambia $y_i = x_i - 1$. Si tienen un **tope**, usa inclusión-exclusión (lo verás en la práctica).

## Ejemplo 2: sin vecinos

**Problema.** ¿Cuántos subconjuntos de $3$ elementos de $\{1, 2, \dots, 10\}$ no tienen dos números consecutivos?

**Solución.** Si $a < b < c$ no tienen consecutivos, entonces $a < b - 1 < c - 2$ son tres números **distintos cualesquiera** de $\{1, \dots, 8\}$. Y al revés: de $a' < b' < c'$ en $\{1, \dots, 8\}$ se recupera $(a', b' + 1, c' + 2)$. Es una biyección, así que hay $\binom83 = 56$. $\blacksquare$

> **Qué aprender:** "aplastar" los huecos obligatorios convierte una condición incómoda en **ninguna condición**. En general hay $\binom{n - k + 1}{k}$.

## Ejemplo 3: subconjuntos con suma par

**Problema.** ¿Cuántos subconjuntos de $\{1, 2, \dots, n\}$ tienen suma par ($n \ge 1$)?

**Solución.** Cambiar si el $1$ está o no está (agregarlo o quitarlo) cambia la paridad de la suma. Eso empareja cada subconjunto de suma par con uno de suma impar, así que son la mitad: $2^{n-1}$. $\blacksquare$

> **Qué aprender:** una **involución** que cambia la propiedad prueba que hay tantos de un tipo como del otro.

## Ejemplo 4: comité con presidente

**Problema.** Prueba que $\displaystyle\sum_{k=0}^{n} k\binom nk = n\,2^{n-1}$.

**Solución.** Cuenta los pares (comité, presidente del comité) de un grupo de $n$ personas. Eligiendo primero un comité de $k$ y luego su presidente: $\sum k\binom nk$. Eligiendo primero el presidente ($n$ formas) y luego quiénes más entran ($2^{n-1}$): $n\,2^{n-1}$. $\blacksquare$

> **Qué aprender:** un factor $k$ delante de $\binom nk$ suele ser "**elegir uno especial**" dentro del grupo.

## Ejemplo 5: caminos que esquivan un punto

**Problema.** ¿Cuántos caminos de $(0, 0)$ a $(5, 5)$, con pasos a la derecha y arriba, **no** pasan por $(2, 2)$?

**Solución.** En total hay $\binom{10}{5} = 252$. Los que pasan por $(2, 2)$ son $\binom42 \cdot \binom63 = 6 \cdot 20 = 120$. Quedan $132$. $\blacksquare$

> **Qué aprender:** los caminos que pasan por un punto se cuentan como **producto** (antes por después). Con varios puntos prohibidos, inclusión-exclusión.

## Inténtalo tú

Prueba la identidad del palo de hockey: $\displaystyle\binom kk + \binom{k+1}{k} + \cdots + \binom nk = \binom{n+1}{k+1}$.

<details><summary>Pista</summary>

Un subconjunto de $k + 1$ elementos de $\{1, \dots, n + 1\}$ tiene un **máximo** $m + 1$; los otros $k$ se eligen entre $\{1, \dots, m\}$.

</details>

## Para profundizar

- Yufei Zhao, [Bijections](https://yufeizhao.com/olympiad/bijections.pdf) (en inglés).
- Apuntes de OMA Foros: [Números combinatorios](https://omaforos.com.ar/viewtopic.php?t=7), [Cajitas y bolitas](https://omaforos.com.ar/viewtopic.php?t=49) y [Caminos](https://omaforos.com.ar/viewtopic.php?t=1072).
