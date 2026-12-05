# Convexidad, Jensen y la recta tangente

Una función $f$ es **convexa** en un intervalo si su gráfica queda por debajo de cada cuerda (forma de "U"); si tiene segunda derivada, basta $f'' \ge 0$. Es **cóncava** si $f'' \le 0$.

**Desigualdad de Jensen.** Si $f$ es convexa y $x_1, \dots, x_n$ están en el intervalo,
$$\frac{f(x_1) + \cdots + f(x_n)}{n} \ge f\!\left(\frac{x_1 + \cdots + x_n}{n}\right),$$
con la desigualdad al revés si $f$ es cóncava. Igualdad (si $f$ no es lineal) cuando todos son iguales.

## Cuándo usarla

- La expresión es una **suma de la misma función** aplicada a cada variable: $f(a) + f(b) + f(c)$.
- Hay una condición sobre la **suma** $a + b + c$.
- Antes de usarla, **comprueba la convexidad en todo el rango** de las variables.

## Ejemplo 1: la convexidad de $\frac1x$

**Problema.** Sean $a, b, c > 0$ con $a + b + c = 3$. Prueba que $\frac1a + \frac1b + \frac1c \ge 3$.

**Solución.** $f(x) = \frac1x$ tiene $f''(x) = \frac{2}{x^3} > 0$ en $(0, \infty)$. Por Jensen, $\frac13 \sum \frac1a \ge f(1) = 1$. $\blacksquare$

> **Qué aprender:** Jensen convierte "promedio de $f$" en "$f$ del promedio". Con la suma fija, el lado derecho es una constante.

## Ejemplo 2: medias de potencias

**Problema.** Prueba que $\sqrt{\dfrac{a^2 + b^2 + c^2}{3}} \ge \dfrac{a + b + c}{3}$ para reales $a, b, c$.

**Solución.** $f(x) = x^2$ es convexa: $\frac{a^2 + b^2 + c^2}{3} \ge \left(\frac{a+b+c}{3}\right)^2$. Sacando raíz (el lado derecho es un cuadrado) sale lo pedido. $\blacksquare$

> **Qué aprender:** la **media cuadrática** es mayor o igual que la aritmética. Igual, con $x^4$, $x^k$: con la suma fija, $\sum x^k$ es mínima cuando todos son iguales.

## Ejemplo 3: una función cóncava

**Problema.** Sean $a, b, c \ge 0$ con $a + b + c = 3$. Prueba que $\sqrt a + \sqrt b + \sqrt c \le 3$.

**Solución.** $f(x) = \sqrt x$ tiene $f''(x) = -\frac14 x^{-3/2} < 0$: es cóncava. Por Jensen al revés, $\frac13 \sum \sqrt a \le \sqrt{1} = 1$. $\blacksquare$

> **Qué aprender:** cóncava da cotas **superiores**; convexa, inferiores.

## Ejemplo 4: el truco de la recta tangente

**Problema.** Sean $a, b, c \ge 0$ con $a + b + c = 3$. Prueba que $\dfrac{1}{1 + a^2} + \dfrac{1}{1 + b^2} + \dfrac{1}{1 + c^2} \ge \dfrac32$.

**Idea.** $f(x) = \frac{1}{1 + x^2}$ **no** es convexa en todo $[0, 3]$, así que Jensen no se puede usar. Pero la igualdad está en $a = b = c = 1$: compara $f$ con su **recta tangente** en $x = 1$, que es $\frac12 - \frac12(x - 1) = \frac{2 - x}{2}$.

**Solución.** Para $x \ge 0$,
$$\frac{1}{1 + x^2} - \frac{2 - x}{2} = \frac{2 - (2 - x)(1 + x^2)}{2(1 + x^2)} = \frac{x(x - 1)^2}{2(1 + x^2)} \ge 0.$$
Sumando para $a, b, c$: $\sum f(a) \ge \sum \frac{2 - a}{2} = \frac{6 - 3}{2} = \frac32$. $\blacksquare$

> **Qué aprender:** si la condición es una suma y la igualdad está en el centro, prueba $f(x) \ge \alpha x + \beta$ **para cada variable**. Al sumar, la condición se come los $\alpha x$.

## Ejemplo 5: cuándo falla la recta tangente

**Problema.** ¿Sirve el truco para $f(x) = x^3$ con $a + b + c = 3$ y $a, b, c$ reales cualesquiera?

**Solución.** La tangente en $1$ es $3x - 2$, y $x^3 - 3x + 2 = (x - 1)^2(x + 2)$, que es **negativo** si $x < -2$. Así el truco solo prueba $\sum a^3 \ge 3$ cuando todas las variables son $\ge -2$; con $a = b = 4$, $c = -5$ la suma de cubos es $3$, pero con $a = b = 5$, $c = -7$ da $-93$. $\blacksquare$

> **Qué aprender:** la desigualdad tangente debe valer **en todo el rango** de las variables. Factoriza $f(x) - (\text{tangente})$: siempre sale $(x - x_0)^2$ por otro factor, y ese otro factor dice dónde vale.

## Inténtalo tú

Sean $a, b, c > 0$ con $a + b + c = 1$. Prueba que $\dfrac{1}{1 + a} + \dfrac{1}{1 + b} + \dfrac{1}{1 + c} \ge \dfrac94$.

<details><summary>Pista</summary>

$f(x) = \frac{1}{1 + x}$ es convexa en $x > -1$. Aplica Jensen con promedio $\frac13$.

</details>

## Para profundizar

- Evan Chen, [A Brief Introduction to Olympiad Inequalities](https://web.evanchen.cc/handouts/Ineq/en.pdf), secciones de Jensen y tangent line trick (en inglés).
- Apunte de OMA Foros: [Desigualdad de Jensen](https://omaforos.com.ar/viewtopic.php?t=2825).
