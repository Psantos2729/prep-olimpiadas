# Las fórmulas de Vieta

Si $P(x) = x^3 + a x^2 + b x + c$ tiene raíces $r, s, t$ (contando repeticiones, quizá complejas), entonces $P(x) = (x - r)(x - s)(x - t)$, y comparando coeficientes:
$$r + s + t = -a, \qquad rs + st + tr = b, \qquad rst = -c.$$
En general, para un polinomio mónico de grado $n$, las sumas de productos de las raíces de a $1, 2, \dots, n$ son los coeficientes con signos alternados.

## Para qué sirve

Cualquier expresión **simétrica** en las raíces (que no cambia si las permutas) se puede escribir con $e_1 = r+s+t$, $e_2 = rs+st+tr$ y $e_3 = rst$, sin calcular las raíces.

## Ejemplo 1: suma de cuadrados

**Problema.** Sean $r, s, t$ las raíces de $x^3 - 2x^2 - 3x + 5$. Calcula $r^2 + s^2 + t^2$.

**Solución.** Por Vieta, $e_1 = 2$, $e_2 = -3$. Y $r^2 + s^2 + t^2 = e_1^2 - 2e_2 = 4 + 6 = 10$. $\blacksquare$

> **Qué aprender:** la identidad $(r+s+t)^2 = \sum r^2 + 2\sum rs$ es la primera que hay que tener a mano.

## Ejemplo 2: suma de inversos

**Problema.** Con las mismas raíces, calcula $\frac1r + \frac1s + \frac1t$.

**Solución.** Sumando fracciones, $\frac1r + \frac1s + \frac1t = \frac{st + rt + rs}{rst} = \frac{e_2}{e_3} = \frac{-3}{-5} = \frac35$. $\blacksquare$

> **Qué aprender:** común denominador y listo. Otra vía: $\frac1r, \frac1s, \frac1t$ son raíces del polinomio "al revés" $5x^3 - 3x^2 - 2x + 1$.

## Ejemplo 3: sumas de potencias (Newton)

**Problema.** Con las mismas raíces, calcula $r^3 + s^3 + t^3$.

**Solución.** Cada raíz cumple $r^3 = 2r^2 + 3r - 5$. Sumando las tres,
$$\sum r^3 = 2\sum r^2 + 3\sum r - 15 = 2 \cdot 10 + 3 \cdot 2 - 15 = 11. \;\blacksquare$$

> **Qué aprender:** **usa la ecuación** que cumple cada raíz para bajar potencias. Así se calcula cualquier $\sum r^k$ a partir de las anteriores (identidades de Newton).

## Ejemplo 4: un sistema simétrico

**Problema.** Resuelve en los complejos: $x + y + z = 3$, $\;xy + yz + zx = 3$, $\;xyz = 1$.

**Solución.** Por Vieta, $x, y, z$ son las raíces de $t^3 - 3t^2 + 3t - 1 = (t - 1)^3$. La única solución es $x = y = z = 1$. $\blacksquare$

> **Qué aprender:** un sistema con $e_1, e_2, e_3$ dados **es** un polinomio. Al revés también: si conoces las raíces, conoces los coeficientes.

## Ejemplo 5: un polinomio con raíces transformadas

**Problema.** Sean $\alpha, \beta$ las raíces de $x^2 - 3x + 1$. Halla un polinomio mónico cuyas raíces sean $\alpha^2$ y $\beta^2$.

**Solución.** $\alpha^2 + \beta^2 = (\alpha+\beta)^2 - 2\alpha\beta = 9 - 2 = 7$ y $\alpha^2 \beta^2 = 1$. El polinomio es $x^2 - 7x + 1$. $\blacksquare$

> **Qué aprender:** para armar un polinomio con raíces nuevas, calcula su suma y su producto (y en grado $3$, también $e_2$).

## Ejemplo 6: Vieta y desigualdades

**Problema.** Las tres raíces de $x^3 - a x^2 + b x - 1$ son reales positivas. Prueba que $a \ge 3$ y $b \ge 3$.

**Solución.** Sean $r, s, t > 0$ las raíces: $r + s + t = a$, $rs + st + tr = b$ y $rst = 1$. Por AM-GM, $a \ge 3\sqrt[3]{rst} = 3$ y $b \ge 3\sqrt[3]{(rs)(st)(tr)} = 3\sqrt[3]{(rst)^2} = 3$. $\blacksquare$

> **Qué aprender:** Vieta traduce coeficientes a sumas y productos de raíces, y ahí entra todo lo de M02.

## Inténtalo tú

Sean $r, s, t$ las raíces de $x^3 - x - 1$. Calcula $r^5 + s^5 + t^5$.

<details><summary>Pista</summary>

Calcula en orden $p_1, p_2, p_3, p_4, p_5$ (con $p_k = r^k + s^k + t^k$) usando que $r^{k+3} = r^{k+1} + r^k$.

</details>

## Para profundizar

- Apunte de OMA Foros: [Apunte de álgebra OMA](https://omaforos.com.ar/viewtopic.php?t=542).
- Yufei Zhao, [Polynomials](https://yufeizhao.com/olympiad/imo2008/zhao-polynomials.pdf) (en inglés).
