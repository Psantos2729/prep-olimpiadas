# El triángulo de Pascal e identidades combinatorias

Los binomiales $\binom{n}{k}$ forman un triángulo donde cada número es la suma de los dos de arriba. De ese triángulo salen decenas de identidades. Esta lección enseña a demostrarlas **contando**: si dos expresiones cuentan lo mismo, son iguales.

## Las palabras que vamos a usar

- **$\binom{n}{k}$:** cuántas formas hay de elegir $k$ objetos de $n$ (lección de biyecciones y binomiales). $\binom{n}{k} = \frac{n!}{k!(n-k)!}$.
- **Triángulo de Pascal:** la fila $n$ tiene $\binom{n}{0}, \binom{n}{1}, \dots, \binom{n}{n}$. Fila $4$: $1, 4, 6, 4, 1$.
- **Prueba combinatoria:** probar una igualdad mostrando que los dos lados cuentan el mismo conjunto de dos formas.
- **Binomio de Newton:** $(x + y)^n = \sum_{k=0}^{n} \binom{n}{k} x^{n-k} y^k$.

## Las identidades

1. **Simetría:** $\binom{n}{k} = \binom{n}{n-k}$ (elegir los que entran es elegir los que quedan fuera).
2. **Pascal:** $\binom{n}{k} = \binom{n-1}{k-1} + \binom{n-1}{k}$.
   [[M08-pascal]]
3. **Suma de una fila:** $\sum_{k} \binom{n}{k} = 2^n$.
4. **Palo de hockey:** $\binom{r}{r} + \binom{r+1}{r} + \cdots + \binom{n}{r} = \binom{n+1}{r+1}$.
   [[M08-hockey]]
5. **Vandermonde:** $\sum_{k} \binom{m}{k}\binom{n}{r-k} = \binom{m+n}{r}$.

**Un ejemplo muy simple.** Pascal con $n = 5$, $k = 2$: $\binom{5}{2} = 10 = \binom41 + \binom42 = 4 + 6$. ✓ Suma de la fila $4$: $1 + 4 + 6 + 4 + 1 = 16 = 2^4$. ✓

## Para qué sirve y cuál es el objetivo

Las sumas con binomiales aparecen en conteos y en álgebra. Calcularlas término a término es lento. El objetivo es **leer** cada lado como un conteo y ver que cuentan lo mismo.

## La receta

1. Elige un conjunto concreto (personas, comités, caminos).
2. Interpreta el lado simple como una forma de contarlo.
3. Interpreta el lado complicado como la misma cuenta **partida en casos** (cada término de la suma es un caso).
4. Revisa que los casos no se enciman y lo cubren todo.

## Cómo saber si lo hiciste bien

- Prueba la identidad con números chicos.
- En tu historia, cada objeto debe caer en exactamente un caso.
- Si la identidad no es simétrica, revisa que tu historia tampoco lo sea.

## Ejemplo 1: la regla de Pascal

**Problema.** Prueba $\binom{n}{k} = \binom{n-1}{k-1} + \binom{n-1}{k}$ contando.

[[M08-pascal]]

**Paso 1, el conjunto.** Comités de $k$ personas de un grupo de $n$ en el que está Ana. Son $\binom{n}{k}$.

**Paso 2, dos casos.** Comités con Ana: falta elegir $k - 1$ de los otros $n - 1$, $\binom{n-1}{k-1}$. Comités sin Ana: elegir $k$ de los otros $n - 1$, $\binom{n-1}{k}$.

**Paso 3, sumar.** Todo comité tiene a Ana o no, nunca las dos cosas. La suma es el total.

> **Qué aprender:** separar por "¿está un elemento especial o no?" es la idea más común.

## Ejemplo 2: el palo de hockey

**Problema.** Prueba $\binom{2}{2} + \binom32 + \binom42 + \binom52 = \binom63$.

[[M08-hockey]]

**Paso 1, el conjunto.** Subconjuntos de $3$ elementos de $\{1, 2, 3, 4, 5, 6\}$: son $\binom63 = 20$.

**Paso 2, casos por el mayor.** Si el mayor elegido es $m$, los otros dos son de $\{1, \dots, m - 1\}$: $\binom{m-1}{2}$ formas. $m$ va de $3$ a $6$: $\binom22 + \binom32 + \binom42 + \binom52$.

**Paso 3, comprobar.** $1 + 3 + 6 + 10 = 20$. ✓

> **Qué aprender:** clasificar por el elemento mayor da sumas que suben por el triángulo.

## Ejemplo 3: Vandermonde

**Problema.** Prueba $\sum_{k=0}^{n} \binom{n}{k}^2 = \binom{2n}{n}$.

[[M08-ej-chicas-chicos]]

**Paso 1, el conjunto.** Un grupo de $n$ chicas y $n$ chicos; comités de $n$ personas: $\binom{2n}{n}$.

**Paso 2, casos por chicas.** Con $k$ chicas: $\binom{n}{k}$ formas para ellas y $\binom{n}{n-k}$ para los $n - k$ chicos. Por simetría $\binom{n}{n-k} = \binom{n}{k}$.

**Paso 3, sumar.** $\sum_k \binom{n}{k}^2 = \binom{2n}{n}$. Con $n = 3$: $1 + 9 + 9 + 1 = 20 = \binom63$. ✓

> **Qué aprender:** un cuadrado de binomial suele ser "elegir de dos grupos del mismo tamaño".

## Ejemplo 4: un factor $k$

**Problema.** Prueba $\sum_{k=1}^{n} k\binom{n}{k} = n \cdot 2^{n-1}$.

**Paso 1, el conjunto.** Comités (de cualquier tamaño, no vacíos) con un presidente dentro.

**Paso 2, contar por tamaño.** Un comité de $k$ personas: $\binom{n}{k}$ formas, y $k$ opciones de presidente. Total $\sum k\binom nk$.

**Paso 3, contar por presidente.** Elige el presidente ($n$ formas) y luego cualquier subconjunto de los otros $n - 1$ ($2^{n-1}$ formas). Total $n \cdot 2^{n-1}$.

> **Qué aprender:** un factor $k$ delante de $\binom nk$ suele ser "elegir un líder entre los $k$".

## Ejemplo 5: signos alternados

**Problema.** Prueba que $\binom{n}{0} - \binom n1 + \binom n2 - \cdots + (-1)^n\binom nn = 0$ para $n \ge 1$.

**Paso 1, con el binomio.** Es $(1 - 1)^n = 0^n = 0$.

**Paso 2, contando.** También: los subconjuntos de tamaño par y los de tamaño impar son igual de muchos. Empareja cada subconjunto con el que resulta de meter o sacar el elemento $1$: cambia la paridad del tamaño y es una correspondencia uno a uno.

> **Qué aprender:** un emparejamiento que cambia el signo prueba que la suma alternada es $0$.

## Inténtalo tú

Calcula $\binom{3}{3} + \binom43 + \binom53 + \cdots + \binom{10}{3}$.

<details><summary>Pista</summary>

Palo de hockey: es $\binom{11}{4}$.

</details>

## Para profundizar

- Evan Chen, [Summation](https://web.evanchen.cc/handouts/Summation/Summation.pdf) (en inglés).
