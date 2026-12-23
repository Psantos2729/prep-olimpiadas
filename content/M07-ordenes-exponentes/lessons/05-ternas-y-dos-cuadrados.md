# Ternas pitagóricas y sumas de dos cuadrados

$3^2 + 4^2 = 5^2$ es la terna pitagórica más famosa. ¿Hay una fórmula para todas? Sí, y se demuestra con divisibilidad. La misma pregunta, al revés, lleva a otra: ¿qué números son suma de dos cuadrados? La respuesta depende de los primos $4k + 3$.

## Las palabras que vamos a usar

- **Terna pitagórica:** enteros positivos $a, b, c$ con $a^2 + b^2 = c^2$.
- **Primitiva:** con $\gcd(a, b, c) = 1$. Toda terna es una primitiva multiplicada por un número: $(6, 8, 10) = 2 \cdot (3, 4, 5)$.
- **Suma de dos cuadrados:** $n = x^2 + y^2$ con $x, y$ enteros (pueden ser $0$).
  [[M07-dos-cuadrados]]
- **Exponente de $p$ en $n$**, $v_p(n)$: cuántas veces aparece el primo $p$ en la factorización de $n$ (lección de valuaciones).

## Los dos teoremas

1. **Ternas primitivas.** Todas las primitivas (con $b$ par) son
$$a = m^2 - n^2, \quad b = 2mn, \quad c = m^2 + n^2,$$
con $m > n > 0$, $\gcd(m, n) = 1$ y $m$, $n$ de distinta paridad.
2. **Dos cuadrados (Fermat).** Un primo impar $p$ es suma de dos cuadrados si y solo si $p \equiv 1 \pmod 4$. Un entero $n > 0$ es suma de dos cuadrados si y solo si cada primo $p \equiv 3 \pmod 4$ aparece con exponente **par** en $n$.

**Una identidad clave (Brahmagupta).** $(a^2 + b^2)(c^2 + d^2) = (ac - bd)^2 + (ad + bc)^2$. El producto de dos sumas de dos cuadrados es otra.

**Un ejemplo muy simple.** $m = 2, n = 1$: $(3, 4, 5)$. $m = 3, n = 2$: $(5, 12, 13)$. Y $13 \equiv 1 \pmod 4$ es $4 + 9$, mientras que $7 \equiv 3$ no es suma de dos cuadrados (los cuadrados menores que $7$ son $0, 1, 4$, y ninguna pareja suma $7$).

## Para qué sirve y cuál es el objetivo

Para contar o construir ternas con condiciones ("triángulos rectángulos de lados enteros con un cateto $12$"), y para decidir si una ecuación $x^2 + y^2 = n$ tiene soluciones. El objetivo es usar la **forma general** en vez de buscar a ciegas.

## La receta

1. Para ternas: reduce a primitivas, usa la fórmula y multiplica por el factor común.
2. Para "¿es $n$ suma de dos cuadrados?": factoriza y mira los primos $4k + 3$.
3. Para construir la suma: escribe cada primo $4k + 1$ como suma de dos cuadrados y combina con Brahmagupta.

## Cómo saber si lo hiciste bien

- Comprueba $a^2 + b^2 = c^2$ con números.
- En una primitiva, exactamente uno de los catetos es par y $c$ es impar.
- Módulo $4$ los cuadrados son $0$ o $1$: una suma de dos cuadrados nunca es $\equiv 3 \pmod 4$.

## Ejemplo 1: de dónde sale la fórmula

**Problema.** Prueba que en una terna primitiva con $b$ par se tiene $b = 2mn$, $c + a = 2m^2$, $c - a = 2n^2$.

**Paso 1, paridad.** Si $a$ y $b$ fueran impares, $a^2 + b^2 \equiv 2 \pmod 4$, que no es cuadrado. No pueden ser los dos pares (sería no primitiva). Así uno es par; llamémoslo $b$. Entonces $a$ y $c$ son impares.

**Paso 2, factorizar.** $b^2 = c^2 - a^2 = (c - a)(c + a)$. Los dos factores son pares; escribe $c + a = 2u$, $c - a = 2v$. Queda $\left(\frac b2\right)^2 = uv$.

**Paso 3, coprimos.** Un divisor común de $u$ y $v$ divide a $u + v = c$ y a $u - v = a$, que son coprimos. Así $\gcd(u, v) = 1$.

**Paso 4, cuadrados.** Dos coprimos cuyo producto es un cuadrado son cuadrados ellos mismos (cada primo aparece entero en uno solo, con exponente par). $u = m^2$, $v = n^2$, $\frac b2 = mn$.

> **Qué aprender:** factorizar una diferencia de cuadrados y usar coprimos es la técnica central de las diofánticas.

## Ejemplo 2: un cateto dado

**Problema.** ¿Cuántos triángulos rectángulos de lados enteros tienen un cateto igual a $12$?

[[M07-ej-cateto]]

**Paso 1, factorizar.** $144 = c^2 - a^2 = (c - a)(c + a)$. Los dos factores tienen la misma paridad (su suma es $2c$) y su producto es par: los dos son pares.

**Paso 2, parejas.** $144 = 2 \cdot 72 = 4 \cdot 36 = 6 \cdot 24 = 8 \cdot 18$ (con el primer factor menor; $12 \cdot 12$ daría $a = 0$).

**Paso 3, cada una.** $(c - a, c + a) = (2, 72)$: $c = 37$, $a = 35$. $(4, 36)$: $c = 20$, $a = 16$. $(6, 24)$: $c = 15$, $a = 9$. $(8, 18)$: $c = 13$, $a = 5$.

**Paso 4, respuesta.** $4$ triángulos: $(12, 35, 37)$, $(12, 16, 20)$, $(9, 12, 15)$, $(5, 12, 13)$.

> **Qué aprender:** con un lado fijo, la diferencia de cuadrados da una lista finita.

## Ejemplo 3: ¿suma de dos cuadrados?

**Problema.** ¿Cuáles de $245$, $252$, $325$ son sumas de dos cuadrados?

**Paso 1, factorizar.** $245 = 5 \cdot 7^2$; $252 = 2^2 \cdot 3^2 \cdot 7$; $325 = 5^2 \cdot 13$.

**Paso 2, primos $4k + 3$.** En $245$, el $7$ tiene exponente $2$ (par): sí. En $252$, el $7$ tiene exponente $1$: no. En $325$ no hay: sí.

**Paso 3, construir.** $245 = 7^2 \cdot 5 = 7^2(1^2 + 2^2) = 7^2 + 14^2$. ✓ $325 = 1^2 + 18^2 = 324 + 1$. ✓

> **Qué aprender:** solo importan los primos $4k + 3$, y solo la paridad de su exponente.

## Ejemplo 4: Brahmagupta

**Problema.** Escribe $65 = 5 \cdot 13$ como suma de dos cuadrados de dos formas.

**Paso 1, las piezas.** $5 = 1^2 + 2^2$, $13 = 2^2 + 3^2$.

**Paso 2, la identidad.** $(1 \cdot 2 - 2 \cdot 3)^2 + (1 \cdot 3 + 2 \cdot 2)^2 = 16 + 49 = 65$.

**Paso 3, con el signo cambiado.** Usando $13 = (-2)^2 + 3^2$: $(-2 - 6)^2 + (3 - 4)^2 = 64 + 1 = 65$.

> **Qué aprender:** la identidad combina sumas de cuadrados como si multiplicaras complejos $(a + bi)(c + di)$.

## Ejemplo 5: por qué $4k + 3$ no

**Problema.** Prueba que si un primo $p \equiv 3 \pmod 4$ divide a $x^2 + y^2$, entonces divide a $x$ y a $y$.

**Paso 1, suponer que no.** Si $p \nmid y$, existe el inverso $y^{-1}$ módulo $p$.

**Paso 2, despejar.** $x^2 \equiv -y^2$, así que $(xy^{-1})^2 \equiv -1 \pmod p$.

**Paso 3, contradicción.** $-1$ es residuo cuadrático solo si $p \equiv 1 \pmod 4$ (lección de residuos cuadráticos). Así $p \mid y$, y entonces $p \mid x^2$, $p \mid x$.

> **Qué aprender:** este paso explica por qué los primos $4k + 3$ deben aparecer en parejas.

## Inténtalo tú

Halla la terna primitiva con $m = 4$, $n = 1$ y comprueba que funciona. ¿Es $1001 = 7 \cdot 11 \cdot 13$ suma de dos cuadrados?

<details><summary>Pista</summary>

$(15, 8, 17)$. En $1001$ mira los exponentes de $7$ y $11$.

</details>

## Para profundizar

- Justin Stevens, [Olympiad Number Theory Through Challenging Problems](https://s3.amazonaws.com/aops-cdn.artofproblemsolving.com/resources/articles/olympiad-number-theory.pdf), capítulos de ecuaciones diofánticas (en inglés).
