# Recurrencias y números de Catalan

Cuando no hay una fórmula directa, se cuenta el caso $n$ **a partir de los casos más chicos**: se mira qué pasa al principio (o al final) y se clasifica.

- **Fibonacci:** $F_1 = F_2 = 1$, $F_{n+2} = F_{n+1} + F_n$.
- **Catalan:** $C_0 = 1$, $C_{n+1} = \sum_{i=0}^{n} C_i C_{n-i}$, con fórmula $C_n = \frac{1}{n+1}\binom{2n}{n}$: $1, 1, 2, 5, 14, 42, 132, \dots$
- **Desarreglos:** permutaciones sin puntos fijos, $D_n = (n - 1)(D_{n-1} + D_{n-2})$.

## Ejemplo 1: dominós

**Problema.** ¿De cuántas formas se cubre un tablero de $2 \times 10$ con dominós de $2 \times 1$?

**Solución.** Sea $a_n$ el número para $2 \times n$. Mira la columna de la izquierda: o tiene un dominó vertical (queda $2 \times (n - 1)$), o dos horizontales apilados (queda $2 \times (n - 2)$). Así $a_n = a_{n-1} + a_{n-2}$ con $a_1 = 1$, $a_2 = 2$: $1, 2, 3, 5, 8, 13, 21, 34, 55, 89$. Hay $89$. $\blacksquare$

> **Qué aprender:** clasifica por **cómo empieza** el objeto. Cada caso deja un objeto del mismo tipo, más chico.

## Ejemplo 2: sin dos unos seguidos

**Problema.** ¿Cuántas cadenas de $10$ dígitos, cada uno $0$ o $1$, no tienen dos $1$ seguidos?

**Solución.** Sea $b_n$ la cantidad. Si la cadena empieza en $0$, el resto es cualquier cadena válida de largo $n - 1$; si empieza en $1$, el siguiente es $0$ y el resto es válida de largo $n - 2$. Así $b_n = b_{n-1} + b_{n-2}$ con $b_1 = 2$, $b_2 = 3$: $2, 3, 5, 8, \dots$, y $b_{10} = 144$. $\blacksquare$

> **Qué aprender:** problemas distintos con la **misma recurrencia** tienen la misma respuesta. Aquí $b_n = F_{n+2}$.

## Ejemplo 3: paréntesis balanceados

**Problema.** ¿Cuántas formas hay de escribir $5$ pares de paréntesis bien balanceados?

**Solución.** El primer "(" se cierra con algún ")". Entre ellos hay una expresión balanceada con $i$ pares y después otra con $n - 1 - i$ pares. Así $C_n = \sum_i C_i C_{n-1-i}$, la recurrencia de Catalan: $C_5 = 42$. $\blacksquare$

> **Qué aprender:** la estructura "**primer elemento + lo de adentro + lo de afuera**" es la marca de Catalan. También cuenta triangulaciones de polígonos y árboles binarios.

## Ejemplo 4: el principio de reflexión

**Problema.** Prueba que hay $\frac{1}{n+1}\binom{2n}{n}$ caminos de $(0, 0)$ a $(n, n)$ con pasos a la derecha y arriba que nunca suben por encima de la diagonal $y = x$.

**Solución.** Cuenta los **malos**: tocan la recta $y = x + 1$. Refleja la parte del camino **después** del primer toque respecto a esa recta: el final $(n, n)$ pasa a $(n - 1, n + 1)$. Esto es una biyección entre caminos malos y todos los caminos a $(n - 1, n + 1)$, que son $\binom{2n}{n-1}$. Así los buenos son $\binom{2n}{n} - \binom{2n}{n-1} = \frac{1}{n+1}\binom{2n}{n}$. $\blacksquare$

> **Qué aprender:** para contar caminos que no cruzan una recta, **refleja** desde el primer cruce.

## Ejemplo 5: desarreglos

**Problema.** Cinco personas dejan sus sombreros y luego cada una toma uno al azar. ¿De cuántas formas ninguna toma el suyo?

**Solución.** Sea $D_n$ la cantidad. La persona $1$ toma el sombrero de alguien $k \ne 1$ ($n - 1$ opciones). Si $k$ toma el sombrero de $1$, los demás forman un desarreglo de $n - 2$. Si no, es como un desarreglo de $n - 1$ (con "$k$ no toma el de $1$" en el papel de "no toma el suyo"). Así $D_n = (n - 1)(D_{n-1} + D_{n-2})$ con $D_1 = 0$, $D_2 = 1$: $D_3 = 2$, $D_4 = 9$, $D_5 = 44$. $\blacksquare$

> **Qué aprender:** si la recurrencia se te complica, **cambia el nombre** de algo para que el caso restante se parezca al original.

## Inténtalo tú

¿De cuántas formas se sube una escalera de $10$ escalones, dando pasos de $1$ o de $2$ escalones?

<details><summary>Pista</summary>

El último paso es de $1$ o de $2$: la recurrencia es la de Fibonacci.

</details>

## Para profundizar

- Yufei Zhao, [Combinatorics problems (Winter Camp 2008)](https://yufeizhao.com/olympiad/wc08/comb.pdf) (en inglés).
- Apunte de OMA Foros: [Números de Catalan](https://omaforos.com.ar/viewtopic.php?t=770).
