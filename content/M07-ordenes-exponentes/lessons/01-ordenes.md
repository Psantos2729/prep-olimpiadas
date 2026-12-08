# Órdenes

Las potencias módulo $m$ se repiten en ciclos. Por ejemplo, módulo $7$: $2^1 \equiv 2$, $2^2 \equiv 4$, $2^3 = 8 \equiv 1$, $2^4 \equiv 2$, … el ciclo tiene largo $3$. Ese largo se llama **orden**, y saber cuánto mide resuelve muchos problemas.

## Las palabras que vamos a usar

- **Orden** de $a$ módulo $m$, se escribe $\operatorname{ord}_m(a)$: el **menor** $k \ge 1$ con $a^k \equiv 1 \pmod m$. Solo tiene sentido si $\gcd(a, m) = 1$.
- **Ciclo de potencias:** la lista $a^1, a^2, a^3, \dots$ reducida módulo $m$. Vuelve a empezar justo después de llegar a $1$.
- **Raíz primitiva** módulo $p$: un $g$ cuyo orden es $p - 1$, el más grande posible. Sus potencias $g, g^2, \dots, g^{p-1}$ recorren **todos** los restos $1, \dots, p - 1$.
- **Periodo** de un decimal: cuántas cifras se repiten. $\frac13 = 0{,}333\ldots$ tiene periodo $1$.

**Un ejemplo muy simple.** $\operatorname{ord}_5(2)$: $2^1 = 2$, $2^2 = 4$, $2^3 = 8 \equiv 3$, $2^4 = 16 \equiv 1$. El primer $1$ aparece en el exponente $4$, así que el orden es $4$. Como $4 = 5 - 1$, $2$ es raíz primitiva módulo $5$.

## El lema clave

$$a^n \equiv 1 \pmod m \quad\text{si y solo si}\quad \operatorname{ord}_m(a) \mid n.$$

**Por qué.** Sea $d$ el orden. Divide $n = qd + r$ con $0 \le r < d$. Entonces $a^n = (a^d)^q \cdot a^r \equiv a^r$. Si $a^n \equiv 1$, entonces $a^r \equiv 1$ con $r < d$, y como $d$ era el **menor** exponente positivo que da $1$, tiene que ser $r = 0$: $d \mid n$.

**Un ejemplo muy simple.** Como $\operatorname{ord}_7(2) = 3$: $2^{30} \equiv 1 \pmod 7$ (porque $3 \mid 30$), pero $2^{31} \not\equiv 1$.

**Consecuencias.**
- Por Fermat, $a^{p-1} \equiv 1$, así que $\operatorname{ord}_p(a) \mid p - 1$. (En general, $\operatorname{ord}_m(a) \mid \varphi(m)$.)
- Si $a^x \equiv 1$ y $a^y \equiv 1$, el orden divide a $x$ y a $y$, así que divide a $\gcd(x, y)$.

## Para qué sirve y cuál es el objetivo

El orden divide a **todo exponente que dé $1$**. El objetivo típico es encontrar **dos** números que el orden tiene que dividir (el exponente del problema y $p - 1$) y cruzar esa información.

## La receta

1. Del enunciado, saca una congruencia $a^n \equiv 1 \pmod p$. Llama $d$ al orden.
2. Escribe: $d \mid n$ y $d \mid p - 1$.
3. Lista los valores posibles de $d$ y descarta los que no sirven.
4. Concluye algo sobre $p$ (por ejemplo, $p \equiv 1 \pmod d$).

## Cómo saber si lo hiciste bien

- ¿Comprobaste que $\gcd(a, p) = 1$ antes de hablar de orden?
- ¿Descartaste los órdenes chicos con una razón concreta?

## Ejemplo 1: calcular órdenes

**Problema.** Halla $\operatorname{ord}_7(2)$ y $\operatorname{ord}_7(3)$.

**Paso 1, candidatos.** El orden divide a $7 - 1 = 6$: solo puede ser $1, 2, 3$ o $6$.

**Paso 2, para $2$.** $2^1 = 2$, $2^2 = 4$, $2^3 = 8 \equiv 1$. Orden $3$.

**Paso 3, para $3$.** $3^1 = 3$, $3^2 = 9 \equiv 2$, $3^3 \equiv 2 \cdot 3 = 6$. Ninguno es $1$, así que el orden no es $1, 2, 3$: es $6$.

**Paso 4, conclusión.** $3$ es raíz primitiva módulo $7$. $\blacksquare$

> **Qué aprender:** basta probar los **divisores** de $p - 1$.

## Ejemplo 2: divisores primos de $a^p - 1$

**Problema.** Sea $p$ primo y $q$ un primo que divide a $a^p - 1$. Prueba que $q \mid a - 1$ o $q \equiv 1 \pmod p$.

**Paso 1, congruencia.** $q \mid a^p - 1$ significa $a^p \equiv 1 \pmod q$. (Así $q \nmid a$.) Sea $d = \operatorname{ord}_q(a)$.

**Paso 2, primera información.** Por el lema, $d \mid p$. Como $p$ es primo, $d = 1$ o $d = p$.

**Paso 3, caso $d = 1$.** $a^1 \equiv 1 \pmod q$: $q \mid a - 1$.

**Paso 4, caso $d = p$.** Por Fermat, $d \mid q - 1$, así que $p \mid q - 1$: $q \equiv 1 \pmod p$. $\blacksquare$

> **Qué aprender:** el orden divide a **dos números a la vez**; cruzar esas dos informaciones es todo el truco.

## Ejemplo 3: primos que dividen a $n^2 + 1$

**Problema.** Si $p$ es un primo impar con $p \mid n^2 + 1$, prueba que $p \equiv 1 \pmod 4$.

**Paso 1, congruencia.** $n^2 \equiv -1 \pmod p$. Elevando al cuadrado: $n^4 \equiv 1$.

**Paso 2, candidatos.** $d = \operatorname{ord}_p(n)$ divide a $4$: es $1$, $2$ o $4$.

**Paso 3, descartar.** Si $d$ fuera $1$ o $2$, tendríamos $n^2 \equiv 1$. Pero $n^2 \equiv -1$, y $1 \not\equiv -1$ porque $p > 2$. Así $d = 4$.

**Paso 4, Fermat.** $d \mid p - 1$: $4 \mid p - 1$, o sea $p \equiv 1 \pmod 4$. $\blacksquare$

> **Qué aprender:** de $x^2 \equiv -1$ sale que el orden es **exactamente** $4$.

## Ejemplo 4: el periodo de una fracción

**Problema.** ¿Cuántas cifras tiene el periodo de $\frac17$ en decimal?

**Paso 1, traducir.** El periodo de $\frac1m$ (con $\gcd(m, 10) = 1$) es el menor $k$ con $m \mid 10^k - 1$. Ejemplo: $\frac13$ tiene periodo $1$ porque $3 \mid 9$. Así el periodo es $\operatorname{ord}_m(10)$.

**Paso 2, reducir.** Módulo $7$, $10 \equiv 3$, así que buscamos $\operatorname{ord}_7(3)$.

**Paso 3, usar el ejemplo 1.** Su paso 3 ya lo calculó: $3^1 \equiv 3$, $3^2 \equiv 2$, $3^3 \equiv 6$, ninguno es $1$, así que $\operatorname{ord}_7(3) = 6$.

**Paso 4, comprobar.** $\frac17 = 0{,}\overline{142857}$: $6$ cifras. ✓ $\blacksquare$

> **Qué aprender:** periodos de decimales y "¿cuándo vuelve a $1$?" son **órdenes**.

## Ejemplo 5: infinitos primos de la forma $4k + 1$

**Problema.** Prueba que hay infinitos primos $p \equiv 1 \pmod 4$.

**Paso 1, suponer lo contrario.** Sean $p_1, \dots, p_k$ todos los primos $\equiv 1 \pmod 4$.

**Paso 2, construir.** $N = (2p_1 \cdots p_k)^2 + 1$. Es impar (un par al cuadrado más $1$) y mayor que $1$, así que tiene un factor primo impar $p$.

**Paso 3, ejemplo 3.** $p$ es un primo impar que divide a $n^2 + 1$ con $n = 2p_1 \cdots p_k$. El ejemplo 3 probó que todo primo impar que divide a un número de la forma $n^2 + 1$ cumple $p \equiv 1 \pmod 4$ (porque el orden de $n$ módulo $p$ es $4$ y divide a $p - 1$).

**Paso 4, contradicción.** Dividir $N$ entre cualquier $p_i$ deja resto $1$, así que $p$ no es ningún $p_i$. Pero la lista tenía todos. $\blacksquare$

> **Qué aprender:** la prueba de Euclides funciona con familias de primos que un polinomio puede **forzar**.

## Inténtalo tú

Si $\operatorname{ord}_m(a) = d$, prueba que $\operatorname{ord}_m(a^k) = \dfrac{d}{\gcd(d, k)}$.

<details><summary>Pista</summary>

$(a^k)^t \equiv 1$ si y solo si $d \mid kt$, si y solo si $\frac{d}{\gcd(d,k)} \mid t$.

</details>

## Para profundizar

- Evan Chen, [Orders Modulo a Prime](https://web.evanchen.cc/handouts/ORPR/ORPR.pdf) (en inglés).
- Apunte de OMA Foros: [Primos $4k+1$ y $4k+3$](https://omaforos.com.ar/viewtopic.php?t=5227).
