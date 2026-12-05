# Valuaciones y el lema LTE

La **valuación** $v_p(n)$ es el exponente de $p$ en la factorización de $n$: $v_2(48) = 4$, $v_3(48) = 1$. Cumple $v_p(ab) = v_p(a) + v_p(b)$ y $v_p(a + b) \ge \min(v_p(a), v_p(b))$.

**Fórmula de Legendre.** $v_p(n!) = \left\lfloor \frac np \right\rfloor + \left\lfloor \frac n{p^2} \right\rfloor + \left\lfloor \frac n{p^3} \right\rfloor + \cdots$

**Lema LTE ("levantar el exponente").** Sea $p$ un primo impar con $p \mid a - b$ y $p \nmid ab$. Entonces
$$v_p(a^n - b^n) = v_p(a - b) + v_p(n).$$
Si $n$ es impar y $p \mid a + b$: $v_p(a^n + b^n) = v_p(a + b) + v_p(n)$.

**Para $p = 2$**, con $a, b$ impares y $n$ **par**: $v_2(a^n - b^n) = v_2(a - b) + v_2(a + b) + v_2(n) - 1$.

## Ejemplo 1: ceros al final de un factorial

**Problema.** ¿En cuántos ceros termina $1000!$?

**Solución.** Cada cero es un factor $10 = 2 \cdot 5$, y hay más doses que cincos. Por Legendre, $v_5(1000!) = 200 + 40 + 8 + 1 = 249$. $\blacksquare$

> **Qué aprender:** el número de ceros es $\min(v_2, v_5) = v_5$. Legendre cuenta los múltiplos de $p$, luego los de $p^2$ (que aportan uno más), y así.

## Ejemplo 2: LTE para un primo impar

**Problema.** Halla $v_3(10^{27} - 1)$.

**Solución.** $3 \mid 10 - 1 = 9$ y $3 \nmid 10$. Por LTE, $v_3(10^{27} - 1) = v_3(9) + v_3(27) = 2 + 3 = 5$. $\blacksquare$

> **Qué aprender:** antes de aplicar LTE, revisa las **dos hipótesis**: $p \mid a - b$ y $p \nmid a, b$.

## Ejemplo 3: LTE para $p = 2$

**Problema.** Halla $v_2(5^{100} - 1)$.

**Solución.** $5$ y $1$ son impares y $100$ es par: $v_2(5^{100} - 1) = v_2(4) + v_2(6) + v_2(100) - 1 = 2 + 1 + 2 - 1 = 4$. $\blacksquare$

> **Qué aprender:** con $p = 2$ aparece el término extra $v_2(a + b) - 1$. Si $n$ es impar, en cambio, $v_2(a^n - b^n) = v_2(a - b)$.

## Ejemplo 4: de dónde sale LTE

**Problema.** Si $p$ es primo impar, $p \mid a - b$ y $p \nmid a$, prueba que $v_p(a^p - b^p) = v_p(a - b) + 1$.

**Solución.** $a^p - b^p = (a - b)S$ con $S = a^{p-1} + a^{p-2}b + \cdots + b^{p-1}$. Como $b \equiv a \pmod p$, $S \equiv p\,a^{p-1} \equiv 0 \pmod p$. Para ver que $p^2 \nmid S$, escribe $b = a + tp$: cada término $a^{p-1-i}b^i \equiv a^{p-1} + i\,t\,p\,a^{p-2} \pmod{p^2}$, y sumando, $S \equiv p\,a^{p-1} + t\,p\,a^{p-2}\frac{p(p-1)}{2} \equiv p\,a^{p-1} \pmod{p^2}$, que no es $0$ módulo $p^2$. $\blacksquare$

> **Qué aprender:** el caso $n = p$ es el corazón del lema. El caso $p \nmid n$ es más fácil ($S \equiv n a^{n-1} \not\equiv 0$), y juntándolos sale el lema general.

## Ejemplo 5: el binomial central es par

**Problema.** Prueba que $\binom{2n}{n}$ es par para todo $n \ge 1$.

**Solución.** Por Legendre se puede probar que $v_2(m!) = m - s_2(m)$, donde $s_2(m)$ es la suma de los dígitos binarios de $m$. Entonces
$$v_2\binom{2n}{n} = (2n - s_2(2n)) - 2(n - s_2(n)) = 2s_2(n) - s_2(2n) = s_2(n) \ge 1,$$
porque $2n$ tiene los mismos dígitos binarios que $n$ con un $0$ al final. $\blacksquare$

> **Qué aprender:** la fórmula $v_p(m!) = \frac{m - s_p(m)}{p - 1}$ convierte preguntas de divisibilidad de binomiales en preguntas sobre **dígitos en base $p$**.

## Inténtalo tú

Prueba que $v_2(3^n + 1)$ vale $2$ si $n$ es impar y $1$ si $n$ es par.

<details><summary>Pista</summary>

Si $n$ es par, $3^n \equiv 1 \pmod 4$. Si $n$ es impar, $3^n \equiv 3 \pmod 8$.

</details>

## Para profundizar

- Yufei Zhao, [Lifting the Exponent](https://yufeizhao.com/olympiad/exponent_lifting.pdf) (en inglés).
- Recopilación de ecuaciones diofánticas exponenciales en [AoPS](https://aops.com/community/c6h2344755) (en inglés).
