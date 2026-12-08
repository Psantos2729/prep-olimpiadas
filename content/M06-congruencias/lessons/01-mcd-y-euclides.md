# Máximo común divisor y el algoritmo de Euclides

En la lección 0 de M00 calculaste el máximo común divisor factorizando. Eso funciona con números chicos, pero en olimpiada aparece $\gcd(n^2 + 1, n + 1)$, con una $n$ que no conoces. Aquí aprenderás a calcular el mcd **sin factorizar**.

## Las palabras que vamos a usar

- **$\gcd(a, b)$** (máximo común divisor, mcd): el mayor entero que divide a $a$ y a $b$. $\gcd(12, 18) = 6$.
- **Combinación entera** de $a$ y $b$: un número de la forma $ax + by$ con $x, y$ enteros (pueden ser negativos). $3 \cdot 12 - 2 \cdot 18 = 0$ y $-1 \cdot 12 + 1 \cdot 18 = 6$ son combinaciones de $12$ y $18$.
- **Primos entre sí:** $\gcd(a, b) = 1$.
- **$n!$** ("$n$ factorial"): $1 \cdot 2 \cdots n$.

## Los tres hechos

1. **Restar múltiplos no cambia el mcd:** $\gcd(a, b) = \gcd(a - kb, b)$ para todo entero $k$. (Todo lo que divide a $a$ y $b$ divide a $a - kb$, y al revés.)
2. **Bézout:** existen enteros $x, y$ con $ax + by = \gcd(a, b)$. Y si $d$ divide a $a$ y a $b$, divide a **cualquier combinación** $ax + by$.
3. **Lema de Euclides:** si $a \mid bc$ y $\gcd(a, b) = 1$, entonces $a \mid c$.

**Un ejemplo muy simple del hecho 1.** $\gcd(100, 30) = \gcd(100 - 3 \cdot 30, 30) = \gcd(10, 30) = 10$. Restar tres veces $30$ dejó números más chicos con el mismo mcd.

**Un ejemplo muy simple del hecho 2.** $d$ divide a $n + 3$ y a $n + 1$. Entonces divide a su resta, $(n + 3) - (n + 1) = 2$. Así $d$ es $1$ o $2$, sin saber quién es $n$.

## Para qué sirve y cuál es el objetivo

El objetivo es casi siempre **eliminar la variable**: combinar los dos números para que la $n$ desaparezca. Lo que queda es un número fijo, y el mcd tiene que dividirlo.

## La receta

1. Llama $d$ al mcd. Escribe "$d \mid A$ y $d \mid B$".
2. Multiplica $B$ por lo necesario para que, al restarlo de $A$, se cancele el término más grande.
3. Repite hasta que quede un número sin $n$ (o algo sencillo).
4. Concluye "$d$ divide a ese número" y revisa con ejemplos qué valores se dan de verdad.

## Cómo saber si lo hiciste bien

- ¿Cada combinación que usaste es entera (coeficientes enteros)?
- ¿Comprobaste con un $n$ concreto que los valores posibles **sí aparecen**?

## Ejemplo 1: eliminar la variable

**Problema.** Prueba que $\gcd(n^2 + 1, n + 1)$ es $1$ o $2$ para todo entero $n$.

**Paso 1, nombrar.** Sea $d = \gcd(n^2 + 1, n + 1)$. Entonces $d \mid n^2 + 1$ y $d \mid n + 1$.

**Paso 2, fabricar $n^2$.** Si $d \mid n + 1$, divide a cualquier múltiplo, en particular a $(n - 1)(n + 1) = n^2 - 1$.

**Paso 3, restar.** $d \mid (n^2 + 1) - (n^2 - 1) = 2$.

**Paso 4, concluir.** $d$ es $1$ o $2$. Los dos se dan: $n = 2$ da $\gcd(5, 3) = 1$; $n = 1$ da $\gcd(2, 2) = 2$. $\blacksquare$

> **Qué aprender:** busca una combinación en la que **desaparezca $n$**.

## Ejemplo 2: el algoritmo de Euclides y Bézout

**Problema.** Halla $\gcd(91, 35)$ y enteros $x, y$ con $91x + 35y = \gcd(91, 35)$.

**Paso 1, dividir con resto, una y otra vez.** Cada vez cambias el par $(a, b)$ por $(b, \text{resto})$, usando el hecho 1:
- $91 = 2 \cdot 35 + 21$
- $35 = 1 \cdot 21 + 14$
- $21 = 1 \cdot 14 + 7$
- $14 = 2 \cdot 7 + 0$

**Paso 2, leer el mcd.** El último resto que no es $0$: $\gcd = 7$.

**Paso 3, volver hacia atrás.** De la tercera línea: $7 = 21 - 14$. Cambia $14$ por lo que dice la segunda línea ($14 = 35 - 21$): $7 = 21 - (35 - 21) = 2 \cdot 21 - 35$. Cambia $21$ por la primera ($21 = 91 - 2 \cdot 35$): $7 = 2(91 - 2 \cdot 35) - 35 = 2 \cdot 91 - 5 \cdot 35$.

**Paso 4, comprobar.** $182 - 175 = 7$. ✓ Así $x = 2$, $y = -5$. $\blacksquare$

> **Qué aprender:** deshaciendo el algoritmo se obtienen los coeficientes de Bézout.

## Ejemplo 3: mcd de potencias de 2 menos 1

**Problema.** Prueba que $\gcd(2^m - 1, 2^n - 1) = 2^{\gcd(m, n)} - 1$.

**Paso 1, probar con números.** $\gcd(2^6 - 1, 2^4 - 1) = \gcd(63, 15) = 3 = 2^2 - 1$, y $\gcd(6, 4) = 2$. ✓

**Paso 2, restar un múltiplo.** Si $m > n$: $\;2^{m-n}(2^n - 1) = 2^m - 2^{m-n}$. Así $(2^m - 1) - 2^{m-n}(2^n - 1) = 2^{m-n} - 1$.

**Paso 3, hecho 1.** El hecho 1 dice que restar un múltiplo de uno de los números no cambia el mcd. Restamos $2^{m-n}$ veces $2^n - 1$ (paso 2): $\gcd(2^m - 1, 2^n - 1) = \gcd(2^{m-n} - 1, 2^n - 1)$. Los **exponentes** pasaron de $(m, n)$ a $(m - n, n)$: es el algoritmo de Euclides en los exponentes.

**Paso 4, al final.** Repitiendo, los exponentes llegan a $(\gcd(m, n), 0)$, y $\gcd(2^g - 1, 2^0 - 1) = \gcd(2^g - 1, 0) = 2^g - 1$. $\blacksquare$

> **Qué aprender:** cuando una operación sobre los números "se refleja" en los exponentes, el mcd viaja con ella.

## Ejemplo 4: factoriales consecutivos

**Problema.** Prueba que $\gcd(n! + 1, (n + 1)! + 1) = 1$ para todo $n \ge 1$.

**Paso 1, nombrar.** $d$ divide a $n! + 1$ y a $(n + 1)! + 1$.

**Paso 2, cancelar el término grande.** $(n + 1)! = (n + 1) \cdot n!$. Multiplica el primero por $n + 1$: $(n + 1)(n! + 1) = (n + 1)! + n + 1$. Resta: $\big((n + 1)! + 1\big) - \big((n + 1)! + n + 1\big) = -n$. Así $d \mid n$.

**Paso 3, de $n$ a $n!$.** Si $d \mid n$, entonces $d \mid n!$ (porque $n$ es uno de los factores de $n!$).

**Paso 4, concluir.** $d \mid n! + 1$ y $d \mid n!$, así que $d \mid 1$: $d = 1$. $\blacksquare$

> **Qué aprender:** multiplica el número "chico" por lo necesario para que el término grande se cancele.

## Ejemplo 5: el lema de Euclides

**Problema.** Si $\gcd(a, b) = 1$ y $a \mid bc$, prueba que $a \mid c$.

**Paso 1, Bézout.** Como $\gcd(a, b) = 1$, hay enteros $x, y$ con $ax + by = 1$.

**Paso 2, multiplicar por $c$.** $c = acx + bcy$.

**Paso 3, cada término.** $acx$ es múltiplo de $a$. $bcy$ también, porque $a \mid bc$.

**Paso 4, concluir.** Suma de múltiplos de $a$: $a \mid c$. $\blacksquare$

> **Qué aprender:** Bézout es la forma de **usar** que $\gcd = 1$.

## Inténtalo tú

Sean $a, b$ enteros con $\gcd(a, b) = 1$. Prueba que $\gcd(a + b, a^2 + b^2)$ es $1$ o $2$.

<details><summary>Pista</summary>

$a^2 + b^2 = (a + b)^2 - 2ab$, así que el mcd divide a $2ab$. Un primo que divida a $a$ y a $a + b$ también divide a $b$.

</details>

## Para profundizar

- Justin Stevens, [Olympiad Number Theory Through Challenging Problems](https://s3.amazonaws.com/aops-cdn.artofproblemsolving.com/resources/articles/olympiad-number-theory.pdf), capítulo 1 (en inglés).
- Apunte de OMA Foros: [Divisibilidad](https://omaforos.com.ar/viewtopic.php?t=2131).
