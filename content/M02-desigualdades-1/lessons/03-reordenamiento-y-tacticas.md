# Reordenamiento, homogeneizar y sumas de cuadrados

## La desigualdad del reordenamiento

Si $a_1 \le a_2 \le \cdots \le a_n$ y $b_1 \le b_2 \le \cdots \le b_n$, entonces para cualquier reordenamiento $c_1, \dots, c_n$ de los $b$,
$$a_1 b_1 + \cdots + a_n b_n \;\ge\; a_1 c_1 + \cdots + a_n c_n \;\ge\; a_1 b_n + a_2 b_{n-1} + \cdots + a_n b_1.$$
En palabras: la suma de productos es **máxima** cuando grandes van con grandes y **mínima** cuando grandes van con chicos. No hace falta que los números sean positivos.

## Homogeneizar

Una desigualdad es **homogénea** si todos sus términos tienen el mismo grado. Si hay una condición como $a + b + c = 1$, úsala para volver homogénea la desigualdad: un $1$ se puede cambiar por $a + b + c$, un $3$ por $3(a+b+c)$, etc. Las desigualdades homogéneas son más fáciles de atacar con AM-GM, Cauchy-Schwarz o sumas de cuadrados.

## Ejemplo 1: la desigualdad más usada

**Problema.** Prueba que $a^2 + b^2 + c^2 \ge ab + bc + ca$ para reales cualesquiera.

**Solución 1 (suma de cuadrados).** La diferencia es $\frac12\left[(a-b)^2 + (b-c)^2 + (c-a)^2\right] \ge 0$.

**Solución 2 (reordenamiento).** Las listas $(a, b, c)$ y $(a, b, c)$ están ordenadas igual, así que $a\cdot a + b \cdot b + c \cdot c \ge a \cdot b + b \cdot c + c \cdot a$ (el lado derecho es un reordenamiento de la segunda lista). $\blacksquare$

> **Qué aprender:** memoriza esta desigualdad y su forma $(a+b+c)^2 \ge 3(ab+bc+ca)$. Aparece al final de muchísimas soluciones.

## Ejemplo 2: cubos contra productos mezclados

**Problema.** Sean $a, b, c > 0$. Prueba que $a^3 + b^3 + c^3 \ge a^2 b + b^2 c + c^2 a$.

**Solución.** Las listas $(a^2, b^2, c^2)$ y $(a, b, c)$ están ordenadas igual (en positivos, el mayor tiene el mayor cuadrado). Por reordenamiento,
$$a^2 \cdot a + b^2 \cdot b + c^2 \cdot c \;\ge\; a^2 \cdot b + b^2 \cdot c + c^2 \cdot a,$$
porque $(b, c, a)$ es un reordenamiento de $(a, b, c)$. $\blacksquare$

> **Qué aprender:** escribe cada término como **producto de dos factores** que vengan de listas ordenadas igual. El lado "mezclado" es siempre el menor.

## Ejemplo 3: homogeneizar con la condición

**Problema.** Sean $a, b, c$ reales con $a + b + c = 1$. Prueba que $a^2 + b^2 + c^2 \ge \frac13$.

**Solución.** Cambia $\frac13$ por $\frac{(a+b+c)^2}{3}$, que vale lo mismo. La desigualdad se vuelve $3(a^2+b^2+c^2) \ge (a+b+c)^2$, es decir $2(a^2+b^2+c^2) \ge 2(ab+bc+ca)$: el ejemplo 1. $\blacksquare$

> **Qué aprender:** con la condición, cada número se "disfraza" del grado que necesitas. Después de homogeneizar, la condición ya no hace falta.

## Ejemplo 4: Chebyshev, hijo del reordenamiento

**Problema.** Sean $a \ge b \ge c$ y $x \ge y \ge z$. Prueba que $3(ax + by + cz) \ge (a+b+c)(x+y+z)$.

**Solución.** Por reordenamiento, $ax + by + cz$ es mayor o igual que cada una de las tres sumas
$$ax + by + cz, \qquad ay + bz + cx, \qquad az + bx + cy.$$
Sumando las tres desigualdades, $3(ax + by + cz) \ge (a + b + c)(x + y + z)$, porque el lado derecho, desarrollado, es justo la suma de esas tres sumas. $\blacksquare$

> **Qué aprender:** sumar varias aplicaciones del reordenamiento (una por cada "rotación") da la desigualdad de **Chebyshev**.

## Ejemplo 5: nunca olvides el caso de igualdad

**Problema.** Halla todos los reales $x, y$ con $x^2 + y^2 + 1 = xy + x + y$.

**Solución.** Multiplicando por $2$ y reordenando,
$$(x - y)^2 + (x - 1)^2 + (y - 1)^2 = 2x^2 + 2y^2 + 2 - 2xy - 2x - 2y = 0.$$
Una suma de cuadrados es $0$ solo si cada uno es $0$: $x = y = 1$. Esa es la única solución. $\blacksquare$

> **Qué aprender:** una ecuación puede ser una **desigualdad en su caso de igualdad**. Si ves "$\ge$" escondido, la ecuación obliga a la igualdad.

## Inténtalo tú

Sean $a, b, c > 0$. Prueba que $\dfrac{a + b + c}{3} \le \sqrt{\dfrac{a^2 + b^2 + c^2}{3}}$ usando el ejemplo 3, y después que $a^4 + b^4 + c^4 \ge abc(a + b + c)$.

<details><summary>Pista</summary>

Para la segunda, aplica dos veces el ejemplo 1: primero con $a^2, b^2, c^2$ y después con $ab, bc, ca$.

</details>

## Para profundizar

- Apunte de OMA Foros: [Reordenamiento](https://omaforos.com.ar/viewtopic.php?t=932).
- Evan Chen, [A Brief Introduction to Olympiad Inequalities](https://web.evanchen.cc/handouts/Ineq/en.pdf) (en inglés).
