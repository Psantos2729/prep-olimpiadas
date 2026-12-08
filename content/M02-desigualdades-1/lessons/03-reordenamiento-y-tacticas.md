# Reordenamiento, homogeneizar y sumas de cuadrados

Esta lección junta tres tácticas que cierran la mayoría de las desigualdades: emparejar bien (reordenamiento), igualar grados (homogeneizar) y escribir la diferencia como suma de cuadrados.

## Las palabras que vamos a usar

- **Ordenadas igual:** dos listas $(a_1, \dots, a_n)$ y $(b_1, \dots, b_n)$ están ordenadas igual si el mayor de una va con el mayor de la otra, el segundo con el segundo, etc. Por ejemplo $(1, 5, 9)$ y $(2, 3, 7)$.
- **Reordenamiento** de una lista: los mismos números en otro orden. $(3, 7, 2)$ es un reordenamiento de $(2, 3, 7)$.
- **Grado** de un término: la suma de los exponentes de sus variables. $a^2 b$ tiene grado $3$; $ab$ grado $2$; un número solo, grado $0$.
- **Homogénea:** una desigualdad donde **todos** los términos tienen el mismo grado. $a^2 + b^2 \ge 2ab$ lo es (todo grado $2$); $a^2 + b^2 \ge \frac13$ no.
- **Suma de cuadrados (SOS):** escribir "lado izquierdo $-$ lado derecho" como $(\dots)^2 + (\dots)^2 + \cdots$, que es $\ge 0$.

## El enunciado del reordenamiento

Si $a_1 \le a_2 \le \cdots \le a_n$ y $b_1 \le b_2 \le \cdots \le b_n$, para cualquier reordenamiento $c_1, \dots, c_n$ de los $b$:
$$a_1 b_1 + \cdots + a_n b_n \;\ge\; a_1 c_1 + \cdots + a_n c_n \;\ge\; a_1 b_n + a_2 b_{n-1} + \cdots + a_n b_1.$$
En palabras: la suma de productos es **máxima** si grandes van con grandes y **mínima** si grandes van con chicos. No hace falta que sean positivos.

**Por qué con dos.** Si $a_1 \le a_2$ y $b_1 \le b_2$: $(a_1 b_1 + a_2 b_2) - (a_1 b_2 + a_2 b_1) = (a_2 - a_1)(b_2 - b_1) \ge 0$, producto de dos no negativos.

**Un ejemplo muy simple.** Tienes billetes de $1$, $5$ y $10$, y puedes llevarte $2$, $3$ y $7$ de ellos (un número para cada tipo). Para ganar lo máximo, empareja grande con grande: $7$ de $10$, $3$ de $5$, $2$ de $1$: $70 + 15 + 2 = 87$. Al revés (grande con chico) sacas $20 + 15 + 7 = 42$, el mínimo.

**Un ejemplo muy simple de homogeneizar.** Si $a + b = 2$, probar $a^2 + b^2 \ge 2$ es lo mismo que probar $a^2 + b^2 \ge \frac{(a + b)^2}{2}$ (porque $\frac{2^2}{2} = 2$). Ahora todo es grado $2$, y multiplicando por $2$ queda $(a - b)^2 \ge 0$.

## Para qué sirve y cuál es el objetivo

- **Reordenamiento:** comparar una suma "bien emparejada" con una "mezclada".
- **Homogeneizar:** usar la condición (como $a + b + c = 1$) para que todos los términos tengan el mismo grado. Después la condición ya no hace falta y las herramientas funcionan mejor.
- **SOS:** el cierre final cuando queda algo polinomial.

## La receta

1. ¿Hay una condición? Úsala para igualar grados: un $1$ se vuelve $a + b + c$, un $\frac13$ se vuelve $\frac{(a+b+c)^2}{3}$.
2. Pasa todo a un lado: quieres probar que algo es $\ge 0$.
3. Intenta escribir cada término como producto de dos factores de listas ordenadas igual (reordenamiento), o la diferencia como suma de cuadrados.
4. Revisa la igualdad.

## Cómo saber si lo hiciste bien

- Al homogeneizar, ¿lo que pusiste **vale lo mismo** que lo que quitaste, gracias a la condición?
- En reordenamiento, ¿las dos listas están **de verdad** ordenadas igual?
- En SOS, ¿desarrollaste los cuadrados para comprobar que dan exactamente la diferencia?

## Ejemplo 1: la desigualdad más usada

**Problema.** Prueba que $a^2 + b^2 + c^2 \ge ab + bc + ca$ para reales cualesquiera.

**Paso 1, todo a un lado.** Queremos $a^2 + b^2 + c^2 - ab - bc - ca \ge 0$.

**Paso 2, buscar cuadrados.** $(a - b)^2 = a^2 - 2ab + b^2$. Sumando las tres de este tipo:
$$(a-b)^2 + (b-c)^2 + (c-a)^2 = 2a^2 + 2b^2 + 2c^2 - 2ab - 2bc - 2ca.$$

**Paso 3, concluir.** La diferencia es la mitad de eso: $\frac12\left[(a-b)^2 + (b-c)^2 + (c-a)^2\right] \ge 0$. Igualdad si $a = b = c$. $\blacksquare$

> **Qué aprender:** memoriza esta desigualdad y su forma $(a+b+c)^2 \ge 3(ab + bc + ca)$. Cierra muchísimas soluciones.

## Ejemplo 2: cubos contra productos mezclados

**Problema.** Sean $a, b, c > 0$. Prueba que $a^3 + b^3 + c^3 \ge a^2 b + b^2 c + c^2 a$.

**Paso 1, partir en productos.** $a^3 = a^2 \cdot a$, $\;b^3 = b^2 \cdot b$, $\;c^3 = c^2 \cdot c$. Y $a^2 b = a^2 \cdot b$, etc.

**Paso 2, listas.** $(a^2, b^2, c^2)$ y $(a, b, c)$. Como son positivos, el mayor número tiene el mayor cuadrado: están **ordenadas igual**.

**Paso 3, reordenamiento.** El lado izquierdo empareja $a^2$ con $a$, $b^2$ con $b$, $c^2$ con $c$: emparejamiento ordenado, el máximo. El derecho empareja $a^2$ con $b$, $b^2$ con $c$, $c^2$ con $a$: $(b, c, a)$ es un reordenamiento de $(a, b, c)$. Por reordenamiento, izquierdo $\ge$ derecho. $\blacksquare$

> **Qué aprender:** escribe cada término como **producto de dos factores** de listas ordenadas igual. El lado "mezclado" es el menor.

## Ejemplo 3: homogeneizar con la condición

**Problema.** Sean $a, b, c$ reales con $a + b + c = 1$. Prueba que $a^2 + b^2 + c^2 \ge \frac13$.

**Paso 1, grados.** El lado izquierdo es de grado $2$; el derecho, de grado $0$. No es homogénea.

**Paso 2, disfrazar el $\frac13$.** Como $a + b + c = 1$, $\;\frac{(a+b+c)^2}{3} = \frac13$. Lo cambiamos: $a^2 + b^2 + c^2 \ge \frac{(a+b+c)^2}{3}$. Ahora todo es grado $2$.

**Paso 3, desarrollar.** Multiplicando por $3$: $3a^2 + 3b^2 + 3c^2 \ge a^2 + b^2 + c^2 + 2ab + 2bc + 2ca$, o sea $2(a^2 + b^2 + c^2) \ge 2(ab + bc + ca)$.

**Paso 4, ya lo sabemos.** Dividiendo entre $2$ queda $a^2 + b^2 + c^2 \ge ab + bc + ca$, que es exactamente lo que probamos en el ejemplo 1 (la diferencia es $\frac12\left[(a-b)^2 + (b-c)^2 + (c-a)^2\right] \ge 0$). $\blacksquare$

> **Qué aprender:** con la condición, cada número se "disfraza" del grado que necesitas.

## Ejemplo 4: Chebyshev, hijo del reordenamiento

**Problema.** Sean $a \ge b \ge c$ y $x \ge y \ge z$. Prueba que $3(ax + by + cz) \ge (a+b+c)(x+y+z)$.

**Paso 1, tres emparejamientos.** Hay tres formas "en rueda" de emparejar $(a, b, c)$ con $(x, y, z)$: $\;ax + by + cz$, $\;ay + bz + cx$, $\;az + bx + cy$.

**Paso 2, reordenamiento.** La primera es la ordenada (grande con grande), así que es $\ge$ cada una de las tres (incluida ella misma).

**Paso 3, sumar.** Sumando las tres desigualdades: $3(ax + by + cz) \ge$ (suma de las tres sumas).

**Paso 4, reconocer.** $(a + b + c)(x + y + z)$ desarrollado tiene $9$ productos, que son exactamente los $9$ términos de las tres sumas. $\blacksquare$

> **Qué aprender:** sumar varias aplicaciones del reordenamiento da la desigualdad de **Chebyshev**.

## Ejemplo 5: una ecuación que es una desigualdad

**Problema.** Halla todos los reales $x, y$ con $x^2 + y^2 + 1 = xy + x + y$.

**Paso 1, sospecha.** Se parece al ejemplo 1 con $c = 1$: $x^2 + y^2 + 1^2 \ge xy + y \cdot 1 + 1 \cdot x$. Siempre "$\ge$"; la ecuación pide "$=$".

**Paso 2, todo a un lado y por $2$.** $2x^2 + 2y^2 + 2 - 2xy - 2x - 2y = 0$.

**Paso 3, cuadrados.** Es el truco del paso 2 del ejemplo 1, con $a = x$, $b = y$, $c = 1$. Desarrolla: $(x - y)^2 + (x - 1)^2 + (y - 1)^2 = (x^2 - 2xy + y^2) + (x^2 - 2x + 1) + (y^2 - 2y + 1) = 2x^2 + 2y^2 + 2 - 2xy - 2x - 2y$, que es justo el lado izquierdo del paso 2. Así la ecuación es $(x - y)^2 + (x - 1)^2 + (y - 1)^2 = 0$.

**Paso 4, cada uno es cero.** Una suma de cuadrados vale $0$ solo si **cada** cuadrado es $0$: $x = y$, $x = 1$, $y = 1$.

**Paso 5, comprobar.** $1 + 1 + 1 = 1 + 1 + 1$. ✓ Única solución: $x = y = 1$. $\blacksquare$

> **Qué aprender:** una ecuación puede ser una desigualdad en su caso de igualdad.

## Inténtalo tú

Sean $a, b, c > 0$. Prueba que $\dfrac{a + b + c}{3} \le \sqrt{\dfrac{a^2 + b^2 + c^2}{3}}$ usando lo que se probó en los pasos 2 y 3 del ejemplo 3 (que $a^2 + b^2 + c^2 \ge \frac{(a+b+c)^2}{3}$ para cualesquiera $a, b, c$), y después que $a^4 + b^4 + c^4 \ge abc(a + b + c)$.

<details><summary>Pista</summary>

Para la segunda, aplica dos veces el ejemplo 1: primero con $a^2, b^2, c^2$ y después con $ab, bc, ca$.

</details>

## Para profundizar

- Apunte de OMA Foros: [Reordenamiento](https://omaforos.com.ar/viewtopic.php?t=932).
- Evan Chen, [A Brief Introduction to Olympiad Inequalities](https://web.evanchen.cc/handouts/Ineq/en.pdf) (en inglés).
