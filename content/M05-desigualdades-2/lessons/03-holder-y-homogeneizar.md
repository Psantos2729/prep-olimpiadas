# Hölder y homogeneizar

**Desigualdad de Hölder** (forma de tres factores). Para reales positivos,
$$(a_1 + a_2 + \cdots)(b_1 + b_2 + \cdots)(c_1 + c_2 + \cdots) \ge \left(\sqrt[3]{a_1 b_1 c_1} + \sqrt[3]{a_2 b_2 c_2} + \cdots\right)^3.$$
Es como Cauchy-Schwarz, pero con tres sumas y raíz cúbica. Igualdad cuando las tres sucesiones son proporcionales.

**Homogeneizar.** Una desigualdad es **homogénea** si todos sus términos tienen el mismo grado. Si hay una condición como $a + b + c = 3$, puedes multiplicar cada término por potencias de $\frac{a + b + c}{3}$ (que vale $1$) hasta que todo tenga el mismo grado. Luego la condición ya no hace falta.

## Ejemplo 1: Hölder da medias de potencias

**Problema.** Prueba que $9(a^3 + b^3 + c^3) \ge (a + b + c)^3$ para $a, b, c > 0$.

**Solución.** Hölder con las sucesiones $(a^3, b^3, c^3)$, $(1, 1, 1)$, $(1, 1, 1)$:
$$(a^3 + b^3 + c^3)(1 + 1 + 1)(1 + 1 + 1) \ge (a + b + c)^3. \;\blacksquare$$

> **Qué aprender:** rellenar con **unos** es la forma más simple de usar Hölder, igual que en Cauchy.

## Ejemplo 2: tres factores que se cancelan

**Problema.** Prueba que $\left(\dfrac1{a^2} + \dfrac1{b^2} + \dfrac1{c^2}\right)(a + b + c)^2 \ge 27$ para $a, b, c > 0$.

**Solución.** Hölder con $(\frac1{a^2}, \frac1{b^2}, \frac1{c^2})$, $(a, b, c)$, $(a, b, c)$: cada término del lado derecho es $\sqrt[3]{\frac1{a^2} \cdot a \cdot a} = 1$, así que el producto es $\ge (1 + 1 + 1)^3 = 27$. $\blacksquare$

> **Qué aprender:** elige los factores para que **el producto de cada columna sea constante**. Es el mismo principio que en AM-GM.

## Ejemplo 3: homogeneizar con la condición

**Problema.** Sean $a, b, c > 0$ con $a + b + c = 3$. Prueba que $a^2 + b^2 + c^2 + ab + bc + ca \ge 6$.

**Solución.** El lado izquierdo tiene grado $2$, y $6 = \frac23 (a + b + c)^2$. La desigualdad homogénea es
$$3(a^2 + b^2 + c^2) + 3(ab + bc + ca) \ge 2(a + b + c)^2 = 2(a^2 + b^2 + c^2) + 4(ab + bc + ca),$$
o sea $a^2 + b^2 + c^2 \ge ab + bc + ca$, que es $\frac12\sum(a-b)^2 \ge 0$. $\blacksquare$

> **Qué aprender:** al homogeneizar, la desigualdad suele quedar **más simple** y se ve qué herramienta usar.

## Ejemplo 4: Hölder con raíces en el denominador

**Problema.** Sean $a, b, c > 0$ con $a + b + c = 3$. Prueba que $\dfrac{a}{\sqrt{b + c}} + \dfrac{b}{\sqrt{c + a}} + \dfrac{c}{\sqrt{a + b}} \ge \dfrac{3}{\sqrt 2}$.

**Solución.** Sea $S$ la suma. Hölder con $S$, $S$ y $\sum a(b + c)$:
$$S \cdot S \cdot \sum a(b + c) \ge \left(\sum \sqrt[3]{\frac{a}{\sqrt{b+c}} \cdot \frac{a}{\sqrt{b+c}} \cdot a(b+c)}\right)^3 = (a + b + c)^3 = 27.$$
Además $\sum a(b + c) = 2(ab + bc + ca) \le \frac23(a + b + c)^2 = 6$. Así $S^2 \ge \frac{27}{6}$ y $S \ge \frac{3}{\sqrt 2}$. $\blacksquare$

> **Qué aprender:** para quitar una raíz cuadrada del denominador, usa Hölder con **dos copias** de la suma y un tercer factor que cancele la raíz.

## Inténtalo tú

Prueba que $3(a^3 + b^3 + c^3) \ge (a + b + c)(a^2 + b^2 + c^2)$ para $a, b, c > 0$.

<details><summary>Pista</summary>

Desarrolla: queda $2\sum a^3 \ge \sum ab(a + b)$, que es el ejemplo 5 de la lección de Schur y SOS.

</details>

## Para profundizar

- Evan Chen, [A Brief Introduction to Olympiad Inequalities](https://web.evanchen.cc/handouts/Ineq/en.pdf), secciones de Hölder y homogeneización (en inglés).
- Evan Chen, [Lagrange Murderpliers](https://web.evanchen.cc/handouts/LM/LM.pdf): cuándo vale la pena usar cálculo (en inglés).
