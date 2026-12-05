# Cauchy-Schwarz y su forma de fracciones

Para reales $a_1, \dots, a_n$ y $b_1, \dots, b_n$,
$$(a_1^2 + \cdots + a_n^2)(b_1^2 + \cdots + b_n^2) \ge (a_1 b_1 + \cdots + a_n b_n)^2,$$
con igualdad si las listas son **proporcionales** ($\frac{a_1}{b_1} = \cdots = \frac{a_n}{b_n}$).

## La forma de fracciones (lema de Titu o de Engel)

Para $x_i$ reales e $y_i > 0$,
$$\frac{x_1^2}{y_1} + \frac{x_2^2}{y_2} + \cdots + \frac{x_n^2}{y_n} \ge \frac{(x_1 + x_2 + \cdots + x_n)^2}{y_1 + y_2 + \cdots + y_n},$$
con igualdad si $\frac{x_1}{y_1} = \cdots = \frac{x_n}{y_n}$. Es Cauchy-Schwarz con $a_i = \frac{x_i}{\sqrt{y_i}}$ y $b_i = \sqrt{y_i}$. Es la herramienta más útil para sumas de fracciones.

## Ejemplo 1: la identidad detrás

**Problema.** Prueba Cauchy-Schwarz para $n = 2$: $(a^2 + b^2)(c^2 + d^2) \ge (ac + bd)^2$.

**Solución.** Por la identidad que viste en M00,
$$(a^2+b^2)(c^2+d^2) = (ac + bd)^2 + (ad - bc)^2 \ge (ac + bd)^2,$$
con igualdad si $ad = bc$, es decir, si $(a, b)$ y $(c, d)$ son proporcionales. $\blacksquare$

> **Qué aprender:** Cauchy-Schwarz dice que "lo que sobra" es una suma de cuadrados. Para $n$ variables sale igual (identidad de Lagrange).

## Ejemplo 2: el punto más cercano

**Problema.** Si $3x + 4y = 25$, halla el mínimo de $x^2 + y^2$.

**Solución.** Por Cauchy-Schwarz, $(3^2 + 4^2)(x^2 + y^2) \ge (3x + 4y)^2 = 625$, así que $x^2 + y^2 \ge 25$. Hay igualdad si $\frac x3 = \frac y4$; junto con $3x + 4y = 25$ da $x = 3$, $y = 4$, y ahí $x^2 + y^2 = 25$. El mínimo es $25$. $\blacksquare$

> **Qué aprender:** si te dan una combinación **lineal** fija y preguntan por la suma de **cuadrados**, Cauchy-Schwarz con los coeficientes es el camino directo. (Geométricamente, es la distancia del origen a una recta.)

## Ejemplo 3: suma de inversos

**Problema.** Sean $a, b, c > 0$ con $a + b + c = 1$. Prueba que $\frac1a + \frac1b + \frac1c \ge 9$.

**Solución.** Por la forma de fracciones con numeradores $1^2$:
$$\frac{1^2}{a} + \frac{1^2}{b} + \frac{1^2}{c} \ge \frac{(1+1+1)^2}{a+b+c} = 9.$$
Igualdad con $a = b = c = \frac13$. $\blacksquare$

> **Qué aprender:** cualquier fracción $\frac1y$ es $\frac{1^2}{y}$. Si los numeradores fueran distintos ($\frac{4}{b} = \frac{2^2}{b}$), el truco funciona igual.

## Ejemplo 4: preparar los numeradores

**Problema.** Sean $a, b, c > 0$. Prueba que
$$\frac{a}{b + 2c} + \frac{b}{c + 2a} + \frac{c}{a + 2b} \ge 1.$$

**Idea.** Los numeradores no son cuadrados. Multiplica arriba y abajo por el numerador: $\frac{a}{b+2c} = \frac{a^2}{ab + 2ac}$.

**Solución.** Por la forma de fracciones,
$$\sum \frac{a^2}{ab + 2ac} \ge \frac{(a+b+c)^2}{(ab + 2ac) + (bc + 2ab) + (ca + 2bc)} = \frac{(a+b+c)^2}{3(ab+bc+ca)}.$$
Falta ver que $(a+b+c)^2 \ge 3(ab+bc+ca)$, que equivale a $a^2 + b^2 + c^2 \ge ab + bc + ca$, es decir, $\frac12\left[(a-b)^2 + (b-c)^2 + (c-a)^2\right] \ge 0$. $\blacksquare$

> **Qué aprender:** el truco "multiplicar por el numerador" convierte cualquier $\frac{x}{y}$ en $\frac{x^2}{xy}$. Después casi siempre queda comparar $(a+b+c)^2$ con $ab + bc + ca$.

## Ejemplo 5: la media cuadrática

**Problema.** Prueba que $(x + y + z)^2 \le 3(x^2 + y^2 + z^2)$ para reales cualesquiera, y deduce que si $x + y + z = 3$ entonces $x^2 + y^2 + z^2 \ge 3$.

**Solución.** Cauchy-Schwarz con $(1, 1, 1)$ y $(x, y, z)$: $(1 + 1 + 1)(x^2 + y^2 + z^2) \ge (x + y + z)^2$. Con $x + y + z = 3$ queda $3(x^2+y^2+z^2) \ge 9$. $\blacksquare$

> **Qué aprender:** **media cuadrática $\ge$ media aritmética**. Usar Cauchy-Schwarz con un vector de unos es una de las formas más frecuentes.

## Inténtalo tú

Sean $a, b, c > 0$ con $a + b + c = 3$. Prueba que $\dfrac{a^2}{b+1} + \dfrac{b^2}{c+1} + \dfrac{c^2}{a+1} \ge \dfrac32$.

<details><summary>Pista</summary>

La forma de fracciones da $\dfrac{(a+b+c)^2}{(a+b+c)+3}$.

</details>

## Para profundizar

- Apuntes de OMA Foros: [Cauchy-Schwarz](https://omaforos.com.ar/viewtopic.php?t=813) y [Cauchy en forma de fracciones](https://omaforos.com.ar/viewtopic.php?t=1016).
- Evan Chen, [A Brief Introduction to Olympiad Inequalities](https://web.evanchen.cc/handouts/Ineq/en.pdf), sección de Cauchy-Schwarz (en inglés).
