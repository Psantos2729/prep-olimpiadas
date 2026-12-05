# Qué es una demostración

En olimpiada casi nunca basta con dar la respuesta: hay que **demostrar** que es correcta. Una demostración es una cadena de pasos en la que cada uno se sigue de los anteriores, de las hipótesis o de hechos ya conocidos, hasta llegar a la conclusión.

## Hipótesis y conclusión

Casi todo enunciado tiene la forma "si $P$, entonces $Q$". $P$ es lo que te dan (la **hipótesis**) y $Q$ es lo que debes probar (la **conclusión**). Antes de empezar, escribe las dos por separado: muchas veces la mitad del trabajo es traducir la hipótesis a algo con qué calcular ("$n$ es impar" se vuelve "$n = 2k+1$").

## "Para todo" y "existe"

- "Para todo $n$, pasa $Q(n)$" se prueba con un $n$ **cualquiera**, sin escogerlo. Comprobar $n=1,2,3$ no es una prueba.
- "Existe un $n$ con $Q(n)$" se prueba mostrando **uno** y verificando que cumple (o, a veces, probando que tiene que haber uno sin decir cuál).
- Para refutar "para todo", basta un **contraejemplo**.

## Ejemplo 1: el cuadrado de un impar

**Problema.** Prueba que si $n$ es impar, entonces $n^2$ es impar.

**Solución.** Como $n$ es impar, $n = 2k+1$ para algún entero $k$. Entonces
$$n^2 = 4k^2 + 4k + 1 = 2(2k^2+2k) + 1,$$
que deja residuo $1$ al dividir entre $2$, o sea, es impar. $\blacksquare$

> **Qué aprender:** se **nombra** lo que se usa ($k$ entero), cada igualdad se puede comprobar y la última línea dice exactamente la conclusión.

## Ejemplo 2: sumas de dos cuadrados

**Problema.** Prueba que si $m$ y $n$ son sumas de dos cuadrados de enteros, entonces $mn$ también lo es.

**Idea.** Prueba con números: $5 = 1^2+2^2$, $13 = 2^2+3^2$ y $65 = 1^2 + 8^2 = 4^2 + 7^2$. ¿De dónde salen $8 = 2\cdot 3 + 1\cdot 2$ y $1 = 2\cdot 2 - 1 \cdot 3$?

**Solución.** Sean $m = a^2+b^2$ y $n = c^2+d^2$. Desarrollando ambos lados se comprueba la identidad
$$(a^2+b^2)(c^2+d^2) = (ac-bd)^2 + (ad+bc)^2,$$
y $ac-bd$, $ad+bc$ son enteros. $\blacksquare$

> **Qué aprender:** una prueba directa puede ser **una sola identidad**. Los casos pequeños sirvieron para encontrarla, pero no aparecen en la solución.

## Ejemplo 3: existe, aunque no sepamos cuál

**Problema.** Prueba que existen números irracionales $a$ y $b$ tales que $a^b$ es racional.

**Solución.** Mira $x = \sqrt2^{\sqrt2}$. Hay dos casos y uno de los dos es cierto:

- Si $x$ es racional, sirven $a = b = \sqrt2$.
- Si $x$ es irracional, toma $a = x$ y $b = \sqrt2$: $\;a^b = \sqrt2^{\sqrt2 \cdot \sqrt2} = \sqrt2^{\,2} = 2$, racional. $\blacksquare$

> **Qué aprender:** para "existe" a veces basta probar que **alguno de dos candidatos** funciona, sin saber cuál. Es válido y aparece en olimpiada.

## Ejemplo 4: un contraejemplo

**Afirmación (falsa).** Si $p$ es primo, entonces $2^p - 1$ es primo.

**Explorar.** $p = 2, 3, 5, 7$ dan $3, 7, 31, 127$: todos primos. Parece cierto…

**Refutación.** Con $p = 11$: $2^{11} - 1 = 2047 = 23 \cdot 89$. Un solo caso basta para tumbar un "para todo". $\blacksquare$

> **Qué aprender:** que varios casos funcionen **no** prueba nada. Otro clásico: $n^2+n+41$ es primo para $n=0,1,\dots,39$, pero con $n=40$ da $41^2$.

## Ejemplo 5: explorar, adivinar y probar las dos direcciones

**Problema.** Halla todos los enteros positivos $n$ tales que $n^4 + 4$ es primo.

**Explorar.** $n = 1, 2, 3, 4, 5$ dan $5, 20, 85, 260, 629$. Solo el primero es primo, y $629 = 17 \cdot 37$. Sospecha: solo $n = 1$. Si $n^4+4$ casi nunca es primo, debe factorizarse.

**Solución.** Sumando y restando $4n^2$,
$$n^4 + 4 = (n^2+2)^2 - (2n)^2 = (n^2 - 2n + 2)(n^2 + 2n + 2).$$
Para $n \ge 2$, el factor chico vale $(n-1)^2 + 1 \ge 2$ y el grande es mayor que él, así que $n^4+4$ es producto de dos enteros mayores que $1$: no es primo. Para $n = 1$ da $5$, que sí es primo. La respuesta es $n = 1$. $\blacksquare$

> **Qué aprender:** "hallar todos" pide dos cosas: que $n=1$ **funciona** y que **ningún otro** funciona. Los casos pequeños dieron la conjetura; la factorización, la prueba.

## Ejemplo 6: un "para todo" con un $n$ cualquiera

**Problema.** Prueba que para todo entero $n$, el número $n^2 + 3n + 5$ no es múltiplo de $121$.

**Idea.** Multiplica por $4$ para completar el cuadrado: $4(n^2+3n+5) = (2n+3)^2 + 11$.

**Solución.** Supón que $121 \mid n^2+3n+5$. Entonces $121 \mid (2n+3)^2 + 11$, en particular $11 \mid (2n+3)^2$, y como $11$ es primo, $11 \mid 2n+3$. Así $121 \mid (2n+3)^2$, y restando, $121 \mid 11$, lo cual es falso. $\blacksquare$

> **Qué aprender:** trabajaste con un $n$ **arbitrario**, sin probar casos. Y ya usaste una reducción al absurdo, que es el tema de la lección siguiente.

## Inténtalo tú

Prueba que $n^4 + 4^n$ no es primo para ningún entero $n > 1$.

<details><summary>Pista</summary>

Si $n$ es par, es fácil. Si $n = 2k+1$, escribe $4^n = 4\,(2^k)^4$ y usa la factorización del ejemplo 5 con $2^k$ en lugar de $1$.

</details>

## Para profundizar

- Evan Chen, [Intro to Proofs for the Morbidly Curious](https://web.evanchen.cc/handouts/NaturalProof/NaturalProof.pdf) (en inglés).
- Evan Chen, [guía para principiantes](https://web.evanchen.cc/wherestart.html): cómo practicar y comparar tus soluciones.
