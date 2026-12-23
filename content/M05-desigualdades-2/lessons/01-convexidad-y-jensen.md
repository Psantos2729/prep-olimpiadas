# Convexidad, Jensen y la recta tangente

En M02 acotaste sumas con AM-GM y Cauchy. Aquí aparece una herramienta para sumas del tipo $f(a) + f(b) + f(c)$: la **forma** de la gráfica de $f$ dice hacia dónde va la desigualdad.

## Las palabras que vamos a usar

- **Gráfica** de $f$: el dibujo de los puntos $(x, f(x))$.
- **Cuerda:** el segmento recto que une dos puntos de la gráfica.
- **Convexa** en un intervalo: la gráfica tiene forma de "U" (abre hacia arriba): **toda cuerda queda por encima** de la gráfica. Ejemplos: $x^2$, $\frac1x$ para $x > 0$.
  [[M05-convexa]]
- **Cóncava:** forma de "∩" (abre hacia abajo): toda cuerda queda **por debajo**. Ejemplo: $\sqrt x$.
  [[M05-concava]]
- **Pendiente:** cuánto sube una recta por cada unidad que avanzas a la derecha. La recta $y = 3x - 2$ tiene pendiente $3$.
  [[M05-pendiente]]
- **Derivada** $f'(x)$: la pendiente de la gráfica justo en el punto $x$. Regla para potencias: la derivada de $x^n$ es $n x^{n-1}$ (la de $x^2$ es $2x$; la de $x^3$ es $3x^2$; la de una constante es $0$).
- **Segunda derivada** $f''(x)$: la derivada de la derivada. Dice si la pendiente **crece** ($f'' \ge 0$, forma de U, convexa) o **decrece** ($f'' \le 0$, cóncava).
- **Recta tangente** en $x_0$: la recta que toca la gráfica en $(x_0, f(x_0))$ con su misma pendiente: $y = f(x_0) + f'(x_0)(x - x_0)$.
  [[M05-tangente]]

**Un ejemplo muy simple de convexidad.** $f(x) = x^2$: $f(1) = 1$ y $f(3) = 9$. El punto medio de la cuerda está en $\left(2, \frac{1 + 9}{2}\right) = (2, 5)$, y la gráfica en $x = 2$ vale $4$. Como $5 \ge 4$, la cuerda está por encima. Con derivadas: $f'(x) = 2x$, $f''(x) = 2 \ge 0$. Convexa.

## La desigualdad de Jensen

Si $f$ es **convexa** en un intervalo y $x_1, \dots, x_n$ están en él,
$$\frac{f(x_1) + \cdots + f(x_n)}{n} \ge f\!\left(\frac{x_1 + \cdots + x_n}{n}\right).$$
En palabras: **el promedio de las $f$ es al menos la $f$ del promedio**. Si $f$ es **cóncava**, al revés ($\le$). Igualdad (si $f$ no es una recta) cuando todos los $x_i$ son iguales.

**Un ejemplo muy simple.** Con $f(x) = x^2$ y los números $1$ y $3$: el promedio de las $f$ es $\frac{1 + 9}{2} = 5$, y la $f$ del promedio es $f(2) = 4$. Jensen dice $5 \ge 4$. ✓ (Es exactamente la cuerda del ejemplo anterior.)

## Para qué sirve y cuál es el objetivo

Úsala cuando la expresión es una **suma de la misma función** en cada variable, $f(a) + f(b) + f(c)$, y te dan la **suma** $a + b + c$. Entonces el lado derecho de Jensen es un número fijo. El objetivo es reconocer la $f$, comprobar su forma y aplicar.

## La receta

1. Escribe la expresión como $f(a) + f(b) + f(c)$ y di quién es $f$.
2. Calcula $f''$ y mira su signo **en todo el rango** de las variables.
3. Convexa → cota inferior; cóncava → cota superior.
4. Si $f$ no es convexa en todo el rango, usa la **recta tangente** (ejemplo 4).

## Cómo saber si lo hiciste bien

- ¿Comprobaste la convexidad en **todo** el rango, no solo cerca de la igualdad?
- ¿El sentido de la desigualdad coincide con convexa/cóncava?
- ¿La igualdad (todos iguales) cumple la condición del problema?

## Ejemplo 1: la convexidad de $\frac1x$

**Problema.** Sean $a, b, c > 0$ con $a + b + c = 3$. Prueba que $\frac1a + \frac1b + \frac1c \ge 3$.

[[M05-ej-inverso]]

**Paso 1, quién es $f$.** $f(x) = \frac1x = x^{-1}$.

**Paso 2, derivadas.** $f'(x) = -x^{-2}$, $\;f''(x) = 2x^{-3} = \frac{2}{x^3}$. Para $x > 0$, $f'' > 0$: convexa.

**Paso 3, aplicar Jensen.** $\frac{f(a) + f(b) + f(c)}{3} \ge f\!\left(\frac{a + b + c}{3}\right) = f(1) = 1$.

**Paso 4, multiplicar por $3$.** $\frac1a + \frac1b + \frac1c \ge 3$. Igualdad con $a = b = c = 1$. $\blacksquare$

> **Qué aprender:** con la suma fija, el lado derecho de Jensen es constante.

## Ejemplo 2: medias de potencias

**Problema.** Prueba que $\sqrt{\dfrac{a^2 + b^2 + c^2}{3}} \ge \dfrac{a + b + c}{3}$ para reales $a, b, c$.

**Paso 1, $f$ y forma.** $f(x) = x^2$, $f'' = 2 > 0$: convexa en todos los reales.

**Paso 2, Jensen.** $\frac{a^2 + b^2 + c^2}{3} \ge \left(\frac{a + b + c}{3}\right)^2$.

**Paso 3, sacar raíz.** Ambos lados son $\ge 0$, así que se puede sacar raíz: $\sqrt{\frac{a^2 + b^2 + c^2}{3}} \ge \left|\frac{a+b+c}{3}\right| \ge \frac{a + b + c}{3}$. $\blacksquare$

> **Qué aprender:** la media cuadrática es mayor o igual que la aritmética.

## Ejemplo 3: una función cóncava

**Problema.** Sean $a, b, c \ge 0$ con $a + b + c = 3$. Prueba que $\sqrt a + \sqrt b + \sqrt c \le 3$.

[[M05-concava]]

**Paso 1, derivadas.** $f(x) = x^{1/2}$, $f'(x) = \frac12 x^{-1/2}$, $f''(x) = -\frac14 x^{-3/2} < 0$: cóncava.

**Paso 2, Jensen al revés.** $\frac{\sqrt a + \sqrt b + \sqrt c}{3} \le \sqrt{\frac{a + b + c}{3}} = 1$.

**Paso 3, multiplicar.** $\sqrt a + \sqrt b + \sqrt c \le 3$. $\blacksquare$

> **Qué aprender:** cóncava da cotas **superiores**; convexa, inferiores.

## Ejemplo 4: el truco de la recta tangente

**Problema.** Sean $a, b, c \ge 0$ con $a + b + c = 3$. Prueba que $\dfrac{1}{1 + a^2} + \dfrac{1}{1 + b^2} + \dfrac{1}{1 + c^2} \ge \dfrac32$.

**Paso 1, Jensen no sirve.** $f(x) = \frac{1}{1 + x^2}$ es cóncava cerca de $0$ y convexa más lejos: no tiene una sola forma en $[0, 3]$.

**Paso 2, la tangente.** La igualdad está en $a = b = c = 1$, con $f(1) = \frac12$. La derivada es $f'(x) = \frac{-2x}{(1 + x^2)^2}$, así que $f'(1) = -\frac12$. Tangente: $y = \frac12 - \frac12(x - 1) = \frac{2 - x}{2}$.

**Paso 3, la gráfica queda arriba de la tangente.** Restando con común denominador:
$$\frac{1}{1 + x^2} - \frac{2 - x}{2} = \frac{2 - (2 - x)(1 + x^2)}{2(1 + x^2)} = \frac{x^3 - 2x^2 + x}{2(1 + x^2)} = \frac{x(x - 1)^2}{2(1 + x^2)}.$$
Para $x \ge 0$ todo es $\ge 0$. Así $f(x) \ge \frac{2 - x}{2}$.

[[M05-ej-tangente]]

**Paso 4, sumar las tres.** $f(a) + f(b) + f(c) \ge \frac{(2 - a) + (2 - b) + (2 - c)}{2} = \frac{6 - 3}{2} = \frac32$. $\blacksquare$

> **Qué aprender:** prueba $f(x) \ge$ (tangente) **para cada variable**; al sumar, la condición se come los términos con $x$.

## Ejemplo 5: cuándo falla la recta tangente

**Problema.** ¿Sirve el truco para probar $a^3 + b^3 + c^3 \ge 3$ con $a + b + c = 3$ y $a, b, c$ reales cualesquiera?

[[M05-ej-falla]]

**Paso 1, tangente en $1$.** $f(x) = x^3$, $f(1) = 1$, $f'(1) = 3$: $y = 1 + 3(x - 1) = 3x - 2$.

**Paso 2, factorizar la resta.** $x^3 - (3x - 2) = x^3 - 3x + 2 = (x - 1)^2(x + 2)$. (Siempre sale $(x - 1)^2$ porque la tangente toca en $1$.)

**Paso 3, dónde vale.** Es $\ge 0$ solo si $x + 2 \ge 0$, o sea $x \ge -2$.

**Paso 4, contraejemplo.** Con $a = b = 5$, $c = -7$ (suma $3$): $125 + 125 - 343 = -93 < 3$. La desigualdad es **falsa** si se permiten negativos grandes. $\blacksquare$

> **Qué aprender:** la desigualdad tangente debe valer **en todo el rango**. El factor que acompaña a $(x - x_0)^2$ dice dónde vale.

## Inténtalo tú

Sean $a, b, c > 0$ con $a + b + c = 1$. Prueba que $\dfrac{1}{1 + a} + \dfrac{1}{1 + b} + \dfrac{1}{1 + c} \ge \dfrac94$.

<details><summary>Pista</summary>

$f(x) = \frac{1}{1 + x}$ tiene $f''(x) = \frac{2}{(1+x)^3} > 0$: convexa. Aplica Jensen con promedio $\frac13$.

</details>

## Para profundizar

- Evan Chen, [A Brief Introduction to Olympiad Inequalities](https://web.evanchen.cc/handouts/Ineq/en.pdf), secciones de Jensen y tangent line trick (en inglés).
- Apunte de OMA Foros: [Desigualdad de Jensen](https://omaforos.com.ar/viewtopic.php?t=2825).
