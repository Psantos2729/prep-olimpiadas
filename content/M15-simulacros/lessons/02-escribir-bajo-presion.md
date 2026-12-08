# Escribir una solución completa bajo presión

En el examen te califican lo que **escribes**, no lo que sabes. Una buena solución se puede leer sin preguntar nada: dice qué va a probar, en qué orden, y cierra cada caso.

## Las palabras que vamos a usar

- **Jurado:** quienes corrigen. Solo ven tu hoja; no pueden preguntarte qué quisiste decir.
- **Rúbrica:** la lista de puntos que da el jurado por cada parte de la solución. En olimpiada cada problema vale $7$.
- **"Halla todos":** pide dos cosas: que los que das **funcionan** y que **no hay más**.
- **Lema:** un resultado auxiliar que usas dentro de la solución.
- **Verificar:** comprobar con una cuenta explícita que un ejemplo cumple todo lo pedido.

## Lista de control antes de entregar

- **La respuesta arriba.** Si piden "halla todos", escribe primero la lista y después prueba las dos cosas.
- **Cada caso nombrado.** "Caso 1: $n$ par", "Caso 2: $n$ impar". Si un caso es trivial, dilo en una línea, pero dilo.
- **Las construcciones se verifican.** No basta dar el ejemplo: muestra la cuenta que prueba que cumple.
- **Los lemas con nombre.** Si usas AM-GM, Fermat o Ceva, nómbralo y di a qué lo aplicas.
- **Califícate con la rúbrica.** En esta app cada demostración trae una rúbrica de $7$ puntos. Úsala igual que un jurado: ¿qué puntos tendrías si alguien lee solo lo que escribiste?

**Un ejemplo muy simple.** Piden "halla todos los enteros $n \ge 1$ con $n^2 < 10$". Mala respuesta: "$1, 2, 3$". Buena respuesta: "**Respuesta:** $1, 2, 3$. *Funcionan:* $1, 4, 9 < 10$. *No hay más:* si $n \ge 4$, $n^2 \ge 16 > 10$." Las dos dan la lista correcta, pero solo la segunda gana los $7$ puntos.

## Cómo saber si lo hiciste bien

- Lee tu solución como si fueras otra persona: ¿hay algún "es claro que" sin razón?
- Pasa la lista de control punto por punto.

## Ejemplo 1: una construcción que se verifica

**Problema** (Torneo de las Ciudades 1997). Prueba que $x^2 + y^2 - z^2 = 1997$ tiene infinitas soluciones enteras.

**Paso 1, simplificar.** $y^2 - z^2 = (y - z)(y + z)$ (diferencia de cuadrados). La ecuación es $x^2 + (y - z)(y + z) = 1997$.

**Paso 2, elegir.** Pon $y - z = 1$. Entonces $y + z = 1997 - x^2$.

**Paso 3, que sean enteros.** De $y - z = 1$ y $y + z = m$ sale $y = \frac{m + 1}{2}$, $z = \frac{m - 1}{2}$: hace falta $m$ impar. $1997 - x^2$ es impar cuando $x$ es par: $x = 2t$. Queda $y = 999 - 2t^2$, $z = 998 - 2t^2$.

**Paso 4, verificar.** $x^2 + y^2 - z^2 = 4t^2 + (y - z)(y + z) = 4t^2 + 1 \cdot (1997 - 4t^2) = 1997$. ✓ Cada entero $t \ge 0$ da una $x$ distinta: infinitas soluciones. $\blacksquare$

> **Qué aprender:** la verificación es una línea y es la que convence al jurado. Nunca la saltes.

## Ejemplo 2: contar y llegar a una contradicción limpia

**Problema** (Cuba 2006). Cada uno de los $n$ estudiantes de una clase le manda una tarjeta a exactamente $m$ compañeros. Prueba que si $2m + 1 > n$, hay dos estudiantes que se mandaron tarjetas mutuamente.

**Paso 1, la suposición.** Supón que **no** hay ningún par que se mandó tarjetas mutuamente.

**Paso 2, contar por pares.** Hay $\binom n2 = \frac{n(n - 1)}{2}$ pares de estudiantes. Por la suposición, cada par intercambió **a lo más una** tarjeta.

**Paso 3, contar por personas.** Cada uno mandó $m$: en total $nm$ tarjetas.

**Paso 4, comparar.** $nm \le \frac{n(n - 1)}{2}$. Dividiendo entre $n$ y multiplicando por $2$: $2m \le n - 1$, o sea $2m + 1 \le n$. Contradice la hipótesis. $\blacksquare$

> **Qué aprender:** decir exactamente qué se supone y qué se cuenta hace que la prueba quepa en pocas líneas.

## Ejemplo 3: "halla todos" con las dos mitades

**Problema** (simulacro, examen 2). Halla todos los enteros positivos que se pueden escribir como $\dfrac{ab + bc + ca}{a + b + c + \min(a, b, c)}$ con $a$, $b$, $c$ enteros positivos.

**Paso 1, la respuesta arriba.** **Respuesta: todos.**

**Paso 2, qué hay que probar.** Que cada entero positivo $n$ se alcanza. Basta una familia de $(a, b, c)$ que funcione para cada $n$.

**Paso 3, la familia.** $a = 1$, $b = n$, $c = n^2 + n$. El mínimo es $1$.

**Paso 4, verificar.** Arriba: $ab + bc + ca = n + n(n^2 + n) + (n^2 + n) = n^3 + 2n^2 + 2n = n(n^2 + 2n + 2)$. Abajo: $1 + n + n^2 + n + 1 = n^2 + 2n + 2$. El cociente es $n$. ✓

**Paso 5, la otra mitad.** "No hay más" es vacía, porque la respuesta es todo el conjunto. Dilo. $\blacksquare$

> **Qué aprender:** a veces una de las dos mitades no existe. Dilo explícitamente para que el jurado vea que lo pensaste.

## Ejemplo 4: acotar el tamaño

**Problema** (IMO 1968 P2). Halla todos los enteros positivos $n$ cuyo producto de cifras es $n^2 - 10n - 22$.

**Paso 1, la respuesta arriba.** **Respuesta: $n = 12$.**

**Paso 2, cota de abajo.** El producto de cifras es $\ge 0$, así que $n^2 - 10n - 22 \ge 0$. Probando: $n = 11$ da $121 - 110 - 22 = -11 < 0$, y para $n \le 11$ es todavía menor; $n = 12$ da $2 \ge 0$. Así $n \ge 12$.

**Paso 3, un lema.** El producto de las cifras de $n$ es $\le n$. Por qué: si $n$ tiene $k + 1$ cifras y la primera es $d$, el producto es $\le d \cdot 9^k$ (las demás cifras son $\le 9$), que es $\le d \cdot 10^k \le n$.

**Paso 4, cota de arriba.** Entonces $n^2 - 10n - 22 \le n$, o sea $n^2 - 11n - 22 \le 0$. Con $n = 13$: $169 - 143 - 22 = 4 > 0$, y crece para $n$ mayores. Así $n \le 12$.

**Paso 5, verificar.** Solo queda $n = 12$: $1 \cdot 2 = 2$ y $144 - 120 - 22 = 2$. ✓ $\blacksquare$

> **Qué aprender:** "producto de cifras $\le n$" reduce el problema a un número finito de casos. Escribe por qué vale, no solo que vale.

## Inténtalo tú

Escribe en limpio la solución de "Cuba 2006" (el ejemplo 2 de esta lección) como si fuera tu examen, y califícala con esta rúbrica: plantear la suposición (2), contar las tarjetas por pares (3), llegar a la contradicción (2).

<details><summary>Pista</summary>

Si tu texto no dice que cada par recibe **a lo más una** tarjeta, el segundo criterio no está completo.

</details>

## Para profundizar

- Evan Chen, [Remarks on English](https://web.evanchen.cc/handouts/english/english.pdf) (en inglés): cómo redactar soluciones.
