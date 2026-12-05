# El teorema chino del resto y las ecuaciones con congruencias

**Teorema chino del resto.** Si $m_1, \dots, m_k$ son primos entre sí dos a dos, el sistema
$$x \equiv a_1 \pmod{m_1}, \quad \dots, \quad x \equiv a_k \pmod{m_k}$$
tiene solución, y es única módulo $m_1 m_2 \cdots m_k$.

Dos usos:

- **Calcular:** partir un módulo grande en primos (o potencias de primos), resolver en cada uno y juntar.
- **Construir:** probar que **existe** un número con varias propiedades a la vez, una por cada módulo.

Para resolver $ax \equiv b \pmod m$ con $\gcd(a, m) = 1$, multiplica por el **inverso** de $a$, que sale de Bézout.

## Ejemplo 1: resolver un sistema

**Problema.** Halla el menor entero positivo $x$ con $x \equiv 1 \pmod 2$, $x \equiv 2 \pmod 3$ y $x \equiv 3 \pmod 5$.

**Solución.** De la última, $x = 3 + 5t$. En la segunda: $3 + 5t \equiv 2t \equiv 2 \pmod 3$, así que $t \equiv 1$ y $x = 8 + 15s$. En la primera: $8 + 15s \equiv s \equiv 1 \pmod 2$, así que $x = 23 + 30u$. El menor es $23$. $\blacksquare$

> **Qué aprender:** se resuelve **una congruencia a la vez**, sustituyendo la forma general en la siguiente.

## Ejemplo 2: el inverso

**Problema.** Resuelve $7x \equiv 3 \pmod{31}$.

**Solución.** $7 \cdot 9 = 63 = 2 \cdot 31 + 1$, así que $9$ es el inverso de $7$. Multiplicando por $9$: $x \equiv 27 \pmod{31}$. Comprobación: $7 \cdot 27 = 189 = 6 \cdot 31 + 3$. ✓ $\blacksquare$

> **Qué aprender:** si $\gcd(a, m) = 1$, la ecuación $ax \equiv b$ tiene **exactamente una** solución módulo $m$.

## Ejemplo 3: contar soluciones con el chino

**Problema.** ¿Cuántos $x \in \{0, 1, \dots, 34\}$ cumplen $x^2 \equiv 1 \pmod{35}$?

**Solución.** Por el teorema chino, $x^2 \equiv 1 \pmod{35}$ equivale a $x^2 \equiv 1 \pmod 5$ y $x^2 \equiv 1 \pmod 7$. Módulo un primo $p$, $p \mid (x-1)(x+1)$ da $x \equiv \pm 1$: dos soluciones en cada uno. Cada pareja de elecciones da una solución distinta módulo $35$: hay $2 \cdot 2 = 4$ ($1, 6, 29, 34$). $\blacksquare$

> **Qué aprender:** el número de soluciones módulo $m_1 m_2$ es el **producto** de los números de soluciones módulo cada uno.

## Ejemplo 4: tres cubos imposibles

**Problema.** Prueba que no existen enteros $x, y, z$ con $x^3 + y^3 + z^3 = 2021$.

**Solución.** Módulo $9$, los cubos solo valen $0, 1$ o $-1$: si $x = 3k$, $x^3 \equiv 0$; si $x = 3k \pm 1$, $x^3 = 27k^3 \pm 27k^2 + 9k \pm 1 \equiv \pm 1$. La suma de tres cubos está entre $-3$ y $3$ módulo $9$, es decir, en $\{0, 1, 2, 3, 6, 7, 8\}$. Pero $2021 = 9 \cdot 224 + 5 \equiv 5$. $\blacksquare$

> **Qué aprender:** para cuadrados prueba módulo $3, 4, 8$; para cubos, módulo $7$ o $9$; para cuartas potencias, módulo $16$. Son los módulos donde la potencia toma **pocos valores**.

## Ejemplo 5: construir con el chino

**Problema.** Prueba que existen cinco enteros positivos consecutivos, cada uno divisible por el cuadrado de algún primo.

**Solución.** Pide $n \equiv 0 \pmod{4}$, $n + 1 \equiv 0 \pmod{9}$, $n + 2 \equiv 0 \pmod{25}$, $n + 3 \equiv 0 \pmod{49}$, $n + 4 \equiv 0 \pmod{121}$. Los módulos son primos entre sí, así que por el teorema chino hay un $n$ positivo que cumple todo. $\blacksquare$

> **Qué aprender:** para probar que **existe** algo con muchas propiedades, asigna a cada propiedad un primo distinto y deja que el teorema chino las junte.

## Inténtalo tú

Prueba que existen tres enteros positivos consecutivos, cada uno divisible por el cubo de algún primo.

<details><summary>Pista</summary>

Igual que el ejemplo 5, con $8$, $27$ y $125$.

</details>

## Para profundizar

- Evan Chen, [The Chinese Remainder Theorem](https://web.evanchen.cc/handouts/CRT/CRT.pdf) (en inglés).
- Apunte de OMA Foros: [otro apunte de congruencias](https://omaforos.com.ar/viewtopic.php?t=9205).
