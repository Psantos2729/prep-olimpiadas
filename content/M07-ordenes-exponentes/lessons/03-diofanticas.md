# Ecuaciones diofánticas

"Halla todos los enteros $x, y$ tales que…": así empiezan muchísimos problemas de teoría de números. Esta lección junta las cuatro ideas que las resuelven casi siempre.

## Las palabras que vamos a usar

- **Ecuación diofántica:** una ecuación donde solo valen soluciones **enteras** (o enteras positivas, según el enunciado).
- **Solución:** una lista de valores, como $(x, y) = (2, 3)$, que cumple la ecuación.
- **Acotar:** probar que una variable no puede ser muy grande (por ejemplo, $x \le 3$) para luego revisar pocos casos a mano.
- **Cuadrado perfecto:** $0, 1, 4, 9, \dots$ **Cuadrados consecutivos:** $k^2$ y $(k + 1)^2$; entre ellos no hay ningún otro cuadrado.

## Las cuatro ideas

1. **Factorizar:** llevar la ecuación a "producto $=$ número fijo" y repartir los divisores.
2. **Mirar módulo algo:** reducir ambos lados módulo un número; si no coinciden, no hay soluciones.
3. **Acotar:** probar que las variables son chicas, o atrapar una expresión entre dos cuadrados consecutivos.
4. **Valuaciones y órdenes** (lecciones anteriores) para ecuaciones con potencias.

**Un ejemplo muy simple de factorizar.** $xy = 6$ con $x, y$ enteros positivos: $(x, y)$ es $(1, 6), (2, 3), (3, 2)$ o $(6, 1)$. Un producto fijo tiene **pocas** formas de repartirse.

**Un ejemplo muy simple de módulo.** $x^2 = 4y + 3$ no tiene soluciones: módulo $4$, un cuadrado es $0$ o $1$, pero $4y + 3 \equiv 3$.

## Para qué sirve y cuál es el objetivo

El objetivo es reducir **infinitas** posibilidades a **pocas**, revisarlas, y **verificar** cada solución encontrada. Como en "hallar todos", hay que probar las dos direcciones.

## La receta

1. Prueba valores chicos para adivinar las soluciones.
2. Intenta factorizar (agrega o resta constantes si hace falta).
3. Si no factoriza, prueba módulos chicos ($3$, $4$, $8$, $9$) buscando una contradicción.
4. Si hay variables "grandes", acota.
5. Verifica cada solución.

## Cómo saber si lo hiciste bien

- ¿Consideraste divisores **negativos** si las variables pueden ser negativas?
- ¿Verificaste todas las soluciones en la ecuación original?
- ¿Tus casos cubren todo (por ejemplo, $x \ge 1$ y $x \le -2$ y los del medio)?

## Ejemplo 1: factorizar con un truco

**Problema.** Halla todos los enteros positivos $x, y$ con $xy = x + y + 1$.

**Paso 1, todo a un lado.** $xy - x - y = 1$.

**Paso 2, completar.** $(x - 1)(y - 1) = xy - x - y + 1$. Sumando $1$ a ambos lados: $(x - 1)(y - 1) = 2$.

**Paso 3, repartir.** $x - 1$ y $y - 1$ son enteros $\ge 0$ con producto $2$: $1 \cdot 2$ o $2 \cdot 1$.

**Paso 4, soluciones.** $(x, y) = (2, 3)$ o $(3, 2)$. Comprobación: $6 = 2 + 3 + 1$. ✓ $\blacksquare$

> **Qué aprender:** $xy + ax + by$ se completa a $(x + b)(y + a) - ab$. Es el **truco de Simon**.

## Ejemplo 2: imposible módulo 3

**Problema.** Prueba que $x^2 - 3y^2 = 2$ no tiene soluciones enteras.

**Paso 1, elegir módulo.** Módulo $3$ el término $3y^2$ desaparece.

**Paso 2, reducir.** $x^2 \equiv 2 \pmod 3$.

**Paso 3, cuadrados módulo $3$.** $0^2 = 0$, $1^2 = 1$, $2^2 = 4 \equiv 1$. Solo $0$ y $1$.

**Paso 4, contradicción.** $2$ no es un cuadrado módulo $3$. $\blacksquare$

> **Qué aprender:** elige el módulo que **mata uno de los términos**.

## Ejemplo 3: acotar ordenando

**Problema.** Halla todas las ternas de enteros positivos $a \le b \le c$ con $\frac1a + \frac1b + \frac1c = 1$.

**Paso 1, acotar $a$.** Como $a$ es el menor, $\frac1a$ es la fracción mayor: $1 = \frac1a + \frac1b + \frac1c \le \frac3a$, así que $a \le 3$. Y $a = 1$ es imposible (las otras fracciones tendrían que sumar $0$). Así $a \in \{2, 3\}$.

**Paso 2, $a = 2$.** $\frac1b + \frac1c = \frac12$. Como $b \le c$: $\frac12 \le \frac2b$, o sea $b \le 4$; y $b > 2$. Con $b = 3$: $\frac1c = \frac16$, $c = 6$. Con $b = 4$: $c = 4$.

**Paso 3, $a = 3$.** $\frac1b + \frac1c = \frac23 \le \frac2b$, así $b \le 3$, y $b \ge a = 3$: $b = 3$, $c = 3$.

**Paso 4, respuesta.** $(2, 3, 6)$, $(2, 4, 4)$, $(3, 3, 3)$. $\blacksquare$

> **Qué aprender:** **ordena** las variables; la menor carga con la mayor parte.

## Ejemplo 4: entre dos cuadrados

**Problema.** Halla todos los enteros $x$ tales que $x^2 + x + 1$ es un cuadrado perfecto.

[[M07-ej-entre]]

**Paso 1, caso $x \ge 1$.** $x^2 < x^2 + x + 1$ (porque $x + 1 > 0$) y $x^2 + x + 1 < x^2 + 2x + 1 = (x + 1)^2$ (porque $x > 0$). Está estrictamente entre dos cuadrados consecutivos: no es cuadrado.

**Paso 2, caso $x \le -2$.** $(x + 1)^2 = x^2 + 2x + 1 < x^2 + x + 1$ (porque $x < 0$) y $x^2 + x + 1 < x^2$ (porque $x + 1 < 0$). De nuevo, entre dos cuadrados consecutivos.

**Paso 3, lo que queda.** $x = 0$: $1 = 1^2$ ✓. $x = -1$: $1$ ✓.

**Paso 4, respuesta.** $x = 0$ o $x = -1$. $\blacksquare$

> **Qué aprender:** si una expresión cae **estrictamente entre dos cuadrados consecutivos**, no es cuadrado.

## Ejemplo 5: la ecuación de Pell

**Problema.** Prueba que $x^2 - 2y^2 = 1$ tiene infinitas soluciones en enteros positivos.

**Paso 1, una solución.** $(3, 2)$: $9 - 8 = 1$. ✓

**Paso 2, fabricar otra.** Si $(x, y)$ es solución, prueba con $(3x + 4y, 2x + 3y)$:
$$(3x + 4y)^2 - 2(2x + 3y)^2 = 9x^2 + 24xy + 16y^2 - 8x^2 - 24xy - 18y^2 = x^2 - 2y^2 = 1.$$

**Paso 3, siempre crece.** $3x + 4y > x$, así que cada nueva solución es mayor y nunca se repite.

**Paso 4, lista.** $(3, 2) \to (17, 12) \to (99, 70) \to \cdots$: infinitas. $\blacksquare$

> **Qué aprender:** si la ecuación es de tipo Pell ($x^2 - dy^2 = 1$), **no** esperes pocas soluciones.

## Inténtalo tú

Prueba que $2^x + 3 = y^2$ no tiene soluciones con $x \ge 1$ entero.

<details><summary>Pista</summary>

Si $x \ge 2$, mira módulo $4$. El caso $x = 1$ se revisa a mano.

</details>

## Para profundizar

- Justin Stevens, [Olympiad Number Theory Through Challenging Problems](https://s3.amazonaws.com/aops-cdn.artofproblemsolving.com/resources/articles/olympiad-number-theory.pdf), capítulos de ecuaciones diofánticas (en inglés).
- Evan Chen, [OTIS Excerpts](https://web.evanchen.cc/textbooks/OTIS-Excerpts.pdf), capítulos de teoría de números (en inglés).
