# Polinomios irreducibles y el criterio de Eisenstein

Así como hay números primos que no se pueden partir en un producto, hay polinomios que no se pueden factorizar. Esta lección define qué significa eso con coeficientes enteros y da la herramienta más usada para probarlo: el criterio de Eisenstein.

## Las palabras que vamos a usar

- **Polinomio entero:** con todos sus coeficientes enteros.
- **Mónico:** con coeficiente principal $1$.
- **Irreducible (sobre los enteros):** un polinomio entero de grado $\ge 1$ que **no** se puede escribir como producto de dos polinomios enteros de grado $\ge 1$. Por ejemplo $x^2 - 2$ es irreducible; $x^2 - 4 = (x - 2)(x + 2)$ no.
- **Contenido $1$:** los coeficientes no tienen un factor común mayor que $1$.

## El criterio

**Eisenstein.** Sea $P(x) = a_n x^n + \cdots + a_1 x + a_0$ entero. Si existe un primo $p$ tal que:

1. $p$ divide a $a_0, a_1, \dots, a_{n-1}$ (todos menos el principal),
2. $p$ **no** divide a $a_n$,
3. $p^2$ **no** divide a $a_0$,

entonces $P$ no se puede factorizar como producto de dos polinomios enteros de grado $\ge 1$.

**Por qué funciona (idea).** Si $P = (b_r x^r + \cdots + b_0)(c_s x^s + \cdots + c_0)$, entonces $a_0 = b_0 c_0$. Como $p \mid a_0$ pero $p^2 \nmid a_0$, el primo $p$ divide a exactamente uno, digamos $b_0$. Mirando $a_1 = b_0 c_1 + b_1 c_0$, sale que $p \mid b_1$; luego $p \mid b_2$, y así hasta $p \mid b_r$. Entonces $p$ divide a $a_n = b_r c_s$, contra la condición 2.

**Un ejemplo muy simple.** $x^3 + 6x + 3$ con $p = 3$: $3$ divide a $6$ y a $3$ (y al coeficiente $0$ de $x^2$), no divide al $1$ principal, y $9$ no divide a $3$. Es irreducible.

## Para qué sirve y cuál es el objetivo

Hay problemas que piden probar que un polinomio no factoriza, o que una raíz no es solución de una ecuación más chica. El objetivo es encontrar el **primo correcto**, a veces después de un cambio de variable.

## La receta

1. Mira el término independiente: el primo debe dividirlo exactamente una vez.
2. Revisa que divide a todos los coeficientes menos el principal.
3. Si ningún primo sirve, prueba con $P(x + 1)$ o $P(x - 1)$: si $P(x + 1)$ es irreducible, $P(x)$ también (una factorización de uno da una del otro).
4. Para grado $2$ o $3$, otra vía: es irreducible si y solo si no tiene raíces racionales (porque un factor tendría grado $1$).

## Cómo saber si lo hiciste bien

- Revisa las tres condiciones una por una, incluidos los coeficientes que valen $0$ (el $0$ es divisible por todo primo).
- Eisenstein solo dice "irreducible" cuando se cumple; si no se cumple, **no** dice que factoriza.

## Ejemplo 1: aplicar directo

**Problema.** ¿Es irreducible $2x^5 - 15x^3 + 10x - 5$?

**Paso 1, candidatos.** El término independiente es $-5$: probamos $p = 5$.

**Paso 2, condiciones.** $5$ divide a $-15$, a $10$, a $-5$ y a los coeficientes $0$ de $x^4$ y $x^2$. No divide a $2$. Y $25 \nmid 5$.

**Paso 3, conclusión.** Es irreducible.

> **Qué aprender:** empieza siempre por los primos del término independiente.

## Ejemplo 2: cuando no aplica

**Problema.** ¿Qué dice Eisenstein de $x^2 + 4x + 4$?

**Paso 1, candidatos.** $4 = 2^2$: el único primo es $2$, y $2^2 \mid 4$. Falla la condición 3.

**Paso 2, conclusión.** Eisenstein no dice nada. De hecho $x^2 + 4x + 4 = (x + 2)^2$ factoriza.

> **Qué aprender:** que Eisenstein no aplique no prueba nada por sí solo.

## Ejemplo 3: con un cambio de variable

**Problema.** Prueba que $x^4 + x^3 + x^2 + x + 1$ es irreducible.

**Paso 1, ningún primo directo.** Todos los coeficientes son $1$.

**Paso 2, la forma compacta.** $x^4 + x^3 + x^2 + x + 1 = \frac{x^5 - 1}{x - 1}$.

**Paso 3, cambiar $x$ por $x + 1$.** $\frac{(x+1)^5 - 1}{x} = x^4 + 5x^3 + 10x^2 + 10x + 5$.

**Paso 4, Eisenstein con $5$.** $5$ divide a $5, 10, 10, 5$; no al $1$; $25 \nmid 5$. Es irreducible, y por lo tanto el original también.

> **Qué aprender:** si no encuentras primo, traslada la variable.

## Ejemplo 4: grado 3 sin Eisenstein

**Problema.** ¿Es irreducible $x^3 - 3x - 1$?

**Paso 1, Eisenstein.** El término independiente es $-1$: no hay primo. No sirve.

**Paso 2, grado 3.** Si factoriza, un factor tiene grado $1$: habría una raíz racional, que solo podría ser $\pm 1$.

**Paso 3, probar.** $P(1) = -3$, $P(-1) = 1$. Ninguna raíz racional: es irreducible.

> **Qué aprender:** en grado $2$ y $3$, irreducible equivale a "sin raíces racionales".

## Ejemplo 5: una aplicación

**Problema.** Prueba que $\sqrt[3]{2}$ no es raíz de ningún polinomio entero no nulo de grado $1$ o $2$.

**Paso 1, su polinomio.** $\sqrt[3]{2}$ es raíz de $x^3 - 2$, irreducible por Eisenstein con $p = 2$.

**Paso 2, suponer lo contrario.** Si fuera raíz de un polinomio entero $Q$ de grado $1$ o $2$, el máximo común divisor de $x^3 - 2$ y $Q$ (que se calcula con divisiones, como Euclides, y tiene coeficientes racionales) tendría a $\sqrt[3]{2}$ como raíz y grado entre $1$ y $2$.

**Paso 3, contradicción.** Ese divisor sería un factor de $x^3 - 2$ de grado $1$ o $2$. El **lema de Gauss** dice que una factorización con coeficientes racionales de un polinomio entero se puede reacomodar (repartiendo constantes) en una con coeficientes enteros. Así $x^3 - 2$ factorizaría sobre los enteros, y eso no pasa.

> **Qué aprender:** un polinomio irreducible es el "más chico" que anula a su raíz.

## Inténtalo tú

Prueba que $x^4 + 10x + 5$ es irreducible.

<details><summary>Pista</summary>

Prueba Eisenstein con $p = 5$: revisa también los coeficientes $0$ de $x^3$ y $x^2$.

</details>

## Para profundizar

- Yufei Zhao, [Integer Polynomials](https://yufeizhao.com/olympiad/intpoly.pdf) (en inglés).
