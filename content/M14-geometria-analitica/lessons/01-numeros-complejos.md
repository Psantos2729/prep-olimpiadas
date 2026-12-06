# Números complejos y raíces de la unidad

Todo complejo se escribe $z = r(\cos\theta + i\sin\theta) = re^{i\theta}$, con $r = |z|$. Multiplicar suma ángulos y multiplica módulos; el conjugado es $\bar z = re^{-i\theta}$ y $z\bar z = |z|^2$.

## Raíces de la unidad

Las raíces $n$-ésimas de la unidad son $1, \omega, \omega^2, \dots, \omega^{n-1}$ con $\omega = e^{2\pi i/n}$. Son los vértices de un $n$-ágono regular y cumplen:

- $x^n - 1 = (x - 1)(x - \omega)\cdots(x - \omega^{n-1})$.
- $1 + \omega^k + \omega^{2k} + \dots + \omega^{(n-1)k}$ vale $n$ si $n \mid k$ y $0$ si no.
- Si $\gcd(k, n) = 1$, entonces $\omega^k$ también genera todas las raíces.

## Ejemplo 1: el producto de las distancias

**Problema.** Prueba que $\prod_{k=1}^{n-1}(1 - \omega^k) = n$, con $\omega = e^{2\pi i/n}$.

**Solución.** Dividiendo $x^n - 1$ entre $x - 1$: $\prod_{k=1}^{n-1}(x - \omega^k) = 1 + x + \dots + x^{n-1}$. Evaluando en $x = 1$ queda $n$. $\blacksquare$

> **Qué aprender:** tomando módulos, el producto de las distancias de un vértice de un $n$-ágono regular inscrito en la circunferencia unitaria a los otros $n - 1$ vértices es $n$.

## Ejemplo 2: el coseno de 72°

**Problema.** Calcula $\cos 72^\circ$.

**Solución.** Sea $\omega = e^{2\pi i/5}$. Como $1 + \omega + \omega^2 + \omega^3 + \omega^4 = 0$ y $\omega^4 = \bar\omega$, $\omega^3 = \bar\omega^2$, tomando la parte real: $1 + 2\cos 72^\circ + 2\cos 144^\circ = 0$. Con $c = \cos 72^\circ$ y $\cos 144^\circ = 2c^2 - 1$: $4c^2 + 2c - 1 = 0$, y como $c > 0$, $c = \frac{\sqrt5 - 1}{4}$. $\blacksquare$

> **Qué aprender:** sumar raíces de la unidad y tomar partes reales da identidades trigonométricas exactas.

## Ejemplo 3: filtrar coeficientes

**Problema.** Calcula $\binom{n}{0} + \binom{n}{3} + \binom{n}{6} + \cdots$ en términos de $n$.

**Solución.** Sea $\omega = e^{2\pi i/3}$. Sumando $(1 + 1)^n + (1 + \omega)^n + (1 + \omega^2)^n$, el término $\binom nk$ aparece multiplicado por $1 + \omega^k + \omega^{2k}$, que es $3$ si $3 \mid k$ y $0$ si no. Así la suma pedida es $\frac{2^n + (1+\omega)^n + (1+\omega^2)^n}{3}$. Como $1 + \omega = e^{i\pi/3}$ y $1 + \omega^2$ es su conjugado, vale $\frac{2^n + 2\cos\frac{n\pi}{3}}{3}$. $\blacksquare$

> **Qué aprender:** para quedarte con los términos cuyo índice es múltiplo de $m$, promedia sobre las raíces $m$-ésimas.

## Ejemplo 4: un producto con cuadrados de raíces

**Problema** (guía de complejos de Jóvenes Talento). Sean $e_0, \dots, e_{n-1}$ las raíces $n$-ésimas de la unidad con $n$ impar. Prueba que $\prod_{k=0}^{n-1}(a + b\,e_k^2) = a^n + b^n$.

**Solución.** Como $n$ es impar, $\gcd(2, n) = 1$ y $e_k \mapsto e_k^2$ permuta las raíces. Entonces el producto es $\prod_k (a + b\,e_k)$. Si $b = 0$ es claro. Si no, es $b^n \prod_k \left(\frac ab + e_k\right) = (-b)^n \prod_k \left(-\frac ab - e_k\right) = (-b)^n\left(\left(-\frac ab\right)^n - 1\right)$. Con $n$ impar esto es $-b^n\left(-\frac{a^n}{b^n} - 1\right) = a^n + b^n$. $\blacksquare$

> **Qué aprender:** si un exponente es coprimo con $n$, elevar a esa potencia solo reordena las raíces.

## Ejemplo 5: una rotación

**Problema.** Sobre los lados $AB$ y $AC$ de un triángulo se construyen hacia afuera los cuadrados $ABDE$ y $ACFG$ (con $E$ y $G$ junto a $A$). Prueba que $BG = CE$ y que $BG \perp CE$.

**Solución.** Pon $A = 0$. Girar $90^\circ$ es multiplicar por $\pm i$. Con la orientación adecuada, $e = i\,b$ y $g = -i\,c$. Entonces $i(g - b) = i(-ic - b) = c - ib = -(e - c)$, o sea $e - c = -i(g - b)$. Así $e - c$ es $g - b$ girado $90^\circ$: mismo largo y perpendiculares. $\blacksquare$

> **Qué aprender:** en complejos, "girar $90^\circ$ alrededor de $p$" es $z \mapsto p + i(z - p)$. Con eso los cuadrados y triángulos equiláteros salen en una línea.

## Inténtalo tú

Sea $\omega = e^{2\pi i/7}$. Calcula $\prod_{k=1}^{6}(2 - \omega^k)$.

<details><summary>Pista</summary>

Es $\frac{x^7 - 1}{x - 1}$ evaluado en $x = 2$: $127$.

</details>

## Para profundizar

- Evan Chen, [Bashing Geometry with Complex Numbers](https://web.evanchen.cc/handouts/cmplx/en-cmplx.pdf) (en inglés).
