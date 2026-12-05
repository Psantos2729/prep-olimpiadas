# Ecuaciones diofánticas

Una ecuación **diofántica** pide las soluciones enteras. No hay un método único, pero casi todas se resuelven con una mezcla de cuatro ideas:

1. **Factorizar:** llevar la ecuación a "producto = número fijo" y repartir los divisores.
2. **Mirar módulo algo:** descartar casos o probar que no hay soluciones.
3. **Acotar:** probar que las variables son chicas y revisar a mano, o atrapar una expresión entre dos cuadrados consecutivos.
4. **Valuaciones y órdenes** para ecuaciones con potencias.

## Ejemplo 1: factorizar con un truco

**Problema.** Halla todos los enteros positivos $x, y$ con $xy = x + y + 1$.

**Solución.** $xy - x - y + 1 = 2$, es decir $(x - 1)(y - 1) = 2$. Con $x - 1, y - 1 \ge 0$, las opciones son $1 \cdot 2$ y $2 \cdot 1$: $(x, y) = (2, 3)$ o $(3, 2)$. $\blacksquare$

> **Qué aprender:** $xy + ax + by$ se completa a $(x + b)(y + a) - ab$. Es el **truco de Simon** para factorizar.

## Ejemplo 2: imposible módulo 3

**Problema.** Prueba que $x^2 - 3y^2 = 2$ no tiene soluciones enteras.

**Solución.** Módulo $3$: $x^2 \equiv 2$. Pero los cuadrados módulo $3$ son $0$ y $1$. $\blacksquare$

> **Qué aprender:** elige el módulo que **mata uno de los términos** ($3y^2$ aquí). Así queda una sola potencia, con pocos valores posibles.

## Ejemplo 3: acotar ordenando

**Problema.** Halla todas las ternas de enteros positivos $a \le b \le c$ con $\frac1a + \frac1b + \frac1c = 1$.

**Solución.** Como $a$ es el menor, $1 \le \frac3a$, así que $a \le 3$; y $a \ge 2$.

- $a = 2$: $\frac1b + \frac1c = \frac12$, con $b \le 4$ y $b \ge 3$: $b = 3, c = 6$ o $b = 4, c = 4$.
- $a = 3$: $\frac1b + \frac1c = \frac23$, con $b \le 3$: $b = c = 3$.

Las soluciones son $(2, 3, 6)$, $(2, 4, 4)$, $(3, 3, 3)$. $\blacksquare$

> **Qué aprender:** **ordena** las variables y usa que la menor carga con la mayor parte. Cada paso reduce un caso infinito a pocos.

## Ejemplo 4: entre dos cuadrados

**Problema.** Halla todos los enteros $x$ tales que $x^2 + x + 1$ es un cuadrado perfecto.

**Solución.** Si $x \ge 1$: $x^2 < x^2 + x + 1 < (x + 1)^2$, así que no es cuadrado. Si $x \le -2$: $(x + 1)^2 < x^2 + x + 1 < x^2$, tampoco. Quedan $x = 0$ y $x = -1$, que dan $1$. $\blacksquare$

> **Qué aprender:** si una expresión cae **estrictamente entre dos cuadrados consecutivos**, no es cuadrado. Lo mismo con cubos.

## Ejemplo 5: la ecuación de Pell

**Problema.** Prueba que $x^2 - 2y^2 = 1$ tiene infinitas soluciones en enteros positivos.

**Solución.** $(3, 2)$ es solución. Si $(x, y)$ lo es, entonces $(3x + 4y, 2x + 3y)$ también:
$$(3x + 4y)^2 - 2(2x + 3y)^2 = 9x^2 + 24xy + 16y^2 - 8x^2 - 24xy - 18y^2 = x^2 - 2y^2 = 1.$$
Como la nueva solución es mayor, se obtienen infinitas: $(3, 2), (17, 12), (99, 70), \dots$ $\blacksquare$

> **Qué aprender:** las soluciones de $x^2 - dy^2 = 1$ salen de las potencias $(x_1 + y_1\sqrt d)^n$. Si la ecuación es de tipo Pell, **no** esperes pocas soluciones.

## Inténtalo tú

Prueba que $2^x + 3 = y^2$ no tiene soluciones con $x \ge 1$ entero.

<details><summary>Pista</summary>

Si $x \ge 2$, mira módulo $4$. El caso $x = 1$ se revisa a mano.

</details>

## Para profundizar

- Justin Stevens, [Olympiad Number Theory Through Challenging Problems](https://s3.amazonaws.com/aops-cdn.artofproblemsolving.com/resources/articles/olympiad-number-theory.pdf), capítulos de ecuaciones diofánticas (en inglés).
- Evan Chen, [OTIS Excerpts](https://web.evanchen.cc/textbooks/OTIS-Excerpts.pdf), capítulos de teoría de números (en inglés).
