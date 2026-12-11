# Funciones aritméticas: divisores, su suma y la función de Euler

Tres funciones aparecen una y otra vez en teoría de números: cuántos divisores tiene $n$, cuánto suman, y cuántos números menores son primos con él. Las tres se calculan con la factorización en primos, y las tres son **multiplicativas**, lo que las vuelve fáciles de manejar.

## Las palabras que vamos a usar

- **$\tau(n)$:** el número de divisores positivos de $n$. $\tau(12) = 6$.
- **$\sigma(n)$:** la suma de los divisores positivos de $n$. $\sigma(12) = 1 + 2 + 3 + 4 + 6 + 12 = 28$.
- **$\varphi(n)$:** cuántos de $1, \dots, n$ son primos con $n$ (lección de Fermat y Euler). $\varphi(12) = 4$.
- **Multiplicativa:** una función $f$ con $f(mn) = f(m)f(n)$ siempre que $\gcd(m, n) = 1$.
- **Perfecto:** $\sigma(n) = 2n$ (la suma de los divisores sin contar a $n$ es $n$).

## Las fórmulas

Si $n = p_1^{a_1} p_2^{a_2} \cdots p_k^{a_k}$:

$$\tau(n) = (a_1 + 1)(a_2 + 1)\cdots(a_k + 1),$$
$$\sigma(n) = \prod_{i=1}^{k} \left(1 + p_i + p_i^2 + \cdots + p_i^{a_i}\right) = \prod_{i=1}^{k} \frac{p_i^{a_i + 1} - 1}{p_i - 1},$$
$$\varphi(n) = n \prod_{i=1}^{k}\left(1 - \frac{1}{p_i}\right).$$

**Por qué la de $\sigma$.** Al desarrollar el producto $(1 + p + \cdots + p^a)(1 + q + \cdots + q^b)$, cada término es $p^i q^j$: aparece cada divisor exactamente una vez.

**Un ejemplo muy simple.** $12 = 2^2 \cdot 3$. $\tau = 3 \cdot 2 = 6$; $\sigma = (1 + 2 + 4)(1 + 3) = 28$; $\varphi = 12 \cdot \frac12 \cdot \frac23 = 4$. Todo coincide con lo de arriba.

## Para qué sirve y cuál es el objetivo

Problemas como "halla todos los $n$ con $\tau(n) = 10$", "¿cuándo es $\sigma(n)$ impar?" o "¿para qué $n$ es $\varphi(n) = 6$?". El objetivo es pasar de la función a una **ecuación en los exponentes** de la factorización.

## La receta

1. Escribe $n = p_1^{a_1} \cdots p_k^{a_k}$ con letras.
2. Traduce la condición con las fórmulas.
3. Resuelve en los exponentes (suele ser factorizar un número chico) y en los primos.
4. Revisa cada candidato.

## Cómo saber si lo hiciste bien

- Prueba la fórmula con un $n$ cuyos divisores puedas listar.
- $\varphi(n)$ es par para todo $n \ge 3$; $\tau(n)$ es impar solo si $n$ es un cuadrado.
- $\sigma(n) > n$ para $n > 1$.

## Ejemplo 1: el menor con 12 divisores

**Problema.** Halla el menor $n$ con $\tau(n) = 12$.

**Paso 1, las formas.** $12 = 12 = 6 \cdot 2 = 4 \cdot 3 = 3 \cdot 2 \cdot 2$. Formas: $p^{11}$, $p^5 q$, $p^3 q^2$, $p^2 q r$.

**Paso 2, el menor de cada forma.** Exponentes grandes en primos chicos: $2^{11} = 2048$; $2^5 \cdot 3 = 96$; $2^3 \cdot 3^2 = 72$; $2^2 \cdot 3 \cdot 5 = 60$.

**Paso 3, el menor.** $60$.

> **Qué aprender:** factoriza el número de divisores de todas las formas y compara.

## Ejemplo 2: cuándo $\tau(n)$ es impar

**Problema.** Prueba que $\tau(n)$ es impar si y solo si $n$ es un cuadrado perfecto.

**Paso 1, la fórmula.** $\tau(n) = (a_1 + 1)\cdots(a_k + 1)$ es impar si y solo si **cada** $a_i + 1$ es impar, es decir, cada $a_i$ es par.

**Paso 2, exponentes pares.** Todos los exponentes pares es exactamente ser un cuadrado.

**Paso 3, otra mirada.** Los divisores vienen en parejas $d$ y $\frac{n}{d}$; solo $\sqrt n$ queda sin pareja, y solo si es entero.

> **Qué aprender:** la paridad de un producto la decide cada factor.

## Ejemplo 3: $\sigma$ y los perfectos pares

**Problema.** Comprueba que $n = 2^{k-1}(2^k - 1)$ es perfecto cuando $2^k - 1$ es primo.

**Paso 1, multiplicativa.** $2^{k-1}$ y $2^k - 1$ no comparten factores: $\sigma(n) = \sigma(2^{k-1})\,\sigma(2^k - 1)$.

**Paso 2, cada parte.** $\sigma(2^{k-1}) = 1 + 2 + \cdots + 2^{k-1} = 2^k - 1$. Como $2^k - 1 = q$ es primo, $\sigma(q) = q + 1 = 2^k$.

**Paso 3, multiplicar.** $\sigma(n) = (2^k - 1) \cdot 2^k = 2n$. Es perfecto.

> **Qué aprender:** multiplicativa significa que puedes calcular cada pedazo coprimo por separado.

## Ejemplo 4: resolver $\varphi(n) = 12$

**Problema.** Halla todos los $n$ con $\varphi(n) = 12$.

**Paso 1, qué primos pueden estar.** Si $p \mid n$, entonces $p - 1$ divide a $\varphi(n) = 12$ (porque $\varphi$ tiene el factor $p - 1$). Así $p - 1 \in \{1, 2, 3, 4, 6, 12\}$, $p \in \{2, 3, 5, 7, 13\}$.

**Paso 2, probar.** $13$: $\varphi(13) = 12$, y $\varphi(26) = 12$. $7$: $\varphi(7) = 6$, falta un factor $2$: $\varphi(7 \cdot 3) = 12$, $\varphi(7 \cdot 4) = 12$, $\varphi(7 \cdot 6) = 12$. Con $5$: $\varphi(5) = 4$ y falta un $3$: $\varphi(5 \cdot 9) = 4 \cdot 6 = 24$, no; $5$ no sirve. Sin $5$, $7$, $13$: $n = 2^a 3^b$ con $\varphi = 2^{a-1} \cdot 2 \cdot 3^{b-1}$: $36$ da $\varphi(36) = 12$.

**Paso 3, respuesta.** $n \in \{13, 21, 26, 28, 36, 42\}$.

> **Qué aprender:** los primos de $n$ cumplen $p - 1 \mid \varphi(n)$: eso deja una lista corta.

## Ejemplo 5: la suma de $\varphi$ sobre divisores

**Problema.** Comprueba que $\sum_{d \mid 12} \varphi(d) = 12$ y explica por qué vale para todo $n$.

**Paso 1, calcular.** Divisores $1, 2, 3, 4, 6, 12$: $\varphi = 1, 1, 2, 2, 2, 4$. Suma $12$. ✓

**Paso 2, la idea.** Escribe las fracciones $\frac{1}{12}, \frac{2}{12}, \dots, \frac{12}{12}$ y simplifícalas. Cada una queda como $\frac{a}{d}$ con $d \mid 12$ y $\gcd(a, d) = 1$.

**Paso 3, contar.** Para cada $d$ hay exactamente $\varphi(d)$ fracciones con ese denominador. Como en total son $12$ fracciones, $\sum_{d \mid 12} \varphi(d) = 12$. Lo mismo vale con cualquier $n$.

> **Qué aprender:** contar un mismo conjunto de dos formas da identidades.

## Inténtalo tú

Halla $\sigma(360)$ y $\varphi(360)$.

<details><summary>Pista</summary>

$360 = 2^3 \cdot 3^2 \cdot 5$. $\sigma = 15 \cdot 13 \cdot 6$.

</details>

## Para profundizar

- Justin Stevens, [Olympiad Number Theory Through Challenging Problems](https://s3.amazonaws.com/aops-cdn.artofproblemsolving.com/resources/articles/olympiad-number-theory.pdf), capítulo 1 (en inglés).
