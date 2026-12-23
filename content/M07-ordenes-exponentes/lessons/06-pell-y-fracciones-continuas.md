# La ecuación de Pell y las fracciones continuas

En la lección de diofánticas viste que $x^2 - 2y^2 = 1$ tiene infinitas soluciones. Esta lección cuenta la historia completa: cómo encontrar la solución más chica de $x^2 - dy^2 = 1$ con fracciones continuas, cómo fabricar todas las demás con potencias, y cómo reconocer una ecuación de Pell escondida.

## Las palabras que vamos a usar

- **Ecuación de Pell:** $x^2 - dy^2 = 1$, con $d$ entero positivo que no es cuadrado. Buscamos enteros positivos $x, y$.
- **Solución fundamental:** la de menor $x$, escrita $(x_1, y_1)$.
- **Fracción continua:** escribir un número como $a_0 + \cfrac{1}{a_1 + \cfrac{1}{a_2 + \cdots}}$, abreviado $[a_0; a_1, a_2, \dots]$, con $a_i$ enteros positivos (desde $a_1$).
- **Convergente:** la fracción que sale de cortar la fracción continua en $a_k$.
- **Parte entera** $\lfloor t \rfloor$: el mayor entero $\le t$.

## Los dos hechos

1. **Fracción continua de $\sqrt d$.** Se calcula repitiendo: $a = \lfloor t \rfloor$, y luego $t \to \frac{1}{t - a}$. Para $\sqrt d$ los $a_i$ se repiten con un periodo. La solución fundamental de Pell aparece en el convergente justo antes de que termine el primer periodo (o del segundo, si el periodo es impar).
2. **Todas las soluciones.** Si $(x_1, y_1)$ es la fundamental, todas las soluciones positivas son $(x_k, y_k)$ con
$$x_k + y_k\sqrt d = \left(x_1 + y_1\sqrt d\right)^k, \quad k = 1, 2, 3, \dots$$
En recurrencia: $x_{k+1} = x_1 x_k + d\,y_1 y_k$ e $y_{k+1} = y_1 x_k + x_1 y_k$.

**Por qué funciona el hecho 2.** Si $x^2 - dy^2 = 1$, entonces $(x + y\sqrt d)(x - y\sqrt d) = 1$. Elevando a la $k$: $(x + y\sqrt d)^k (x - y\sqrt d)^k = 1$, y $(x - y\sqrt d)^k = x_k - y_k\sqrt d$ (los términos con $\sqrt d$ cambian de signo). Así $x_k^2 - dy_k^2 = 1$.

**Un ejemplo muy simple.** $d = 3$: $(2, 1)$ cumple $4 - 3 = 1$. Al cuadrado: $(2 + \sqrt3)^2 = 7 + 4\sqrt3$, y $49 - 48 = 1$. ✓

## Para qué sirve y cuál es el objetivo

Muchos problemas "¿qué números triangulares son cuadrados?", "¿para qué $n$ es $2n^2 + 1$ un cuadrado?" se convierten en Pell después de completar cuadrados. El objetivo es **reconocer la forma** $X^2 - dY^2 = 1$, encontrar la fundamental y generar el resto.

## La receta

1. Lleva la ecuación a $X^2 - dY^2 = 1$ (o $= -1$) completando cuadrados y renombrando.
2. Busca la solución fundamental: probando $y = 1, 2, 3, \dots$ si es chica, o con fracciones continuas.
3. Genera las demás con potencias o con la recurrencia.
4. Vuelve a las variables originales y revisa qué soluciones sirven (enteras, positivas, con la paridad correcta).

## Cómo saber si lo hiciste bien

- Sustituye cada solución en la ecuación.
- Cada solución nueva debe ser mayor que la anterior.
- Al volver a las variables originales, comprueba con el problema inicial, no con la ecuación de Pell.

## Ejemplo 1: la fracción continua de $\sqrt 7$

**Problema.** Calcula la fracción continua de $\sqrt 7$ y la solución fundamental de $x^2 - 7y^2 = 1$.

**Paso 1, primer término.** $\sqrt7 \approx 2{,}646$: $a_0 = 2$. Queda $\frac{1}{\sqrt7 - 2} = \frac{\sqrt7 + 2}{3} \approx 1{,}55$.

**Paso 2, seguir.** $a_1 = 1$: $\frac{1}{\frac{\sqrt7 + 2}{3} - 1} = \frac{3}{\sqrt7 - 1} = \frac{\sqrt7 + 1}{2} \approx 1{,}82$. $a_2 = 1$: $\frac{1}{\frac{\sqrt7 + 1}{2} - 1} = \frac{2}{\sqrt7 - 1} = \frac{\sqrt7 + 1}{3} \approx 1{,}22$. $a_3 = 1$: queda $\frac{3}{\sqrt7 - 2} = \sqrt7 + 2 \approx 4{,}65$. $a_4 = 4$, y vuelve a empezar.

**Paso 3, la fracción.** $\sqrt7 = [2; \overline{1, 1, 1, 4}]$, periodo $4$.

**Paso 4, convergente.** Cortando antes del $4$: $[2; 1, 1, 1] = 2 + \cfrac{1}{1 + \cfrac{1}{1 + \cfrac11}} = 2 + \frac{1}{1 + \frac12} = 2 + \frac23 = \frac83$.

**Paso 5, comprobar.** $64 - 7 \cdot 9 = 1$. ✓ Solución fundamental $(8, 3)$.

> **Qué aprender:** el último convergente antes del fin del periodo da la solución fundamental.

## Ejemplo 2: generar soluciones

**Problema.** Halla las tres primeras soluciones de $x^2 - 7y^2 = 1$.

**Paso 1, la fundamental.** $(8, 3)$.

**Paso 2, recurrencia.** $x_{k+1} = 8x_k + 21y_k$, $y_{k+1} = 3x_k + 8y_k$.

**Paso 3, calcular.** De $(8, 3)$: $(64 + 63, 24 + 24) = (127, 48)$. De ahí: $(1016 + 1008, 381 + 384) = (2024, 765)$.

**Paso 4, comprobar.** $127^2 - 7 \cdot 48^2 = 16129 - 16128 = 1$. ✓

> **Qué aprender:** la recurrencia es multiplicar por $x_1 + y_1\sqrt d$ sin escribir raíces.

## Ejemplo 3: triangulares que son cuadrados

**Problema.** Halla los números triangulares $\frac{n(n+1)}{2}$ que son cuadrados perfectos.

[[M07-ej-triangular]]

**Paso 1, la ecuación.** $\frac{n(n+1)}{2} = m^2$, es decir $n^2 + n = 2m^2$.

**Paso 2, completar cuadrado.** Multiplica por $4$ y suma $1$: $(2n + 1)^2 = 8m^2 + 1$. Con $X = 2n + 1$, $Y = 2m$: $X^2 - 2Y^2 = 1$.

**Paso 3, soluciones de Pell.** $(3, 2), (17, 12), (99, 70), (577, 408), \dots$ En todas $X$ es impar e $Y$ par (se ve en la recurrencia), así que todas sirven.

**Paso 4, volver.** $(3, 2)$: $n = 1$, $m = 1$. $(17, 12)$: $n = 8$, $m = 6$ ($36$). $(99, 70)$: $n = 49$, $m = 35$ ($1225$). Hay infinitos.

> **Qué aprender:** completar cuadrados convierte una ecuación cuadrática en dos variables en una Pell.

## Ejemplo 4: la Pell negativa

**Problema.** ¿Tiene soluciones $x^2 - 3y^2 = -1$?

**Paso 1, módulo 3.** $x^2 \equiv -1 \equiv 2 \pmod 3$.

**Paso 2, cuadrados módulo 3.** Solo $0$ y $1$. No hay soluciones.

**Paso 3, contraste.** $x^2 - 2y^2 = -1$ sí tiene: $(1, 1)$, $(7, 5)$. La versión negativa existe solo para algunos $d$; un módulo chico suele descartarla.

> **Qué aprender:** antes de buscar soluciones de $x^2 - dy^2 = -1$, revisa módulos chicos.

## Ejemplo 5: cuando la fundamental es grande

**Problema.** ¿Por qué no conviene probar $y = 1, 2, 3, \dots$ para $x^2 - 13y^2 = 1$?

**Paso 1, la fracción continua.** $\sqrt{13} = [3; \overline{1, 1, 1, 1, 6}]$, periodo $5$ (impar).

**Paso 2, qué dice el hecho 1.** Con periodo impar, el convergente antes del primer $6$ resuelve la negativa: $[3; 1, 1, 1, 1] = \frac{18}{5}$, y $18^2 - 13 \cdot 25 = -1$.

**Paso 3, elevar al cuadrado.** $(18 + 5\sqrt{13})^2 = 324 + 325 + 180\sqrt{13} = 649 + 180\sqrt{13}$. Solución fundamental $(649, 180)$.

**Paso 4, la lección.** Probando a mano habría que llegar a $y = 180$. La fracción continua lo da en pocos pasos.

> **Qué aprender:** si tienes una solución de la negativa, su cuadrado da la de la positiva.

## Inténtalo tú

Halla la solución fundamental de $x^2 - 5y^2 = 1$ y la siguiente.

<details><summary>Pista</summary>

Prueba $y = 1, 2, 3, 4$: con $y = 4$, $5 \cdot 16 + 1 = 81 = 9^2$.

</details>

## Para profundizar

- Recopilación de ecuaciones diofánticas en [AoPS](https://aops.com/community/c6h2344755) (en inglés).
