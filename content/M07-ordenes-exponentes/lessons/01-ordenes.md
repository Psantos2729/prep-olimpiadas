# Órdenes

Si $\gcd(a, m) = 1$, el **orden** de $a$ módulo $m$, $\operatorname{ord}_m(a)$, es el menor $k \ge 1$ con $a^k \equiv 1 \pmod m$.

**El lema clave.** $a^n \equiv 1 \pmod m$ si y solo si $\operatorname{ord}_m(a) \mid n$.

(Divide $n = qd + r$ con $d$ el orden y $0 \le r < d$: $a^r \equiv 1$, y por minimalidad $r = 0$.) Consecuencias:

- $\operatorname{ord}_m(a) \mid \varphi(m)$, y para $p$ primo $\operatorname{ord}_p(a) \mid p - 1$.
- Si $a^x \equiv 1$ y $a^y \equiv 1$, el orden divide a $\gcd(x, y)$.
- Una **raíz primitiva** módulo $p$ es un $g$ de orden $p - 1$. Siempre existe, y entonces las potencias $g, g^2, \dots, g^{p-1}$ recorren todos los residuos no nulos.

## Ejemplo 1: calcular órdenes

**Problema.** Halla $\operatorname{ord}_7(2)$ y $\operatorname{ord}_7(3)$.

**Solución.** Los órdenes dividen a $6$, así que solo hay que probar $1, 2, 3, 6$. $2^3 = 8 \equiv 1$ y $2^1, 2^2 \not\equiv 1$: orden $3$. Para $3$: $3^2 = 9 \equiv 2$, $3^3 \equiv 6$, así que no es $1, 2, 3$: orden $6$. Así $3$ es raíz primitiva módulo $7$. $\blacksquare$

> **Qué aprender:** basta probar los **divisores** de $p - 1$, y para descartar órdenes menores, basta revisar $\frac{p-1}{q}$ para cada primo $q \mid p - 1$.

## Ejemplo 2: divisores primos de $a^p - 1$

**Problema.** Sea $p$ primo y $q$ un primo que divide a $a^p - 1$. Prueba que $q \mid a - 1$ o $q \equiv 1 \pmod p$.

**Solución.** Sea $d = \operatorname{ord}_q(a)$. Como $a^p \equiv 1$, $d \mid p$, así que $d = 1$ o $d = p$. Si $d = 1$, $q \mid a - 1$. Si $d = p$, como $d \mid q - 1$, $q \equiv 1 \pmod p$. $\blacksquare$

> **Qué aprender:** el orden divide a **dos números a la vez** (el exponente de la hipótesis y $q - 1$). Cruzar esas dos informaciones es todo el truco.

## Ejemplo 3: primos que dividen a $n^2 + 1$

**Problema.** Si $p$ es un primo impar con $p \mid n^2 + 1$, prueba que $p \equiv 1 \pmod 4$.

**Solución.** $n^2 \equiv -1$, así que $n^4 \equiv 1$ y $\operatorname{ord}_p(n) \mid 4$. No es $1$ ni $2$, porque $n^2 \equiv -1 \not\equiv 1$ (ya que $p > 2$). Así el orden es $4$, y $4 \mid p - 1$. $\blacksquare$

> **Qué aprender:** de $x^{2^k} \equiv -1$ sale que el orden es **exactamente** $2^{k+1}$. Es la forma estándar de controlar primos de la forma $n^{2^k} + 1$.

## Ejemplo 4: el periodo de una fracción

**Problema.** ¿Cuántas cifras tiene el periodo de $\frac17$ en decimal?

**Solución.** El periodo de $\frac1m$ (con $\gcd(m, 10) = 1$) es el menor $k$ con $m \mid 10^k - 1$, es decir $\operatorname{ord}_m(10)$. Módulo $7$: $10 \equiv 3$, y $3$ tiene orden $6$ por el ejemplo 1. Así el periodo tiene $6$ cifras: $\frac17 = 0.\overline{142857}$. $\blacksquare$

> **Qué aprender:** periodos de decimales, ciclos de potencias y "¿cuándo vuelve a $1$?" son todos **órdenes**.

## Ejemplo 5: infinitos primos de la forma $4k + 1$

**Problema.** Prueba que hay infinitos primos $p \equiv 1 \pmod 4$.

**Solución.** Si $p_1, \dots, p_k$ fueran todos, sea $N = (2p_1 \cdots p_k)^2 + 1$. $N$ es impar y mayor que $1$, así que tiene un divisor primo $p$ impar, y por el ejemplo 3, $p \equiv 1 \pmod 4$. Pero $p$ no es ningún $p_i$, porque $N \equiv 1 \pmod{p_i}$. Contradicción. $\blacksquare$

> **Qué aprender:** la prueba de Euclides funciona con cualquier familia de primos que se pueda **forzar** con un polinomio, gracias a los órdenes.

## Inténtalo tú

Si $\operatorname{ord}_m(a) = d$, prueba que $\operatorname{ord}_m(a^k) = \dfrac{d}{\gcd(d, k)}$.

<details><summary>Pista</summary>

$(a^k)^t \equiv 1$ si y solo si $d \mid kt$, si y solo si $\frac{d}{\gcd(d,k)} \mid t$.

</details>

## Para profundizar

- Evan Chen, [Orders Modulo a Prime](https://web.evanchen.cc/handouts/ORPR/ORPR.pdf) (en inglés).
- Apunte de OMA Foros: [Primos $4k+1$ y $4k+3$](https://omaforos.com.ar/viewtopic.php?t=5227).
