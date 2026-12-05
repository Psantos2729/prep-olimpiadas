# Doble conteo

**La idea:** cuenta el mismo conjunto de dos maneras distintas e iguala. Casi siempre el conjunto es de **parejas** (o incidencias): (persona, club al que pertenece), (punto, recta que lo contiene), (divisor, múltiplo).

Una tabla ayuda: filas para un tipo de objeto, columnas para el otro, y un $1$ donde están relacionados. Sumar por filas y sumar por columnas da lo mismo.

## Ejemplo 1: el lema de los apretones de manos

**Problema.** En una fiesta, algunas parejas se dan la mano. Prueba que el número de personas que dieron la mano una cantidad **impar** de veces es par.

**Solución.** Cuenta los pares (persona, apretón en el que participó). Cada apretón aporta $2$, así que la suma de los grados es $2A$, par. Si la cantidad de personas con grado impar fuera impar, la suma de los grados sería impar. $\blacksquare$

> **Qué aprender:** la suma de los grados es **el doble del número de aristas**. Es el doble conteo más usado de todos.

## Ejemplo 2: sumar los divisores

**Problema.** Sea $d(k)$ el número de divisores de $k$. Calcula $d(1) + d(2) + \cdots + d(10)$.

**Solución.** La suma cuenta los pares $(d, k)$ con $d \mid k \le 10$. Contando por $d$: cada $d$ divide a $\lfloor \frac{10}{d} \rfloor$ números. La suma es $10 + 5 + 3 + 2 + 2 + 1 + 1 + 1 + 1 + 1 = 27$. $\blacksquare$

> **Qué aprender:** **intercambiar el orden de la suma** es doble conteo. $\sum_k \sum_{d \mid k} = \sum_d \sum_{k:\, d \mid k}$.

## Ejemplo 3: comités que se cruzan bien

**Problema.** Hay $7$ personas y varios comités de $3$ personas, de modo que cada pareja de personas está junta en **exactamente un** comité. Prueba que cada persona está en exactamente $3$ comités y que hay $7$ comités.

**Solución.** Fija una persona $x$. Cuenta los pares (persona $y \ne x$, comité que contiene a $x$ y a $y$). Por cada $y$ hay exactamente un comité: $6$ pares. Por cada comité de $x$ hay $2$ personas $y$. Así $x$ está en $\frac62 = 3$ comités. Ahora cuenta los pares (persona, comité suyo): $7 \cdot 3 = 21 = 3 \cdot (\text{número de comités})$, así que hay $7$. $\blacksquare$

> **Qué aprender:** **fijar un elemento** y contar lo que pasa a su alrededor da información local, que luego se suma.

## Ejemplo 4: la suma de los cuadrados

**Problema.** Prueba que $\displaystyle\sum_{k=0}^{n}\binom nk^2 = \binom{2n}{n}$.

**Solución.** $\binom{2n}{n}$ cuenta los grupos de $n$ personas elegidas entre $n$ chicas y $n$ chicos. Si el grupo tiene $k$ chicas, tiene $n - k$ chicos, y hay $\binom nk\binom n{n-k} = \binom nk^2$ formas. Sumando sobre $k$ sale la identidad. $\blacksquare$

> **Qué aprender:** para probar una identidad, inventa una **historia** que cuente el lado derecho, y luego clasifica según un parámetro que dé el lado izquierdo.

## Ejemplo 5: un promedio que obliga

**Problema.** En un club de $20$ personas hay $10$ comisiones, cada una de $6$ personas. Prueba que alguna persona está en al menos $3$ comisiones.

**Solución.** Hay $10 \cdot 6 = 60$ pares (persona, comisión suya). Si cada persona estuviera en a lo más $2$, habría a lo más $40$. $\blacksquare$

> **Qué aprender:** el doble conteo da un **promedio**, y por palomar alguien está por encima del promedio.

## Inténtalo tú

Prueba que $\displaystyle\sum_{k=0}^{n} k^2\binom nk = n(n+1)2^{n-2}$.

<details><summary>Pista</summary>

Cuenta comités con un presidente y un secretario, que **pueden ser la misma persona**. Separa los casos "misma persona" y "distintas".

</details>

## Para profundizar

- Yufei Zhao, [Double Counting](https://yufeizhao.com/olympiad/doublecounting_mop.pdf) (en inglés).
- Apunte de OMA Foros: [Doble conteo](https://omaforos.com.ar/viewtopic.php?t=663).
