# Valuaciones y el lema LTE

¿Cuántas veces cabe el $2$ en $48$? ¿Cuántos ceros tiene $1000!$ al final? Las dos preguntas son sobre el **exponente de un primo** en la factorización. Esta lección les pone nombre y da dos fórmulas para calcularlo sin factorizar.

## Las palabras que vamos a usar

- **Valuación** $v_p(n)$: el exponente de $p$ en la factorización de $n$; es decir, cuántas veces puedes dividir $n$ entre $p$. $48 = 2^4 \cdot 3$, así que $v_2(48) = 4$, $v_3(48) = 1$, $v_5(48) = 0$.
- **Parte entera** $\lfloor x \rfloor$: el mayor entero $\le x$. $\lfloor 3{,}7 \rfloor = 3$, $\lfloor 5 \rfloor = 5$.
- **$n!$**: $1 \cdot 2 \cdots n$.
- **Escritura en base $p$:** como en decimal, pero con potencias de $p$. En base $2$: $13 = 8 + 4 + 1 = 1101_2$. **$s_p(m)$** es la suma de esos dígitos: $s_2(13) = 3$.

**Reglas.** $v_p(ab) = v_p(a) + v_p(b)$ (los exponentes se suman al multiplicar). Y $v_p(a + b) \ge \min(v_p(a), v_p(b))$.

**Un ejemplo muy simple.** $v_2(12 \cdot 20) = v_2(12) + v_2(20) = 2 + 2 = 4$. Comprobación: $240 = 16 \cdot 15$. ✓

## Fórmula de Legendre (factoriales)

$$v_p(n!) = \left\lfloor \frac np \right\rfloor + \left\lfloor \frac n{p^2} \right\rfloor + \left\lfloor \frac n{p^3} \right\rfloor + \cdots$$

**Por qué.** $\lfloor n/p \rfloor$ cuenta los múltiplos de $p$ entre $1$ y $n$ (cada uno aporta un $p$). Los múltiplos de $p^2$ aportan uno **más**: $\lfloor n/p^2 \rfloor$. Y así.

**Un ejemplo muy simple.** $v_2(10!)$: múltiplos de $2$ hasta $10$: $5$; de $4$: $2$; de $8$: $1$. Total $5 + 2 + 1 = 8$. Comprobación: $10! = 3628800 = 2^8 \cdot 14175$. ✓

## Lema LTE ("levantar el exponente")

Sea $p$ un primo **impar** con $p \mid a - b$ y $p \nmid a$, $p \nmid b$. Entonces
$$v_p(a^n - b^n) = v_p(a - b) + v_p(n).$$
Si $n$ es impar y $p \mid a + b$: $\;v_p(a^n + b^n) = v_p(a + b) + v_p(n)$.

**Para $p = 2$**, con $a, b$ impares y $n$ **par**: $\;v_2(a^n - b^n) = v_2(a - b) + v_2(a + b) + v_2(n) - 1$.

**Un ejemplo muy simple.** $v_3(4^3 - 1)$: $3 \mid 4 - 1$, $3 \nmid 4$. LTE: $v_3(3) + v_3(3) = 2$. Comprobación: $63 = 9 \cdot 7$. ✓

## Para qué sirve y cuál es el objetivo

Las valuaciones convierten "¿divide $p^k$ a este número?" en una cuenta. El objetivo es calcular $v_p$ de expresiones grandes sin factorizarlas.

## La receta

1. Factorial → Legendre.
2. Diferencia o suma de potencias → LTE. **Revisa las hipótesis** antes de aplicarlo.
3. Productos → suma las valuaciones de cada factor.

## Cómo saber si lo hiciste bien

- En LTE: ¿$p \mid a - b$? ¿$p \nmid a$ y $p \nmid b$? ¿Usaste la fórmula de $p = 2$ si $p = 2$?
- Comprueba con un exponente chico calculado a mano.

## Ejemplo 1: ceros al final de un factorial

**Problema.** ¿En cuántos ceros termina $1000!$?

**Paso 1, traducir.** Cada cero al final es un factor $10 = 2 \cdot 5$. El número de ceros es $\min(v_2(1000!), v_5(1000!))$.

**Paso 2, cuál es menor.** Hay más múltiplos de $2$ que de $5$, así que el mínimo es $v_5$.

**Paso 3, Legendre.** $\lfloor 1000/5 \rfloor = 200$, $\;\lfloor 1000/25 \rfloor = 40$, $\;\lfloor 1000/125 \rfloor = 8$, $\;\lfloor 1000/625 \rfloor = 1$, y $\lfloor 1000/3125 \rfloor = 0$.

**Paso 4, sumar.** $200 + 40 + 8 + 1 = 249$ ceros. $\blacksquare$

> **Qué aprender:** Legendre cuenta los múltiplos de $p$, luego los de $p^2$ (que aportan uno más), y así.

## Ejemplo 2: LTE para un primo impar

**Problema.** Halla $v_3(10^{27} - 1)$.

**Paso 1, hipótesis.** $a = 10$, $b = 1$, $n = 27$. $3 \mid 10 - 1 = 9$ ✓. $3 \nmid 10$ y $3 \nmid 1$ ✓.

**Paso 2, aplicar.** $v_3(10^{27} - 1) = v_3(9) + v_3(27) = 2 + 3 = 5$. $\blacksquare$

> **Qué aprender:** antes de aplicar LTE, revisa las **hipótesis**.

## Ejemplo 3: LTE para $p = 2$

**Problema.** Halla $v_2(5^{100} - 1)$.

**Paso 1, hipótesis.** $5$ y $1$ impares, $100$ par ✓.

**Paso 2, cada término.** $v_2(5 - 1) = v_2(4) = 2$, $\;v_2(5 + 1) = v_2(6) = 1$, $\;v_2(100) = 2$.

**Paso 3, sumar.** $2 + 1 + 2 - 1 = 4$.

**Paso 4, comprobar con algo chico.** La fórmula da $v_2(5^2 - 1) = 2 + 1 + 1 - 1 = 3$, y $24 = 8 \cdot 3$. ✓ $\blacksquare$

> **Qué aprender:** con $p = 2$ aparece el término extra $v_2(a + b) - 1$.

## Ejemplo 4: de dónde sale LTE

**Problema.** Si $p$ es primo impar, $p \mid a - b$ y $p \nmid a$, prueba que $v_p(a^p - b^p) = v_p(a - b) + 1$.

**Paso 1, factorizar.** $a^p - b^p = (a - b) \cdot S$ con $S = a^{p-1} + a^{p-2}b + \cdots + b^{p-1}$ ($p$ términos). Basta ver que $v_p(S) = 1$.

**Paso 2, $p \mid S$.** Como $b \equiv a \pmod p$, cada término es $\equiv a^{p-1}$, y hay $p$ términos: $S \equiv p\,a^{p-1} \equiv 0 \pmod p$.

**Paso 3, $p^2 \nmid S$.** Como $p \mid b - a$, escribe $b = a + tp$. Módulo $p^2$, $(a + tp)^i \equiv a^i + i\,tp\,a^{i-1}$. Por qué: $(a + tp)^i$ es el producto de $i$ paréntesis $(a + tp)$. Eligiendo $a$ en todos sale $a^i$; eligiendo $tp$ en uno solo ($i$ formas) sale $i\,tp\,a^{i-1}$; eligiendo $tp$ en dos o más sale un múltiplo de $p^2$. Así el término $a^{p-1-i}b^i \equiv a^{p-1} + i\,tp\,a^{p-2}$.

**Paso 4, sumar.** $S \equiv p\,a^{p-1} + tp\,a^{p-2}(0 + 1 + \cdots + (p - 1)) = p\,a^{p-1} + tp\,a^{p-2}\frac{p(p-1)}{2}$. Como $p$ es impar, $\frac{p - 1}{2}$ es entero y el segundo término es múltiplo de $p^2$. Queda $S \equiv p\,a^{p-1} \pmod{p^2}$, que no es $0$ porque $p \nmid a$. $\blacksquare$

> **Qué aprender:** el caso $n = p$ es el corazón del lema.

## Ejemplo 5: el binomial central es par

**Problema.** Prueba que $\binom{2n}{n} = \frac{(2n)!}{n!\,n!}$ es par para todo $n \ge 1$.

**Paso 1, fórmula útil.** De Legendre se deduce $v_2(m!) = m - s_2(m)$. Por qué: escribe $m$ en base $2$. Dividir entre $2$ y quitar decimales ($\lfloor m/2 \rfloor$) es borrar la última cifra; $\lfloor m/4 \rfloor$ es borrar las dos últimas, y así. Un $1$ que está en la posición que vale $2^j$ aporta $2^{j-1}$ a $\lfloor m/2 \rfloor$, $2^{j-2}$ a $\lfloor m/4 \rfloor$, …, $1$ a $\lfloor m/2^j \rfloor$: en total $2^{j-1} + \dots + 1 = 2^j - 1$. Sumando sobre todos los unos de $m$: $\sum (2^j - 1) = m - s_2(m)$. (Compruébalo con $m = 10 = 1010_2$: $10 - 2 = 8$, igual que el $v_2(10!) = 8$ del ejemplo muy simple de Legendre. ✓)

**Paso 2, restar valuaciones.** $v_2\binom{2n}{n} = v_2((2n)!) - 2v_2(n!) = (2n - s_2(2n)) - 2(n - s_2(n)) = 2s_2(n) - s_2(2n)$.

**Paso 3, dígitos de $2n$.** Multiplicar por $2$ en base $2$ agrega un $0$ al final: $s_2(2n) = s_2(n)$.

**Paso 4, concluir.** $v_2\binom{2n}{n} = s_2(n) \ge 1$ (todo $n \ge 1$ tiene algún dígito $1$). $\blacksquare$

> **Qué aprender:** la fórmula $v_p(m!) = \frac{m - s_p(m)}{p - 1}$ convierte divisibilidad de binomiales en preguntas sobre **dígitos en base $p$**.

## Inténtalo tú

Prueba que $v_2(3^n + 1)$ vale $2$ si $n$ es impar y $1$ si $n$ es par.

<details><summary>Pista</summary>

Si $n$ es par, $3^n \equiv 1 \pmod 4$. Si $n$ es impar, $3^n \equiv 3 \pmod 8$.

</details>

## Para profundizar

- Yufei Zhao, [Lifting the Exponent](https://yufeizhao.com/olympiad/exponent_lifting.pdf) (en inglés).
- Recopilación de ecuaciones diofánticas exponenciales en [AoPS](https://aops.com/community/c6h2344755) (en inglés).
