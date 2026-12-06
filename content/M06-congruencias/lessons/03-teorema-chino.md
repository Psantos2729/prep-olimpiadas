# El teorema chino del resto y las ecuaciones con congruencias

Si sabes el resto de un número entre $3$ y entre $5$, ¿sabes su resto entre $15$? Sí, y eso es el teorema chino del resto. También aprenderás a "despejar" en congruencias.

## Las palabras que vamos a usar

- **Sistema de congruencias:** varias condiciones a la vez, como $x \equiv 1 \pmod 2$ y $x \equiv 2 \pmod 3$.
- **Primos entre sí dos a dos:** cada par de módulos tiene mcd $1$. $4, 9, 25$ lo son; $4, 6$ no.
- **Solución única módulo $M$:** todas las soluciones son un número $x_0$ más múltiplos de $M$: $x_0, x_0 + M, x_0 + 2M, \dots$
- **Inverso** de $a$ módulo $m$: $b$ con $ab \equiv 1 \pmod m$ (lección anterior).

## El teorema

Si $m_1, \dots, m_k$ son primos entre sí dos a dos, el sistema
$$x \equiv a_1 \pmod{m_1}, \quad \dots, \quad x \equiv a_k \pmod{m_k}$$
**siempre tiene solución**, y es **única módulo $m_1 m_2 \cdots m_k$**.

**Un ejemplo muy simple.** $x \equiv 2 \pmod 3$ y $x \equiv 1 \pmod 5$. Lista los que cumplen la segunda: $1, 6, 11, 16, \dots$ Sus restos entre $3$: $1, 0, 2, \dots$ El $11$ sirve. Todas las soluciones: $11, 26, 41, \dots$ (de $15$ en $15$).

## Despejar en congruencias

Para resolver $ax \equiv b \pmod m$ con $\gcd(a, m) = 1$: multiplica ambos lados por el **inverso** de $a$.

**Un ejemplo muy simple.** $3x \equiv 2 \pmod 7$. El inverso de $3$ es $5$ ($15 \equiv 1$). Multiplicando por $5$: $x \equiv 10 \equiv 3$. Comprobación: $3 \cdot 3 = 9 \equiv 2$. ✓

## Para qué sirve y cuál es el objetivo

- **Calcular:** partir un módulo grande en piezas primas entre sí, resolver en cada una y juntar.
- **Construir:** probar que **existe** un número con varias propiedades, asignando a cada una un módulo distinto.

## La receta

1. Escribe la congruencia con el módulo más grande como fórmula: $x = a_k + m_k t$.
2. Sustituye en la siguiente congruencia y despeja $t$.
3. Repite hasta usar todas.
4. Comprueba la respuesta en **todas** las congruencias.

## Cómo saber si lo hiciste bien

- ¿Los módulos son primos entre sí dos a dos?
- ¿Tu respuesta cumple cada congruencia? Pruébala.
- Si piden contar soluciones, ¿multiplicaste los conteos de cada módulo?

## Ejemplo 1: resolver un sistema

**Problema.** Halla el menor entero positivo $x$ con $x \equiv 1 \pmod 2$, $x \equiv 2 \pmod 3$ y $x \equiv 3 \pmod 5$.

**Paso 1, la última como fórmula.** $x = 3 + 5t$.

**Paso 2, en la segunda.** $3 + 5t \equiv 2 \pmod 3$. Reduciendo, $3 \equiv 0$ y $5 \equiv 2$: $\;2t \equiv 2$, así que $t \equiv 1 \pmod 3$: $t = 1 + 3s$.

**Paso 3, sustituir.** $x = 3 + 5(1 + 3s) = 8 + 15s$.

**Paso 4, en la primera.** $8 + 15s \equiv 0 + s = s \equiv 1 \pmod 2$: $s = 1 + 2u$, $x = 23 + 30u$.

**Paso 5, comprobar.** $23 = 2 \cdot 11 + 1$ ✓, $23 = 3 \cdot 7 + 2$ ✓, $23 = 5 \cdot 4 + 3$ ✓. El menor es $23$. $\blacksquare$

> **Qué aprender:** se resuelve **una congruencia a la vez**.

## Ejemplo 2: el inverso

**Problema.** Resuelve $7x \equiv 3 \pmod{31}$.

**Paso 1, buscar el inverso de $7$.** Queremos $7b \equiv 1 \pmod{31}$, es decir $7b = 31k + 1$. Probando $k = 1, 2$: $32$ no es múltiplo de $7$, pero $63 = 7 \cdot 9$ sí. Así $b = 9$.

**Paso 2, multiplicar por $9$.** $63x \equiv 27$, y como $63 \equiv 1$: $x \equiv 27 \pmod{31}$.

**Paso 3, comprobar.** $7 \cdot 27 = 189 = 6 \cdot 31 + 3$. ✓ $\blacksquare$

> **Qué aprender:** si $\gcd(a, m) = 1$, la ecuación $ax \equiv b$ tiene **exactamente una** solución módulo $m$.

## Ejemplo 3: contar soluciones con el chino

**Problema.** ¿Cuántos $x \in \{0, 1, \dots, 34\}$ cumplen $x^2 \equiv 1 \pmod{35}$?

**Paso 1, partir.** $35 = 5 \cdot 7$. Por el teorema chino, la condición equivale a $x^2 \equiv 1 \pmod 5$ **y** $x^2 \equiv 1 \pmod 7$.

**Paso 2, módulo un primo.** $x^2 \equiv 1 \pmod p$ es $p \mid (x - 1)(x + 1)$, y como $p$ es primo, $x \equiv 1$ o $x \equiv -1$. Dos soluciones en cada módulo.

**Paso 3, combinar.** Cada elección (una de $2$ módulo $5$, una de $2$ módulo $7$) da una solución distinta módulo $35$: $2 \cdot 2 = 4$.

**Paso 4, listarlas.** $1, 6, 29, 34$. Comprueba $6^2 = 36 \equiv 1$. ✓ $\blacksquare$

> **Qué aprender:** el número de soluciones módulo $m_1 m_2$ es el **producto** de los de cada módulo.

## Ejemplo 4: tres cubos imposibles

**Problema.** Prueba que no existen enteros $x, y, z$ con $x^3 + y^3 + z^3 = 2021$.

**Paso 1, elegir módulo.** Probamos módulo $9$, porque ahí los cubos toman pocos valores.

**Paso 2, cubos módulo $9$.** Todo $x$ es $3k$, $3k + 1$ o $3k - 1$. $(3k)^3 = 27k^3 \equiv 0$. $(3k \pm 1)^3 = 27k^3 \pm 27k^2 + 9k \pm 1 \equiv \pm 1$. Así un cubo es $\equiv 0, 1$ o $-1$.

**Paso 3, sumas posibles.** Sumando tres valores de $\{-1, 0, 1\}$ salen $-3, \dots, 3$, es decir, restos $0, 1, 2, 3, 6, 7, 8$ módulo $9$.

**Paso 4, el lado derecho.** $2021 = 9 \cdot 224 + 5$: resto $5$. No está en la lista. $\blacksquare$

> **Qué aprender:** para cubos, prueba módulo $7$ o $9$; para cuadrados, $3, 4, 8$.

## Ejemplo 5: construir con el chino

**Problema.** Prueba que existen cinco enteros positivos consecutivos, cada uno divisible por el cuadrado de algún primo.

**Paso 1, un primo para cada uno.** Queremos $n, n + 1, \dots, n + 4$. Asigna: $4 \mid n$, $\;9 \mid n + 1$, $\;25 \mid n + 2$, $\;49 \mid n + 3$, $\;121 \mid n + 4$.

**Paso 2, como congruencias.** $n \equiv 0 \pmod 4$, $\;n \equiv -1 \pmod 9$, $\;n \equiv -2 \pmod{25}$, $\;n \equiv -3 \pmod{49}$, $\;n \equiv -4 \pmod{121}$.

**Paso 3, el teorema.** Los módulos $4, 9, 25, 49, 121$ son primos entre sí dos a dos, así que hay solución, y sumando múltiplos del producto se puede tomar positiva. $\blacksquare$

> **Qué aprender:** para probar que **existe** algo con muchas propiedades, asigna a cada propiedad un primo distinto.

## Inténtalo tú

Prueba que existen tres enteros positivos consecutivos, cada uno divisible por el cubo de algún primo.

<details><summary>Pista</summary>

Igual que el ejemplo 5, con $8$, $27$ y $125$.

</details>

## Para profundizar

- Evan Chen, [The Chinese Remainder Theorem](https://web.evanchen.cc/handouts/CRT/CRT.pdf) (en inglés).
- Apunte de OMA Foros: [otro apunte de congruencias](https://omaforos.com.ar/viewtopic.php?t=9205).
