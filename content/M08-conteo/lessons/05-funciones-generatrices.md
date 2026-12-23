# Funciones generatrices

Una sucesión de números $a_0, a_1, a_2, \dots$ se puede guardar como los coeficientes de un polinomio (o de una serie infinita). Entonces contar se vuelve multiplicar polinomios. Es una técnica poderosa para problemas de monedas, dados y particiones.

## Las palabras que vamos a usar

- **Función generatriz** de $a_0, a_1, \dots$: la expresión $A(x) = a_0 + a_1 x + a_2 x^2 + \cdots$. No se evalúa en un número: $x$ solo marca la posición.
- **Coeficiente de $x^n$**, $[x^n]A(x)$: el número que acompaña a $x^n$.
- **Serie geométrica:** $1 + x + x^2 + \cdots = \frac{1}{1 - x}$, en el sentido de que $(1 - x)(1 + x + x^2 + \cdots) = 1$.
- **Partición** de $n$: escribir $n$ como suma de enteros positivos sin importar el orden. $4 = 3 + 1 = 2 + 2 = 2 + 1 + 1 = 1 + 1 + 1 + 1$.

## La idea central

Si un objeto se arma eligiendo una pieza de un tipo (con generatriz $A(x)$) y otra pieza de otro tipo (con $B(x)$), y el "tamaño" total es la suma de los tamaños, entonces las formas de tamaño $n$ son $[x^n]\,A(x)B(x)$. **Multiplicar es combinar; los exponentes se suman.**

**Un ejemplo muy simple.** Dos dados: cada uno es $x + x^2 + \cdots + x^6$. El coeficiente de $x^7$ en $(x + \cdots + x^6)^2$ cuenta las formas de sacar suma $7$: los pares $(1, 6), (2, 5), \dots, (6, 1)$, seis.

## Para qué sirve y cuál es el objetivo

Problemas de "¿de cuántas formas se paga $n$ con monedas de…?", "¿cuántas soluciones tiene $a + b + c = n$ con restricciones?" o "¿por qué hay tantas particiones en partes impares como en partes distintas?". El objetivo es **traducir cada restricción a un factor** y leer el coeficiente.

## La receta

1. Por cada "ingrediente" escribe un factor con las cantidades permitidas como exponentes.
2. Multiplica los factores.
3. Busca el coeficiente de $x^n$: desarrollando si es chico, o usando $\frac{1}{1-x}$ y fórmulas conocidas.
4. Para igualdades entre conteos, prueba que las dos generatrices son iguales.

## Cómo saber si lo hiciste bien

- Comprueba con un $n$ chico listando a mano.
- Cada factor debe empezar en $x^0$ si el ingrediente puede faltar.
- El coeficiente de $x^n$ en $\frac{1}{(1-x)^k}$ es $\binom{n+k-1}{k-1}$ (estrellas y barras): úsalo para comprobar.

## Ejemplo 1: monedas

**Problema.** ¿De cuántas formas se pagan $10$ pesos con monedas de $1$, $2$ y $5$?

**Paso 1, factores.** Monedas de $1$: $1 + x + x^2 + \cdots$. De $2$: $1 + x^2 + x^4 + \cdots$. De $5$: $1 + x^5 + x^{10} + \cdots$.

**Paso 2, organizar por las de 5.** Cero monedas de $5$: pagar $10$ con $1$ y $2$; las de $2$ pueden ser $0$ a $5$: $6$ formas. Una de $5$: pagar $5$ con $1$ y $2$: $0$ a $2$ monedas de $2$, $3$ formas. Dos de $5$: $1$ forma.

**Paso 3, sumar.** $6 + 3 + 1 = 10$.

> **Qué aprender:** el producto de generatrices organiza el conteo; para leer el coeficiente, ve factor por factor.

## Ejemplo 2: soluciones con límites

**Problema.** ¿Cuántas soluciones tiene $a + b + c = 10$ con $0 \le a, b, c \le 4$?

**Paso 1, generatriz.** $(1 + x + \cdots + x^4)^3 = \left(\frac{1 - x^5}{1 - x}\right)^3$.

**Paso 2, desarrollar el numerador.** $(1 - x^5)^3 = 1 - 3x^5 + 3x^{10} - x^{15}$.

**Paso 3, coeficiente.** $[x^n]\frac{1}{(1-x)^3} = \binom{n+2}{2}$. Así el coeficiente de $x^{10}$ es $\binom{12}{2} - 3\binom{7}{2} + 3\binom22 = 66 - 63 + 3 = 6$.

**Paso 4, comprobar.** Con todos $\le 4$ y suma $10$: $(4, 4, 2)$ en $3$ órdenes y $(4, 3, 3)$ en $3$ órdenes: $6$. ✓

> **Qué aprender:** un límite superior se maneja con $\frac{1 - x^{m+1}}{1 - x}$.

## Ejemplo 3: impares contra distintas

**Problema.** Prueba que el número de particiones de $n$ en partes impares es igual al número de particiones en partes distintas.

[[M08-ej-particiones]]

**Paso 1, partes distintas.** Cada entero $k$ se usa $0$ o $1$ vez: $\prod_{k \ge 1}(1 + x^k)$.

**Paso 2, partes impares.** Cada impar se usa cualquier número de veces: $\prod_{k \text{ impar}} \frac{1}{1 - x^k}$.

**Paso 3, igualar.** $1 + x^k = \frac{1 - x^{2k}}{1 - x^k}$. El producto de todos estos es $\frac{(1 - x^2)(1 - x^4)(1 - x^6)\cdots}{(1 - x)(1 - x^2)(1 - x^3)\cdots}$. Los pares de arriba cancelan los pares de abajo y queda $\frac{1}{(1 - x)(1 - x^3)(1 - x^5)\cdots}$.

**Paso 4, comprobar con $n = 5$.** Impares: $5$, $3 + 1 + 1$, $1 + 1 + 1 + 1 + 1$: $3$. Distintas: $5$, $4 + 1$, $3 + 2$: $3$. ✓

> **Qué aprender:** dos conteos son iguales si sus generatrices lo son, aunque no se vea una biyección.

## Ejemplo 4: Fibonacci

**Problema.** Halla la generatriz de $F_0 = 0$, $F_1 = 1$, $F_{n} = F_{n-1} + F_{n-2}$.

**Paso 1, escribir.** $F(x) = \sum F_n x^n$.

**Paso 2, usar la recurrencia.** $F(x) - xF(x) - x^2F(x)$: para $n \ge 2$ los coeficientes son $F_n - F_{n-1} - F_{n-2} = 0$. Quedan solo los términos de $n = 0$ y $n = 1$: $F_0 + (F_1 - F_0)x = x$.

**Paso 3, despejar.** $F(x) = \frac{x}{1 - x - x^2}$.

> **Qué aprender:** una recurrencia lineal se vuelve una fracción de polinomios.

## Ejemplo 5: el filtro de raíces

**Problema.** ¿Cuántos subconjuntos de $\{1, \dots, 6\}$ tienen suma par?

**Paso 1, generatriz.** $\prod_{k=1}^{6}(1 + x^k)$: el coeficiente de $x^s$ cuenta subconjuntos de suma $s$.

**Paso 2, sumas pares.** La suma de coeficientes pares es $\frac{G(1) + G(-1)}{2}$.

**Paso 3, evaluar.** $G(1) = 2^6 = 64$. $G(-1) = \prod(1 + (-1)^k)$ incluye el factor $1 + (-1)^1 = 0$: vale $0$.

**Paso 4, respuesta.** $\frac{64 + 0}{2} = 32$.

> **Qué aprender:** evaluar en $1$ y en $-1$ separa coeficientes pares e impares.

## Inténtalo tú

¿De cuántas formas se pueden pagar $12$ pesos con monedas de $2$ y de $3$?

<details><summary>Pista</summary>

Coeficiente de $x^{12}$ en $\frac{1}{(1 - x^2)(1 - x^3)}$: prueba con $0, 1, \dots, 4$ monedas de $3$.

</details>

## Para profundizar

- Evan Chen, [Summation](https://web.evanchen.cc/handouts/Summation/Summation.pdf) (en inglés).
