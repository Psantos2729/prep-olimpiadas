# Las fórmulas de Vieta

Muchas veces no puedes calcular las raíces de un polinomio, pero sí puedes calcular su **suma** o su **producto** sin conocerlas. Eso es lo que dan las fórmulas de Vieta.

## Las palabras que vamos a usar

- **Mónico:** un polinomio cuyo coeficiente principal es $1$, como $x^3 + ax^2 + bx + c$.
- **Raíces contando repeticiones:** $(x - 2)^2$ tiene la raíz $2$ "dos veces". Un polinomio de grado $n$ tiene exactamente $n$ raíces así contadas, si se permiten complejas.
- **Expresión simétrica** en $r, s, t$: una que **no cambia** si intercambias las raíces. $r + s + t$ y $r^2 + s^2 + t^2$ lo son; $r - s$ no.
- **$e_1, e_2, e_3$** (sumas simétricas elementales): $e_1 = r + s + t$, $\;e_2 = rs + st + tr$ (todos los productos de dos), $\;e_3 = rst$.
- **$p_k$:** la suma de potencias $r^k + s^k + t^k$.

## El enunciado

Si $P(x) = x^3 + a x^2 + b x + c$ tiene raíces $r, s, t$, entonces $P(x) = (x - r)(x - s)(x - t)$. Desarrollando el lado derecho,
$$(x - r)(x - s)(x - t) = x^3 - (r + s + t)x^2 + (rs + st + tr)x - rst,$$
y comparando coeficientes:
$$r + s + t = -a, \qquad rs + st + tr = b, \qquad rst = -c.$$
Los signos se **alternan**: $-, +, -$. Para grado $2$, $x^2 + bx + c$ con raíces $r, s$: $\;r + s = -b$, $rs = c$.

**Un ejemplo muy simple.** $x^2 - 5x + 6$ tiene raíces $2$ y $3$. Vieta dice suma $= 5$ y producto $= 6$: en efecto $2 + 3 = 5$ y $2 \cdot 3 = 6$. ✓

## Para qué sirve y cuál es el objetivo

**Toda** expresión simétrica en las raíces se puede escribir con $e_1, e_2, e_3$. El objetivo es reescribir lo que te piden usando solo esas tres cantidades, que Vieta te da gratis a partir de los coeficientes.

## La receta

1. Lee $e_1, e_2, e_3$ de los coeficientes (¡cuidado con los signos y con que sea mónico!).
2. Reescribe lo pedido con $e_1, e_2, e_3$. Identidades útiles: $\sum r^2 = e_1^2 - 2e_2$ y $\sum \frac1r = \frac{e_2}{e_3}$.
3. Para potencias altas, usa que cada raíz **cumple la ecuación** del polinomio.
4. Sustituye y calcula.

## Cómo saber si lo hiciste bien

- ¿El polinomio era mónico? Si no, divide todo entre el coeficiente principal primero.
- ¿Los signos alternan bien ($-a$, $+b$, $-c$)?
- Prueba tus identidades con un polinomio de raíces conocidas, como $(x-1)(x-2)(x-3)$.

## Ejemplo 1: suma de cuadrados

**Problema.** Sean $r, s, t$ las raíces de $x^3 - 2x^2 - 3x + 5$. Calcula $r^2 + s^2 + t^2$.

**Paso 1, leer Vieta.** $a = -2$, $b = -3$, $c = 5$. Así $e_1 = -a = 2$, $\;e_2 = b = -3$, $\;e_3 = -c = -5$.

**Paso 2, identidad.** $(r + s + t)^2 = r^2 + s^2 + t^2 + 2(rs + st + tr)$. Despejando: $r^2 + s^2 + t^2 = e_1^2 - 2e_2$.

**Paso 3, sustituir.** $2^2 - 2(-3) = 4 + 6 = 10$. $\blacksquare$

> **Qué aprender:** $(r+s+t)^2 = \sum r^2 + 2\sum rs$ es la primera identidad que hay que tener a mano.

## Ejemplo 2: suma de inversos

**Problema.** Con las mismas raíces, calcula $\frac1r + \frac1s + \frac1t$.

**Paso 1, común denominador.** $\frac1r + \frac1s + \frac1t = \frac{st + rt + rs}{rst}$.

**Paso 2, reconocer.** Arriba está $e_2$ y abajo $e_3$.

**Paso 3, sustituir.** $\frac{-3}{-5} = \frac35$. $\blacksquare$

> **Qué aprender:** común denominador y listo.

## Ejemplo 3: sumas de potencias (Newton)

**Problema.** Con las mismas raíces, calcula $r^3 + s^3 + t^3$.

**Paso 1, la ecuación de cada raíz.** $r$ es raíz, así que $r^3 - 2r^2 - 3r + 5 = 0$, o sea $r^3 = 2r^2 + 3r - 5$. Lo mismo para $s$ y $t$.

**Paso 2, sumar las tres.** $r^3 + s^3 + t^3 = 2(r^2 + s^2 + t^2) + 3(r + s + t) - 3 \cdot 5$. (El $-5$ aparece tres veces.)

**Paso 3, sustituir lo que ya sabemos.** Del ejemplo 1 (mismas raíces): $\sum r^2 = 10$ (su paso 3) y $\sum r = e_1 = 2$ (su paso 1): $\;2 \cdot 10 + 3 \cdot 2 - 15 = 11$. $\blacksquare$

> **Qué aprender:** **usa la ecuación** que cumple cada raíz para bajar potencias.

## Ejemplo 4: un sistema simétrico

**Problema.** Resuelve en los complejos: $x + y + z = 3$, $\;xy + yz + zx = 3$, $\;xyz = 1$.

**Paso 1, reconocer.** Son $e_1 = 3$, $e_2 = 3$, $e_3 = 1$ de las "raíces" $x, y, z$.

**Paso 2, Vieta al revés.** $x, y, z$ son las raíces de $t^3 - e_1 t^2 + e_2 t - e_3 = t^3 - 3t^2 + 3t - 1$.

**Paso 3, factorizar.** $t^3 - 3t^2 + 3t - 1 = (t - 1)^3$ (es el binomio al cubo). Su única raíz es $1$, triple.

**Paso 4, conclusión.** $x = y = z = 1$. $\blacksquare$

> **Qué aprender:** un sistema con $e_1, e_2, e_3$ dados **es** un polinomio.

## Ejemplo 5: un polinomio con raíces transformadas

**Problema.** Sean $\alpha, \beta$ las raíces de $x^2 - 3x + 1$. Halla un polinomio mónico cuyas raíces sean $\alpha^2$ y $\beta^2$.

**Paso 1, Vieta del original.** $\alpha + \beta = 3$, $\;\alpha\beta = 1$.

**Paso 2, qué necesitamos.** Un mónico de grado $2$ con raíces $u, v$ es $x^2 - (u + v)x + uv$. Necesitamos la suma y el producto de $\alpha^2, \beta^2$.

**Paso 3, suma.** $\alpha^2 + \beta^2 = (\alpha + \beta)^2 - 2\alpha\beta = 9 - 2 = 7$.

**Paso 4, producto.** $\alpha^2\beta^2 = (\alpha\beta)^2 = 1$.

**Paso 5, armar.** $x^2 - 7x + 1$. $\blacksquare$

> **Qué aprender:** para armar un polinomio con raíces nuevas, calcula su suma y su producto.

## Ejemplo 6: Vieta y desigualdades

**Problema.** Las tres raíces de $x^3 - a x^2 + b x - 1$ son reales positivas. Prueba que $a \ge 3$ y $b \ge 3$.

**Paso 1, Vieta.** Raíces $r, s, t > 0$: $r + s + t = a$, $\;rs + st + tr = b$, $\;rst = 1$.

**Paso 2, AM-GM para $a$.** $\frac{r + s + t}{3} \ge \sqrt[3]{rst} = 1$, así que $a \ge 3$.

**Paso 3, AM-GM para $b$.** Con los tres números $rs, st, tr$: $\frac{rs + st + tr}{3} \ge \sqrt[3]{rs \cdot st \cdot tr} = \sqrt[3]{(rst)^2} = 1$, así que $b \ge 3$. $\blacksquare$

> **Qué aprender:** Vieta traduce coeficientes a sumas y productos de raíces, y ahí entra todo lo de M02.

## Inténtalo tú

Sean $r, s, t$ las raíces de $x^3 - x - 1$. Calcula $r^5 + s^5 + t^5$.

<details><summary>Pista</summary>

Calcula en orden $p_1, p_2, p_3, p_4, p_5$ (con $p_k = r^k + s^k + t^k$) usando que $r^{k+3} = r^{k+1} + r^k$. Esa igualdad sale de la ecuación: $r^3 - r - 1 = 0$ da $r^3 = r + 1$, y multiplicando por $r^k$ queda $r^{k+3} = r^{k+1} + r^k$ (igual para $s$ y $t$). Para empezar: $p_1 = 0$ y $p_2 = p_1^2 - 2e_2 = 2$ (como en el ejemplo 1), y $p_3 = p_1 + 3 = 3$ (como en el ejemplo 3).

</details>

## Para profundizar

- Apunte de OMA Foros: [Apunte de álgebra OMA](https://omaforos.com.ar/viewtopic.php?t=542).
- Yufei Zhao, [Polynomials](https://yufeizhao.com/olympiad/imo2008/zhao-polynomials.pdf) (en inglés).
