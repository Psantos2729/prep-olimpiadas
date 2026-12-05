# Esperanza y método probabilístico

La **esperanza** $E[X]$ de una variable es su promedio ponderado. La herramienta más útil es la **linealidad**:
$$E[X + Y] = E[X] + E[Y],$$
**aunque $X$ e $Y$ no sean independientes**. El truco es escribir lo que se quiere contar como suma de **indicadores** (variables que valen $1$ si algo pasa y $0$ si no): $E[\text{indicador}] = P(\text{eso pasa})$.

**Método probabilístico.** Si el promedio de algo es $\mu$, hay un caso con valor $\ge \mu$ y uno con valor $\le \mu$. Y si la probabilidad de que algo malo pase es $< 1$, hay un caso donde no pasa.

## Ejemplo 1: puntos fijos

**Problema.** Se elige una permutación al azar de $\{1, \dots, n\}$. ¿Cuál es el número esperado de puntos fijos?

**Solución.** Sea $X_i$ el indicador de "$i$ queda en su lugar": $P = \frac1n$. Por linealidad, $E[X] = n \cdot \frac1n = 1$. $\blacksquare$

> **Qué aprender:** no hace falta saber **cuántas** permutaciones tienen $k$ puntos fijos. La linealidad salta todo ese conteo.

## Ejemplo 2: parejas de caras

**Problema.** Se lanza una moneda $10$ veces. ¿Cuál es el número esperado de veces que salen dos caras seguidas (contando superpuestas: CCC tiene dos)?

**Solución.** Hay $9$ posiciones $(i, i+1)$, y en cada una la probabilidad de CC es $\frac14$. La esperanza es $\frac94$. $\blacksquare$

> **Qué aprender:** los indicadores **pueden depender** unos de otros (CC en $1$–$2$ y en $2$–$3$ no son independientes) y la linealidad sigue valiendo.

## Ejemplo 3: la mitad de las aristas

**Problema.** Prueba que todo grafo con $m$ aristas tiene un subgrafo bipartito con al menos $\frac m2$ aristas.

**Solución.** Pinta cada vértice de rojo o azul al azar. Cada arista queda con extremos de distinto color con probabilidad $\frac12$, así que el número esperado de aristas bicolores es $\frac m2$. Alguna coloración tiene al menos esa cantidad, y esas aristas forman un subgrafo bipartito. $\blacksquare$

> **Qué aprender:** para probar que **existe** algo bueno, elige al azar y calcula el promedio.

## Ejemplo 4: Ramsey desde abajo

**Problema.** Prueba que si $\binom nk 2^{1 - \binom k2} < 1$, se pueden pintar de rojo o azul las aristas de $K_n$ (todas las parejas de $n$ puntos) sin un $K_k$ monocromático.

**Solución.** Pinta cada arista al azar. Un conjunto fijo de $k$ vértices es monocromático con probabilidad $2 \cdot 2^{-\binom k2}$. El número esperado de $K_k$ monocromáticos es $\binom nk 2^{1 - \binom k2} < 1$. Como es un entero no negativo con promedio menor que $1$, alguna coloración tiene $0$. $\blacksquare$

> **Qué aprender:** "esperanza $< 1$" implica "**a veces es $0$**". Así se prueba, por ejemplo, que $R(k, k) > 2^{k/2}$.

## Ejemplo 5: el cumpleaños de los dados

**Problema.** Se lanza un dado hasta que han salido las seis caras. ¿Cuántos lanzamientos se esperan?

**Solución.** Si ya salieron $j$ caras distintas, la probabilidad de una nueva es $\frac{6 - j}{6}$, y el número esperado de lanzamientos hasta conseguirla es $\frac{6}{6 - j}$ (para un evento de probabilidad $p$, se esperan $\frac1p$ intentos). Por linealidad, el total es $\frac66 + \frac65 + \frac64 + \frac63 + \frac62 + \frac61$. $\blacksquare$

> **Qué aprender:** parte el proceso en **etapas** y suma la esperanza de cada una.

## Inténtalo tú

Se lanzan $3$ dados. ¿Cuál es el número esperado de valores **distintos** que aparecen?

<details><summary>Pista</summary>

Indicador por cada valor $v$: aparece con probabilidad $1 - (\frac56)^3$. Debe salir $\frac{91}{36}$.

</details>

## Para profundizar

- Evan Chen, [The Probabilistic Method](https://web.evanchen.cc/handouts/ProbabilisticMethod/ProbabilisticMethod.pdf) (en inglés).
- Po-Shen Loh, [materiales de olimpiada](https://math.cmu.edu/~ploh/olympiad.shtml), sesión de probabilidad (en inglés).
