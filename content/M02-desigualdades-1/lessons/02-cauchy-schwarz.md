# Cauchy-Schwarz y su forma de fracciones

Cauchy-Schwarz compara **sumas de cuadrados** con **sumas de productos**. Su forma de fracciones es la herramienta más útil para sumas de fracciones. Primero, las palabras.

## Las palabras que vamos a usar

- **Lista** (o vector): números en orden, como $(a_1, a_2, a_3)$. Aquí siempre comparamos **dos** listas del mismo tamaño.
- **$a_1, \dots, a_n$:** los números de la lista, numerados del $1$ al $n$.
- **Proporcionales:** dos listas son proporcionales si una es la otra multiplicada por un número fijo. $(2, 4, 6)$ y $(1, 2, 3)$ lo son: $\frac21 = \frac42 = \frac63$.
- **$\sum$** ("sumatoria"): forma corta de escribir una suma. $\sum \frac{a}{b}$ en tres variables es $\frac ab + \frac bc + \frac ca$: se escribe un término y se entiende que se repite cambiando $a \to b \to c \to a$.
- **Cota inferior / mínimo:** como en la lección anterior; el mínimo necesita además un valor que lo alcance.

## El enunciado

Para reales $a_1, \dots, a_n$ y $b_1, \dots, b_n$:
$$(a_1^2 + \cdots + a_n^2)(b_1^2 + \cdots + b_n^2) \ge (a_1 b_1 + \cdots + a_n b_n)^2,$$
con igualdad si las listas son **proporcionales**.

**Forma de fracciones** (lema de Titu o de Engel). Para $x_i$ reales e $y_i > 0$:
$$\frac{x_1^2}{y_1} + \frac{x_2^2}{y_2} + \cdots + \frac{x_n^2}{y_n} \ge \frac{(x_1 + x_2 + \cdots + x_n)^2}{y_1 + y_2 + \cdots + y_n},$$
con igualdad si $\frac{x_1}{y_1} = \cdots = \frac{x_n}{y_n}$. En palabras: **suma de "numerador al cuadrado entre denominador" $\ge$ (suma de numeradores)$^2$ entre suma de denominadores.** Sale de Cauchy-Schwarz con $a_i = \frac{x_i}{\sqrt{y_i}}$ y $b_i = \sqrt{y_i}$.

**Un ejemplo muy simple.** Con listas $(1, 2)$ y $(3, 4)$: el lado izquierdo es $(1 + 4)(9 + 16) = 125$ y el derecho $(3 + 8)^2 = 121$. Efectivamente $125 \ge 121$. Con listas proporcionales $(1, 2)$ y $(2, 4)$: $5 \cdot 20 = 100$ y $(2 + 8)^2 = 100$, igualdad.

**Ejemplo muy simple de la forma de fracciones.** $\frac{1^2}{1} + \frac{2^2}{2} = 1 + 2 = 3$, y $\frac{(1 + 2)^2}{1 + 2} = 3$: igualdad, porque $\frac11 = \frac22$.

## Para qué sirve y cuál es el objetivo

- La forma básica sirve cuando te dan una **combinación lineal** fija ($3x + 4y = 25$) y preguntan por una **suma de cuadrados** (o al revés).
- La forma de fracciones sirve para acotar **por abajo** una suma de fracciones: junta todo en **una sola** fracción.

El objetivo es elegir las listas (o los numeradores) para que el lado derecho sea algo que **ya conoces**.

## La receta

1. Identifica la forma: ¿cuadrados y productos, o fracciones?
2. En fracciones, asegúrate de que cada numerador sea un **cuadrado**. Si no lo es, multiplica arriba y abajo por el numerador: $\frac{a}{y} = \frac{a^2}{ay}$.
3. Aplica y simplifica el lado derecho.
4. Si queda algo como $(a+b+c)^2 \ge 3(ab + bc + ca)$, termínalo con sumas de cuadrados.
5. Revisa la igualdad.

## Cómo saber si lo hiciste bien

- ¿Los denominadores son **positivos**? La forma de fracciones lo exige.
- ¿El lado derecho quedó en términos de algo dado (como $a + b + c = 1$)?
- ¿El caso de igualdad cumple las condiciones del problema?

## Ejemplo 1: la identidad detrás

**Problema.** Prueba Cauchy-Schwarz para $n = 2$: $(a^2 + b^2)(c^2 + d^2) \ge (ac + bd)^2$.

**Paso 1, desarrollar el lado izquierdo.** $(a^2 + b^2)(c^2 + d^2) = a^2c^2 + a^2d^2 + b^2c^2 + b^2d^2$.

**Paso 2, desarrollar el derecho.** $(ac + bd)^2 = a^2c^2 + 2abcd + b^2d^2$.

**Paso 3, restar.** Izquierdo $-$ derecho $= a^2d^2 - 2abcd + b^2c^2 = (ad - bc)^2$.

**Paso 4, concluir.** Un cuadrado es $\ge 0$, así que izquierdo $\ge$ derecho. Igualdad si $ad = bc$, es decir $\frac ac = \frac bd$: proporcionales. $\blacksquare$

> **Qué aprender:** Cauchy-Schwarz dice que "lo que sobra" es una suma de cuadrados.

## Ejemplo 2: el punto más cercano

**Problema.** Si $3x + 4y = 25$, halla el mínimo de $x^2 + y^2$.

[[M02-ej-cercano]]

**Paso 1, elegir listas.** Queremos que aparezca $3x + 4y$ como suma de productos: listas $(3, 4)$ y $(x, y)$.

**Paso 2, aplicar.** $(3^2 + 4^2)(x^2 + y^2) \ge (3x + 4y)^2$, es decir $25(x^2 + y^2) \ge 625$.

**Paso 3, despejar.** $x^2 + y^2 \ge 25$.

**Paso 4, igualdad.** Proporcionales: $\frac x3 = \frac y4 = t$, así $x = 3t$, $y = 4t$. En la condición: $9t + 16t = 25$, $t = 1$. Punto $(3, 4)$: $9 + 16 = 25$. ✓ El mínimo es $25$. $\blacksquare$

> **Qué aprender:** combinación lineal fija + suma de cuadrados = Cauchy-Schwarz con los coeficientes.

## Ejemplo 3: suma de inversos

**Problema.** Sean $a, b, c > 0$ con $a + b + c = 1$. Prueba que $\frac1a + \frac1b + \frac1c \ge 9$.

**Paso 1, numeradores como cuadrados.** $\frac1a = \frac{1^2}{a}$. Igual las otras.

**Paso 2, aplicar la forma de fracciones.**
$$\frac{1^2}{a} + \frac{1^2}{b} + \frac{1^2}{c} \ge \frac{(1 + 1 + 1)^2}{a + b + c} = \frac{9}{1} = 9.$$

**Paso 3, igualdad.** $\frac1a = \frac1b = \frac1c$, o sea $a = b = c = \frac13$. Comprobación: $3 + 3 + 3 = 9$. ✓ $\blacksquare$

> **Qué aprender:** toda fracción $\frac1y$ es $\frac{1^2}{y}$.

## Ejemplo 4: preparar los numeradores

**Problema.** Sean $a, b, c > 0$. Prueba que
$$\frac{a}{b + 2c} + \frac{b}{c + 2a} + \frac{c}{a + 2b} \ge 1.$$

**Paso 1, convertir numeradores en cuadrados.** Multiplica arriba y abajo por el numerador: $\frac{a}{b+2c} = \frac{a^2}{ab + 2ac}$, y así con las otras.

**Paso 2, aplicar la forma de fracciones.** Los numeradores suman $(a + b + c)$, y los denominadores
$$(ab + 2ac) + (bc + 2ab) + (ca + 2bc) = 3ab + 3bc + 3ca.$$
Así: $\text{suma} \ge \frac{(a+b+c)^2}{3(ab+bc+ca)}$.

**Paso 3, lo que falta.** Basta probar $(a+b+c)^2 \ge 3(ab + bc + ca)$. Desarrollando, $a^2 + b^2 + c^2 + 2(ab+bc+ca) \ge 3(ab+bc+ca)$, es decir $a^2 + b^2 + c^2 \ge ab + bc + ca$.

**Paso 4, sumas de cuadrados.** $a^2 + b^2 + c^2 - ab - bc - ca = \frac12\left[(a-b)^2 + (b-c)^2 + (c-a)^2\right] \ge 0$. (Desarrolla el corchete para comprobarlo.) $\blacksquare$

> **Qué aprender:** "multiplicar por el numerador" convierte $\frac{x}{y}$ en $\frac{x^2}{xy}$. Luego casi siempre queda comparar $(a+b+c)^2$ con $ab + bc + ca$.

## Ejemplo 5: la media cuadrática

**Problema.** Prueba que $(x + y + z)^2 \le 3(x^2 + y^2 + z^2)$ para reales cualesquiera, y deduce que si $x + y + z = 3$ entonces $x^2 + y^2 + z^2 \ge 3$.

**Paso 1, listas.** $(1, 1, 1)$ y $(x, y, z)$: la suma de productos es $x + y + z$.

**Paso 2, aplicar.** $(1^2 + 1^2 + 1^2)(x^2 + y^2 + z^2) \ge (x + y + z)^2$, que es lo pedido.

**Paso 3, deducir.** Con $x + y + z = 3$: $3(x^2 + y^2 + z^2) \ge 9$, así que $x^2 + y^2 + z^2 \ge 3$. Igualdad con $x = y = z = 1$. $\blacksquare$

> **Qué aprender:** Cauchy-Schwarz con una lista de unos es de las formas más frecuentes.

## Inténtalo tú

Sean $a, b, c > 0$ con $a + b + c = 3$. Prueba que $\dfrac{a^2}{b+1} + \dfrac{b^2}{c+1} + \dfrac{c^2}{a+1} \ge \dfrac32$.

<details><summary>Pista</summary>

La forma de fracciones da $\dfrac{(a+b+c)^2}{(a+b+c)+3}$.

</details>

## Para profundizar

- Apuntes de OMA Foros: [Cauchy-Schwarz](https://omaforos.com.ar/viewtopic.php?t=813) y [Cauchy en forma de fracciones](https://omaforos.com.ar/viewtopic.php?t=1016).
- Evan Chen, [A Brief Introduction to Olympiad Inequalities](https://web.evanchen.cc/handouts/Ineq/en.pdf), sección de Cauchy-Schwarz (en inglés).
