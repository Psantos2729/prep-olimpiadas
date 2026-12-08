# Hölder y homogeneizar

Hölder es "Cauchy-Schwarz con tres sumas en vez de dos". Sirve sobre todo para **quitar raíces** de los denominadores. Junto con homogeneizar (que ya viste en M02), cierra desigualdades que las herramientas anteriores no alcanzan.

## Las palabras que vamos a usar

- **Sucesión** (o lista): números en orden, $(a_1, a_2, a_3)$.
- **Columna:** en Hölder escribimos tres listas una debajo de otra; la "columna $i$" son los tres números $a_i, b_i, c_i$.
- **$\sqrt[3]{x}$:** raíz cúbica, el número que al cubo da $x$.
- **Proporcionales:** como en Cauchy, una lista es la otra multiplicada por un número fijo.
- **Homogénea:** todos los términos tienen el mismo grado (suma de exponentes). Ver M02, lección 3.

## La desigualdad de Hölder (tres factores)

Para reales positivos:
$$(a_1 + a_2 + \cdots)(b_1 + b_2 + \cdots)(c_1 + c_2 + \cdots) \ge \left(\sqrt[3]{a_1 b_1 c_1} + \sqrt[3]{a_2 b_2 c_2} + \cdots\right)^3.$$
En palabras: **el producto de tres sumas es al menos el cubo de la suma de las raíces cúbicas de cada columna**. Igualdad cuando las tres listas son proporcionales.

**Un ejemplo muy simple.** Listas $(1, 8)$, $(1, 1)$, $(1, 1)$. Izquierda: $(1 + 8)(1 + 1)(1 + 1) = 36$. Columnas: $\sqrt[3]{1 \cdot 1 \cdot 1} = 1$ y $\sqrt[3]{8 \cdot 1 \cdot 1} = 2$. Derecha: $(1 + 2)^3 = 27$. Y $36 \ge 27$. ✓

## Para qué sirve y cuál es el objetivo

El truco es **elegir las tres listas** para que el producto de cada columna sea algo sencillo (una constante, o algo que se cancele con una raíz). El objetivo es que el lado derecho quede en términos de lo que conoces.

**Homogeneizar** sirve cuando hay una condición como $a + b + c = 3$: cambia números por potencias de $\frac{a + b + c}{3}$ (que vale $1$) hasta que todo tenga el mismo grado.

## La receta

1. Identifica qué quieres acotar (por ejemplo, una suma $S$ con raíces abajo).
2. Elige las listas: muchas veces $S$, $S$ y una tercera que cancele las raíces.
3. Comprueba que el producto de cada columna se simplifica.
4. Aplica, y si hace falta, acota la tercera suma con lo de M02.

## Cómo saber si lo hiciste bien

- ¿Todos los números son **positivos**?
- ¿El producto de cada columna se simplificó como esperabas? Escríbelo para una columna.
- ¿La igualdad del problema es compatible con listas proporcionales?

## Ejemplo 1: Hölder da medias de potencias

**Problema.** Prueba que $9(a^3 + b^3 + c^3) \ge (a + b + c)^3$ para $a, b, c > 0$.

**Paso 1, listas.** $(a^3, b^3, c^3)$, $(1, 1, 1)$, $(1, 1, 1)$.

**Paso 2, columnas.** La primera: $\sqrt[3]{a^3 \cdot 1 \cdot 1} = a$. Igual dan $b$ y $c$.

**Paso 3, aplicar.** $(a^3 + b^3 + c^3)(1 + 1 + 1)(1 + 1 + 1) \ge (a + b + c)^3$, es decir $9(a^3 + b^3 + c^3) \ge (a + b + c)^3$. $\blacksquare$

> **Qué aprender:** rellenar con **unos** es la forma más simple de usar Hölder.

## Ejemplo 2: tres factores que se cancelan

**Problema.** Prueba que $\left(\dfrac1{a^2} + \dfrac1{b^2} + \dfrac1{c^2}\right)(a + b + c)^2 \ge 27$ para $a, b, c > 0$.

**Paso 1, ver tres sumas.** $(a + b + c)^2 = (a + b + c)(a + b + c)$. Listas: $\left(\frac1{a^2}, \frac1{b^2}, \frac1{c^2}\right)$, $(a, b, c)$, $(a, b, c)$.

**Paso 2, columnas.** $\sqrt[3]{\frac1{a^2} \cdot a \cdot a} = \sqrt[3]{1} = 1$. Igual las otras.

**Paso 3, aplicar.** Lado izquierdo $\ge (1 + 1 + 1)^3 = 27$. $\blacksquare$

> **Qué aprender:** elige los factores para que **el producto de cada columna sea constante**.

## Ejemplo 3: homogeneizar con la condición

**Problema.** Sean $a, b, c > 0$ con $a + b + c = 3$. Prueba que $a^2 + b^2 + c^2 + ab + bc + ca \ge 6$.

**Paso 1, grados.** Izquierda: grado $2$. Derecha: $6$, grado $0$.

**Paso 2, disfrazar el $6$.** Como $(a + b + c)^2 = 9$, $\;6 = \frac69 \cdot 9 = \frac23(a + b + c)^2$.

**Paso 3, multiplicar por $3$ y desarrollar.** $3(a^2 + b^2 + c^2) + 3(ab + bc + ca) \ge 2(a^2 + b^2 + c^2) + 4(ab + bc + ca)$.

**Paso 4, simplificar.** $a^2 + b^2 + c^2 \ge ab + bc + ca$, que es $\frac12\sum(a - b)^2 \ge 0$. $\blacksquare$

> **Qué aprender:** al homogeneizar, la desigualdad suele quedar **más simple**.

## Ejemplo 4: Hölder con raíces en el denominador

**Problema.** Sean $a, b, c > 0$ con $a + b + c = 3$. Prueba que $\dfrac{a}{\sqrt{b + c}} + \dfrac{b}{\sqrt{c + a}} + \dfrac{c}{\sqrt{a + b}} \ge \dfrac{3}{\sqrt 2}$.

**Paso 1, nombrar.** Sea $S$ la suma de la izquierda.

**Paso 2, elegir listas.** Queremos cancelar $\sqrt{b + c}$. Dos copias de $\frac{a}{\sqrt{b + c}}$ dan $\frac{a^2}{b + c}$; si la tercera lista tiene $a(b + c)$, el producto es $a^3$. Listas: los términos de $S$, otra vez los de $S$, y $\big(a(b + c), b(c + a), c(a + b)\big)$.

**Paso 3, columnas.** $\sqrt[3]{\frac{a}{\sqrt{b+c}} \cdot \frac{a}{\sqrt{b+c}} \cdot a(b + c)} = \sqrt[3]{a^3} = a$.

**Paso 4, aplicar.** $S \cdot S \cdot \sum a(b + c) \ge (a + b + c)^3 = 27$.

**Paso 5, acotar la tercera suma.** $\sum a(b + c) = 2(ab + bc + ca)$, y $ab + bc + ca \le \frac{(a + b + c)^2}{3} = 3$. Esa cota es la forma $(a+b+c)^2 \ge 3(ab + bc + ca)$ del ejemplo 1 de M02, lección «Reordenamiento y tácticas». Así $\sum a(b + c) \le 6$.

**Paso 6, despejar.** $S^2 \cdot 6 \ge S^2 \sum a(b + c) \ge 27$, así que $S^2 \ge \frac92$ y $S \ge \frac{3}{\sqrt 2}$. $\blacksquare$

> **Qué aprender:** para quitar una raíz cuadrada del denominador, usa Hölder con **dos copias** de la suma y un tercer factor que cancele la raíz.

## Inténtalo tú

Prueba que $3(a^3 + b^3 + c^3) \ge (a + b + c)(a^2 + b^2 + c^2)$ para $a, b, c > 0$.

<details><summary>Pista</summary>

Desarrolla: queda $2\sum a^3 \ge \sum ab(a + b)$, que es el ejemplo 5 de la lección de Schur y SOS.

</details>

## Para profundizar

- Evan Chen, [A Brief Introduction to Olympiad Inequalities](https://web.evanchen.cc/handouts/Ineq/en.pdf), secciones de Hölder y homogeneización (en inglés).
- Evan Chen, [Lagrange Murderpliers](https://web.evanchen.cc/handouts/LM/LM.pdf): cuándo vale la pena usar cálculo (en inglés).
