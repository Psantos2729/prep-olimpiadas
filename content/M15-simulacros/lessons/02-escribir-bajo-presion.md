# Escribir una solución completa bajo presión

En el examen te califican lo que **escribes**, no lo que sabes. Una buena solución se puede leer sin preguntar nada: dice qué va a probar, en qué orden, y cierra cada caso.

## Lista de control antes de entregar

- **La respuesta arriba.** Si piden "halla todos", escribe primero la lista y después prueba las dos cosas: que funcionan y que no hay más.
- **Cada caso nombrado.** "Caso 1: $n$ par", "Caso 2: $n$ impar". Si un caso es trivial, dilo en una línea, pero dilo.
- **Las construcciones se verifican.** No basta dar el ejemplo: muestra la cuenta que prueba que cumple.
- **Los lemas con nombre.** Si usas AM-GM, Fermat o Ceva, nómbralo y di a qué lo aplicas.
- **Califícate con la rúbrica.** En esta app cada demostración trae una rúbrica de $7$ puntos. Úsala igual que un jurado: ¿qué puntos tendrías si alguien lee solo lo que escribiste?

## Ejemplo 1: una construcción que se verifica

**Problema** (Torneo de las Ciudades 1997). Prueba que $x^2 + y^2 - z^2 = 1997$ tiene infinitas soluciones enteras.

**Solución.** Escribe $y^2 - z^2 = (y - z)(y + z)$. Elegimos $y - z = 1$ y $y + z = 1997 - x^2$; para que $y$, $z$ sean enteros hace falta que $1997 - x^2$ sea impar, o sea $x$ par: $x = 2t$. Queda $y = 999 - 2t^2$, $z = 998 - 2t^2$.

**Verificación:** $x^2 + y^2 - z^2 = 4t^2 + (y - z)(y + z) = 4t^2 + (1997 - 4t^2) = 1997$. Cada entero $t \ge 0$ da una solución distinta (distinta $x$). $\blacksquare$

> **Qué aprender:** la verificación es una línea y es la que convence al jurado. Nunca la saltes.

## Ejemplo 2: contar y llegar a una contradicción limpia

**Problema** (Cuba 2006). Cada uno de los $n$ estudiantes de una clase le manda una tarjeta a exactamente $m$ compañeros. Prueba que si $2m + 1 > n$, hay dos estudiantes que se mandaron tarjetas mutuamente.

**Solución.** Supón que no hay ningún par mutuo. Entonces cada uno de los $\binom n2$ pares de estudiantes recibió a lo más una tarjeta en total. Se mandaron $nm$ tarjetas, así que $nm \le \frac{n(n-1)}{2}$, o sea $2m + 1 \le n$, contra la hipótesis. $\blacksquare$

> **Qué aprender:** decir exactamente qué se supone ("no hay par mutuo") y qué se cuenta (las tarjetas, por pares) hace que la prueba quepa en tres líneas.

## Ejemplo 3: "halla todos" con las dos mitades

**Problema** (simulacro, examen 2). Halla todos los enteros positivos que se pueden escribir como $\dfrac{ab + bc + ca}{a + b + c + \min(a, b, c)}$ con $a$, $b$, $c$ enteros positivos.

**Solución.** **Respuesta: todos.** Como todo entero positivo $n$ tiene que aparecer, basta una familia que funcione para cada $n$: con $a = 1$, $b = n$, $c = n^2 + n$, el mínimo es $1$ y $$\frac{n + n^3 + n^2 + n^2 + n}{1 + n + n^2 + n + 1} = \frac{n(n^2 + 2n + 2)}{n^2 + 2n + 2} = n.$$ Aquí la "otra mitad" (que no hay más) es vacía, porque la respuesta es todo el conjunto. $\blacksquare$

> **Qué aprender:** a veces una de las dos mitades no existe. Dilo explícitamente para que el jurado vea que lo pensaste.

## Ejemplo 4: acotar el tamaño

**Problema** (IMO 1968 P2). Halla todos los enteros positivos $n$ cuyo producto de cifras es $n^2 - 10n - 22$.

**Solución.** **Respuesta: $n = 12$.** El producto de cifras es $\ge 0$, así que $n^2 - 10n - 22 \ge 0$, lo que da $n \ge 12$. Además el producto de las cifras de $n$ es a lo más $n$: si $n$ tiene $k + 1$ cifras con la primera $d$, el producto es $\le d \cdot 9^k \le d \cdot 10^k \le n$. Entonces $n^2 - 10n - 22 \le n$, o sea $n^2 - 11n - 22 \le 0$, que da $n \le 12$. Solo queda $n = 12$, y se verifica: $1 \cdot 2 = 2 = 144 - 120 - 22$. $\blacksquare$

> **Qué aprender:** "producto de cifras $\le n$" es la cota que reduce el problema a un número finito de casos. Escribe por qué vale, no solo que vale.

## Inténtalo tú

Escribe en limpio la solución de "Cuba 2006" de arriba como si fuera tu examen, y califícala con esta rúbrica: plantear la suposición (2), contar las tarjetas por pares (3), llegar a la contradicción (2).

<details><summary>Pista</summary>

Si tu texto no dice que cada par recibe **a lo más una** tarjeta, el segundo criterio no está completo.

</details>

## Para profundizar

- Evan Chen, [Remarks on English](https://web.evanchen.cc/handouts/english/english.pdf) (en inglés): cómo redactar soluciones.
