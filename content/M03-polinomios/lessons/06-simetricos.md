# Expresiones simétricas en tres variables

En la lección de Vieta usaste que con dos raíces todo se arma con su suma y su producto. Con tres variables pasa lo mismo, pero con tres piezas. Esta lección enseña a escribir cualquier expresión simétrica en $a, b, c$ usando esas piezas, y las identidades que más aparecen.

## Las palabras que vamos a usar

- **Simétrica:** no cambia si intercambias las variables. $a + b + c$ y $ab + bc + ca$ lo son; $a - b$ no.
- **Simétricas elementales:** $e_1 = a + b + c$, $e_2 = ab + bc + ca$, $e_3 = abc$.
- **Sumas de potencias:** $p_k = a^k + b^k + c^k$.
- **Vieta para tres raíces:** si $a, b, c$ son las raíces de $x^3 - e_1 x^2 + e_2 x - e_3$, ese es exactamente el polinomio.

## Las identidades

1. $p_1 = e_1$ y $p_2 = e_1^2 - 2e_2$.
2. $a^3 + b^3 + c^3 - 3abc = (a + b + c)(a^2 + b^2 + c^2 - ab - bc - ca)$, es decir $p_3 = e_1^3 - 3e_1 e_2 + 3e_3$.
3. $(a + b)(b + c)(c + a) = e_1 e_2 - e_3$.
4. **Newton:** como cada raíz cumple $x^3 = e_1 x^2 - e_2 x + e_3$, al sumar sobre $a, b, c$ (multiplicando antes por $x^{k-3}$) sale $p_k = e_1 p_{k-1} - e_2 p_{k-2} + e_3 p_{k-3}$ para $k \ge 3$, con $p_0 = 3$.

**Un ejemplo muy simple.** Con $a = 1, b = 2, c = 3$: $e_1 = 6$, $e_2 = 11$, $e_3 = 6$. Identidad 1: $p_2 = 36 - 22 = 14 = 1 + 4 + 9$. ✓ Identidad 3: $(3)(5)(4) = 60 = 66 - 6$. ✓

## Para qué sirve y cuál es el objetivo

Cuando un problema da $a + b + c$, $ab + bc + ca$ o $abc$ (o un polinomio cuyas raíces son $a, b, c$) y pregunta por otra expresión simétrica, no hace falta hallar $a$, $b$, $c$. El objetivo es **traducir todo a $e_1, e_2, e_3$**.

## La receta

1. Comprueba que lo que piden es simétrico.
2. Si tienes un polinomio, saca $e_1, e_2, e_3$ con Vieta.
3. Escribe lo pedido con las identidades. Para potencias altas, usa Newton paso a paso.
4. Si la expresión no es simétrica pero lo es "por pares" (como $a^2 b + b^2 c + \ldots$ completo), suma todas las versiones.

## Cómo saber si lo hiciste bien

- Prueba tu fórmula con $a = 1, b = 2, c = 3$ (o con $a = b = c = 1$).
- Las unidades deben cuadrar: $p_3$ tiene "grado $3$", así que cada término de la fórmula debe tener grado $3$ ($e_1^3$, $e_1 e_2$, $e_3$).

## Ejemplo 1: la identidad de los cubos

**Problema.** Si $a + b + c = 0$, prueba que $a^3 + b^3 + c^3 = 3abc$.

**Paso 1, la identidad 2.** $a^3 + b^3 + c^3 - 3abc = (a + b + c)(\ldots)$.

**Paso 2, usar el dato.** El primer factor es $0$, así que todo el producto es $0$.

**Paso 3, conclusión.** $a^3 + b^3 + c^3 = 3abc$. Ejemplo: $1 + 8 - 27 = -18 = 3 \cdot 1 \cdot 2 \cdot (-3)$. ✓

> **Qué aprender:** la identidad de los cubos es una de las más útiles; vale la pena saberla de memoria.

## Ejemplo 2: desde el polinomio

**Problema.** $a, b, c$ son las raíces de $x^3 - 4x^2 + x + 6$. Calcula $a^2 + b^2 + c^2$ y $(a + b)(b + c)(c + a)$.

**Paso 1, Vieta.** $e_1 = 4$, $e_2 = 1$, $e_3 = -6$ (cuidado con los signos alternados: $x^3 - e_1x^2 + e_2x - e_3$).

**Paso 2, cuadrados.** $16 - 2 = 14$.

**Paso 3, el producto.** $e_1 e_2 - e_3 = 4 + 6 = 10$.

**Paso 4, comprobar.** Las raíces son $-1, 2, 3$: $1 + 4 + 9 = 14$ ✓ y $(1)(5)(2) = 10$. ✓

> **Qué aprender:** con Vieta, las respuestas salen sin conocer las raíces.

## Ejemplo 3: Newton paso a paso

**Problema.** Con el mismo polinomio, calcula $a^4 + b^4 + c^4$.

**Paso 1, lo que tenemos.** $p_0 = 3$, $p_1 = 4$, $p_2 = 14$.

**Paso 2, $p_3$.** $e_1 p_2 - e_2 p_1 + e_3 p_0 = 56 - 4 - 18 = 34$.

**Paso 3, $p_4$.** $e_1 p_3 - e_2 p_2 + e_3 p_1 = 136 - 14 - 24 = 98$.

**Paso 4, comprobar.** $1 + 16 + 81 = 98$. ✓

> **Qué aprender:** Newton calcula cada suma de potencias con las tres anteriores.

## Ejemplo 4: un sistema simétrico

**Problema.** Halla los reales con $a + b + c = 6$, $ab + bc + ca = 11$, $abc = 6$.

**Paso 1, el polinomio.** Son las raíces de $x^3 - 6x^2 + 11x - 6$.

**Paso 2, resolver.** $x = 1$ es raíz; el cociente es $x^2 - 5x + 6 = (x - 2)(x - 3)$.

**Paso 3, respuesta.** $\{a, b, c\} = \{1, 2, 3\}$ en cualquier orden: $6$ soluciones ordenadas.

> **Qué aprender:** un sistema con $e_1, e_2, e_3$ es un polinomio cúbico disfrazado.

## Ejemplo 5: una suma "por pares"

**Problema.** Escribe $S = a^2b + a^2c + b^2a + b^2c + c^2a + c^2b$ con $e_1, e_2, e_3$.

**Paso 1, una idea.** $e_1 e_2 = (a + b + c)(ab + bc + ca)$. Desarrollando: cada $a^2b$ aparece una vez, y $abc$ aparece $3$ veces ($a \cdot bc$, $b \cdot ca$, $c \cdot ab$).

**Paso 2, despejar.** $e_1 e_2 = S + 3e_3$, así que $S = e_1 e_2 - 3e_3$.

**Paso 3, comprobar.** Con $1, 2, 3$: $S = 2 + 3 + 4 + 12 + 9 + 18 = 48$ y $66 - 18 = 48$. ✓

> **Qué aprender:** multiplica piezas y cuenta cuántas veces aparece cada término.

## Inténtalo tú

Si $a + b + c = 3$, $ab + bc + ca = -1$ y $abc = 2$, calcula $a^3 + b^3 + c^3$.

<details><summary>Pista</summary>

$p_3 = e_1^3 - 3e_1e_2 + 3e_3$.

</details>

## Para profundizar

- Yufei Zhao, [Polynomials](https://yufeizhao.com/olympiad/imo2008/zhao-polynomials.pdf) (en inglés).
