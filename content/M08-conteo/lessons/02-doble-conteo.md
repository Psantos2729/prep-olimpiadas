# Doble conteo

Si cuentas a los alumnos de un salón por filas y luego por columnas, tienes que obtener el mismo número. Esa obviedad, bien usada, prueba identidades y desigualdades difíciles.

## Las palabras que vamos a usar

- **Doble conteo:** contar **el mismo** conjunto de dos maneras distintas e igualar los resultados.
- **Pareja (o incidencia):** un par de objetos relacionados, como (persona, club al que pertenece). Casi siempre lo que se cuenta dos veces son parejas.
- **Tabla de incidencia:** filas para un tipo de objeto, columnas para el otro, y un $1$ donde están relacionados. Sumar por filas y por columnas da lo mismo.
- **Grado** de una persona: con cuántos está relacionada (por ejemplo, a cuántos saludó).
- **$d(k)$:** el número de divisores positivos de $k$. $d(6) = 4$.
- **$\sum$:** suma. $\sum_{k=1}^{3} k^2 = 1 + 4 + 9$.

**Un ejemplo muy simple.** $3$ alumnos y $2$ clubes: Ana está en los dos, Beto en el primero, Caro en el segundo. Contando por alumno: $2 + 1 + 1 = 4$ parejas. Contando por club: el primero tiene $2$ miembros, el segundo $2$: $2 + 2 = 4$. ✓ Mismo número.

## Para qué sirve y cuál es el objetivo

- Probar **identidades**: si cada lado cuenta lo mismo, son iguales.
- Obtener **promedios**: el total de parejas dividido entre el número de objetos; luego, por palomar, alguien está por encima.

El objetivo es elegir **qué parejas contar**.

## La receta

1. Identifica dos tipos de objetos y una relación entre ellos.
2. Cuenta las parejas relacionadas **sumando por el primer tipo**.
3. Cuéntalas **sumando por el segundo tipo**.
4. Iguala y despeja lo que te piden.

## Cómo saber si lo hiciste bien

- ¿Las dos cuentas cuentan **exactamente** las mismas parejas?
- Prueba con un caso chico, armando la tabla.

## Ejemplo 1: el lema de los apretones de manos

**Problema.** En una fiesta, algunas parejas se dan la mano. Prueba que el número de personas que dieron la mano una cantidad **impar** de veces es par.

[[M00-ej-saludos]]

**Paso 1, qué parejas.** (persona, apretón en el que participó).

**Paso 2, contar por apretón.** Cada apretón tiene $2$ personas. Si hay $A$ apretones: $2A$ parejas.

**Paso 3, contar por persona.** Cada persona aporta su grado. Total: suma de los grados.

**Paso 4, igualar.** Suma de grados $= 2A$, un número par.

**Paso 5, concluir.** Los grados pares suman algo par; para que el total sea par, los impares también deben sumar par, y eso exige una cantidad **par** de ellos. $\blacksquare$

> **Qué aprender:** la suma de los grados es **el doble del número de apretones**.

## Ejemplo 2: sumar los divisores

**Problema.** Calcula $d(1) + d(2) + \cdots + d(10)$.

[[M08-ej-divisores]]

**Paso 1, qué parejas.** $(d, k)$ con $d \mid k$ y $1 \le k \le 10$.

**Paso 2, contar por $k$.** Para cada $k$ hay $d(k)$ divisores: es la suma pedida.

**Paso 3, contar por $d$.** Para cada $d$, ¿cuántos $k \le 10$ son múltiplos de $d$? $\lfloor 10/d \rfloor$: $d = 1$: $10$; $2$: $5$; $3$: $3$; $4$: $2$; $5$: $2$; $6$ a $10$: $1$ cada uno.

**Paso 4, sumar.** $10 + 5 + 3 + 2 + 2 + 1 + 1 + 1 + 1 + 1 = 27$. $\blacksquare$

> **Qué aprender:** **intercambiar el orden de la suma** es doble conteo.

## Ejemplo 3: comités que se cruzan bien

**Problema.** Hay $7$ personas y varios comités de $3$ personas, de modo que cada pareja de personas está junta en **exactamente un** comité. Prueba que cada persona está en exactamente $3$ comités y que hay $7$ comités.

[[M08-ej-comites]]

**Paso 1, fijar a alguien.** Sea $x$ una persona. Cuenta las parejas ($y$, comité que contiene a $x$ y a $y$), con $y \ne x$.

**Paso 2, por $y$.** Hay $6$ personas $y$, y cada una está con $x$ en exactamente un comité: $6$ parejas.

**Paso 3, por comité.** Cada comité de $x$ tiene otras $2$ personas: aporta $2$ parejas. Si $x$ está en $r$ comités: $2r$.

**Paso 4, igualar.** $2r = 6$, $r = 3$. ✓

**Paso 5, número de comités.** Parejas (persona, comité suyo): por persona, $7 \cdot 3 = 21$; por comité, $3$ cada uno. Así hay $21 / 3 = 7$ comités. $\blacksquare$

> **Qué aprender:** **fijar un elemento** da información local, que luego se suma.

## Ejemplo 4: la suma de los cuadrados

**Problema.** Prueba que $\displaystyle\sum_{k=0}^{n}\binom nk^2 = \binom{2n}{n}$.

**Paso 1, historia para la derecha.** Hay $n$ chicas y $n$ chicos. $\binom{2n}{n}$ cuenta los grupos de $n$ personas.

**Paso 2, clasificar.** Según cuántas chicas $k$ tiene el grupo ($k$ de $0$ a $n$).

**Paso 3, contar cada caso.** $k$ chicas: $\binom nk$. Los $n - k$ chicos: $\binom n{n-k} = \binom nk$. Producto: $\binom nk^2$.

**Paso 4, sumar.** $\sum_k \binom nk^2$ también cuenta todos los grupos. $\blacksquare$

> **Qué aprender:** inventa una **historia** que cuente un lado y clasifica según un parámetro que dé el otro.

## Ejemplo 5: un promedio que obliga

**Problema.** En un club de $20$ personas hay $10$ comisiones, cada una de $6$ personas. Prueba que alguna persona está en al menos $3$ comisiones.

**Paso 1, por comisión.** $10 \cdot 6 = 60$ parejas (persona, comisión suya).

**Paso 2, suponer lo contrario.** Si cada persona estuviera en a lo más $2$ comisiones, habría a lo más $20 \cdot 2 = 40$ parejas.

**Paso 3, contradicción.** $60 > 40$. $\blacksquare$

> **Qué aprender:** el doble conteo da un **promedio** ($60/20 = 3$), y alguien está al menos en el promedio.

## Inténtalo tú

Prueba que $\displaystyle\sum_{k=0}^{n} k^2\binom nk = n(n+1)2^{n-2}$.

<details><summary>Pista</summary>

Cuenta comités con un presidente y un secretario, que **pueden ser la misma persona**. Separa los casos "misma persona" y "distintas".

</details>

## Para profundizar

- Yufei Zhao, [Double Counting](https://yufeizhao.com/olympiad/doublecounting_mop.pdf) (en inglés).
- Apunte de OMA Foros: [Doble conteo](https://omaforos.com.ar/viewtopic.php?t=663).
