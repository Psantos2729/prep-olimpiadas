# Schur y sumas de cuadrados (SOS)

AM-GM y Cauchy tienen la igualdad con todas las variables iguales. Hay desigualdades que **también** tienen igualdad en otro punto, como $(1, 1, 0)$, y para esas hacen falta otras herramientas.

**Desigualdad de Schur** ($t = 1$). Para $a, b, c \ge 0$:
$$a(a - b)(a - c) + b(b - a)(b - c) + c(c - a)(c - b) \ge 0.$$
Desarrollada: $a^3 + b^3 + c^3 + 3abc \ge ab(a + b) + bc(b + c) + ca(c + a)$. Igualdad en $a = b = c$ y en $(t, t, 0)$.

**Forma con $p, q, r$.** Si $p = a + b + c$, $q = ab + bc + ca$, $r = abc$, Schur es $p^3 - 4pq + 9r \ge 0$.

## Ejemplo 1: la prueba de Schur

**Problema.** Prueba la desigualdad de Schur.

**Solución.** Es simétrica, así que sin pérdida de generalidad $a \ge b \ge c \ge 0$. El tercer término $c(c - a)(c - b)$ es producto de $c \ge 0$ y dos factores $\le 0$: es $\ge 0$. Los dos primeros suman
$$(a - b)\big[a(a - c) - b(b - c)\big] \ge 0,$$
porque $a - b \ge 0$ y $a \ge b$, $a - c \ge b - c \ge 0$. $\blacksquare$

> **Qué aprender:** **ordenar** las variables y agrupar los términos que tienen un factor común es la forma estándar de atacar expresiones cíclicas.

## Ejemplo 2: Schur con la suma fija

**Problema.** Sean $a, b, c \ge 0$ con $a + b + c = 3$. Prueba que $4(ab + bc + ca) \le 9 + 3abc$.

**Solución.** Con $p = 3$, Schur dice $27 - 12q + 9r \ge 0$, es decir $4q \le 9 + 3r$. $\blacksquare$ Igualdad en $(1, 1, 1)$ y en $(\frac32, \frac32, 0)$.

> **Qué aprender:** escribe todo en $p, q, r$. Con $p$ fijo, Schur da una cota **superior** de $q$ que mejora cuando $r$ es chico.

## Ejemplo 3: la identidad de las tres potencias

**Problema.** Prueba que $a^3 + b^3 + c^3 - 3abc = \dfrac{a + b + c}{2}\left[(a - b)^2 + (b - c)^2 + (c - a)^2\right]$ y deduce que es $\ge 0$ si $a + b + c \ge 0$.

**Solución.** Desarrollando el producto se comprueba $a^3 + b^3 + c^3 - 3abc = (a + b + c)(a^2 + b^2 + c^2 - ab - bc - ca)$, y $a^2 + b^2 + c^2 - ab - bc - ca = \frac12 \sum (a - b)^2$. $\blacksquare$

> **Qué aprender:** el método **SOS** escribe la diferencia como $\sum S_c\,(a - b)^2$. Si todos los coeficientes $S$ son $\ge 0$, terminaste.

## Ejemplo 4: el triángulo de Schur

**Problema.** Sean $a, b, c \ge 0$. Prueba que $(a + b - c)(b + c - a)(c + a - b) \le abc$.

**Solución.** Desarrollando los dos lados se obtiene
$$abc - (a + b - c)(b + c - a)(c + a - b) = a(a - b)(a - c) + b(b - a)(b - c) + c(c - a)(c - b),$$
que es $\ge 0$ por Schur. $\blacksquare$

> **Qué aprender:** muchas desigualdades de grado $3$ con igualdad en $a = b = c$ **son Schur disfrazada**. Pásalas a la forma desarrollada y compara.

## Ejemplo 5: SOS por parejas

**Problema.** Sean $a, b, c \ge 0$. Prueba que $2(a^3 + b^3 + c^3) \ge ab(a + b) + bc(b + c) + ca(c + a)$.

**Solución.** Para cada pareja, $a^3 + b^3 - a^2b - ab^2 = (a + b)(a - b)^2 \ge 0$. Sumando las tres parejas sale lo pedido. $\blacksquare$

> **Qué aprender:** cuando la desigualdad es suma de desigualdades de **dos variables**, pruébalas por separado. Compara con Schur: aquí no hace falta el término $3abc$, pero a cambio el lado izquierdo es el doble.

## Inténtalo tú

Prueba Schur con $t = 2$: para $a, b, c \ge 0$, $\;a^2(a - b)(a - c) + b^2(b - a)(b - c) + c^2(c - a)(c - b) \ge 0$.

<details><summary>Pista</summary>

La misma prueba del ejemplo 1: ordena $a \ge b \ge c$ y usa que $a^2(a - c) \ge b^2(b - c)$.

</details>

## Para profundizar

- Evan Chen, [SOS (Sum of Squares)](https://web.evanchen.cc/handouts/SOS-Dumbass/SOS-Dumbass.pdf) (en inglés).
- Apunte de OMA Foros: [Desigualdad de Schur](https://omaforos.com.ar/viewtopic.php?t=1012).
