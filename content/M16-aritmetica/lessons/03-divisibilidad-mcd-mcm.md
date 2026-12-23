# Reglas de divisibilidad, mcd y mcm

¿Es $123456$ múltiplo de $3$? ¿De $8$? ¿De $11$? No hace falta dividir: cada número tiene una regla rápida que se lee en sus cifras. Esta lección junta esas reglas y dos herramientas que aparecen en todos lados: el máximo común divisor y el mínimo común múltiplo.

## Las palabras que vamos a usar

- **$a$ divide a $b$** (se escribe $a \mid b$): $b$ se puede repartir en grupos de $a$ sin que sobre nada. $4 \mid 20$ porque $20 = 4 \cdot 5$. Se dice que $b$ es **múltiplo** de $a$ y que $a$ es **divisor** de $b$.
- **Resto:** lo que sobra al repartir. $23$ entre $5$ da $4$ grupos y sobran $3$: el resto es $3$.
- **Suma de cifras:** sumar los dígitos. La de $4725$ es $4 + 7 + 2 + 5 = 18$.
- **Primo:** número mayor que $1$ cuyos únicos divisores son $1$ y él mismo: $2, 3, 5, 7, 11, 13, \dots$
- **Máximo común divisor**, $\gcd(a, b)$: el mayor número que divide a los dos. $\gcd(12, 18) = 6$.
- **Mínimo común múltiplo**, $\operatorname{mcm}(a, b)$: el menor número positivo que es múltiplo de los dos. $\operatorname{mcm}(4, 6) = 12$.

## Las reglas

| Para saber si divide… | mira… |
| --- | --- |
| $2$ | la última cifra es par |
| $4$ | el número formado por las **dos** últimas cifras es múltiplo de $4$ |
| $8$ | el de las **tres** últimas cifras es múltiplo de $8$ |
| $5$ | la última cifra es $0$ o $5$ |
| $10$ | la última cifra es $0$ |
| $3$ | la suma de cifras es múltiplo de $3$ |
| $9$ | la suma de cifras es múltiplo de $9$ |
| $11$ | (suma de cifras en lugares impares) $-$ (suma en lugares pares) es múltiplo de $11$ |
| $7$ | quita la última cifra y resta su doble a lo que queda; repite. Si llegas a un múltiplo de $7$, lo era |

**Por qué funciona la del $3$ (idea).** $10 = 9 + 1$, $100 = 99 + 1$, $1000 = 999 + 1$. Así $4725 = 4 \cdot 999 + 7 \cdot 99 + 2 \cdot 9 + (4 + 7 + 2 + 5)$. Lo de adelante siempre es múltiplo de $9$ (y de $3$); lo que decide es la suma de cifras.

**Un ejemplo muy simple.** $123456$: la última cifra es par ($2$ ✓); $56$ es múltiplo de $4$ ($4$ ✓); la suma de cifras es $21$, múltiplo de $3$ ($3$ ✓) pero no de $9$.

## Para qué sirve y cuál es el objetivo

Las reglas permiten decidir divisibilidad de cabeza y, sobre todo, **encontrar cifras desconocidas**: "¿qué cifra va en $4\square 72$ para que sea múltiplo de $9$?". El mcd sirve para repartir en partes iguales lo más grandes posible; el mcm, para saber cuándo coinciden cosas que se repiten.

## La receta

1. Si el divisor es compuesto, pártelo en factores **sin divisores comunes**: $6 = 2 \cdot 3$, $12 = 4 \cdot 3$, $72 = 8 \cdot 9$. Revisa cada regla por separado.
2. Para el **mcd** de números grandes, usa que $\gcd(a, b) = \gcd(a - b, b)$: resta el chico del grande hasta que sea fácil (algoritmo de Euclides).
3. Para el **mcm**, usa $\operatorname{mcm}(a, b) = \dfrac{a \cdot b}{\gcd(a, b)}$.
4. Para saber si un número es **primo**, prueba dividir entre los primos hasta su raíz cuadrada.

## Cómo saber si lo hiciste bien

- Al partir el divisor, ¿los factores no tienen divisores comunes? ($12 = 2 \cdot 6$ **no** sirve: $2$ y $6$ comparten el $2$.)
- ¿Tu mcd divide a los dos números? ¿Tu mcm es múltiplo de los dos?
- Comprueba con una división real al final.

## Ejemplo 1: una cifra escondida

**Problema.** ¿Qué cifras pueden ir en el cuadro para que $5\square 28$ sea múltiplo de $9$? ¿Y de $12$?

**Paso 1, múltiplo de 9.** La suma de cifras es $5 + \square + 2 + 8 = 15 + \square$. Debe ser múltiplo de $9$. Con $\square$ entre $0$ y $9$, la suma va de $15$ a $24$; el único múltiplo de $9$ ahí es $18$. Así $\square = 3$.

**Paso 2, múltiplo de 12: partir.** $12 = 4 \cdot 3$, y $4$ y $3$ no comparten divisores. Revisamos las dos reglas.

**Paso 3, la regla del 4.** Las dos últimas cifras son $28$, múltiplo de $4$, sin importar el cuadro. ✓

**Paso 4, la regla del 3.** $15 + \square$ múltiplo de $3$: $\square \in \{0, 3, 6, 9\}$.

**Paso 5, respuesta.** Para $9$: solo el $3$. Para $12$: $0$, $3$, $6$ o $9$.

> **Qué aprender:** con un divisor compuesto, pártelo en piezas sin factores comunes y revisa cada regla aparte.

## Ejemplo 2: la regla del 11

**Problema.** ¿Es $918082$ múltiplo de $11$?

**Paso 1, lugares.** Numera las cifras desde la derecha: lugar $1$ el $2$, lugar $2$ el $8$, lugar $3$ el $0$, lugar $4$ el $8$, lugar $5$ el $1$, lugar $6$ el $9$.

**Paso 2, dos sumas.** Lugares impares: $2 + 0 + 1 = 3$. Lugares pares: $8 + 8 + 9 = 25$.

**Paso 3, restar.** $3 - 25 = -22$, que es múltiplo de $11$ ($-22 = 11 \cdot (-2)$). Sí es múltiplo.

**Paso 4, comprobar.** $918082 = 11 \cdot 83462$. ✓

> **Qué aprender:** en la regla del $11$ las cifras se alternan con signo $+$ y $-$. Un resultado negativo o cero también cuenta como múltiplo.

## Ejemplo 3: mcd por restas (Euclides)

**Problema.** Calcula $\gcd(1071, 462)$.

**Paso 1, la idea.** Todo lo que divide a $1071$ y a $462$ divide a su resta. Así que el mcd no cambia si cambiamos el grande por "grande menos chico". Restar varias veces es lo mismo que quedarse con el resto.

**Paso 2, primera ronda.** $1071 = 2 \cdot 462 + 147$. Ahora buscamos $\gcd(462, 147)$.

**Paso 3, seguir.** $462 = 3 \cdot 147 + 21$ → $\gcd(147, 21)$. Y $147 = 7 \cdot 21 + 0$: el $21$ divide exacto.

**Paso 4, respuesta.** $\gcd(1071, 462) = 21$. Comprobación con factores: $1071 = 3^2 \cdot 7 \cdot 17$ y $462 = 2 \cdot 3 \cdot 7 \cdot 11$; comunes: $3 \cdot 7 = 21$. ✓

> **Qué aprender:** el algoritmo de Euclides calcula el mcd con divisiones, sin factorizar. Termina cuando el resto da $0$; el último divisor es el mcd.

## Ejemplo 4: cuándo coinciden (mcm)

**Problema.** Un faro se enciende cada $12$ segundos y otro cada $18$. Si se encienden juntos ahora, ¿en cuántos segundos vuelven a coincidir?

[[M16-ej-faros]]

**Paso 1, traducir.** El primero se enciende en $12, 24, 36, \dots$ (múltiplos de $12$); el segundo en $18, 36, \dots$ Buscamos el primer múltiplo común: el mcm.

**Paso 2, calcular.** $\gcd(12, 18) = 6$, así que $\operatorname{mcm} = \frac{12 \cdot 18}{6} = 36$.

**Paso 3, comprobar.** $36 = 12 \cdot 3 = 18 \cdot 2$, y antes no coinciden: $12, 24$ no son múltiplos de $18$. ✓

> **Qué aprender:** "¿cuándo vuelven a coincidir cosas que se repiten?" es una pregunta de mcm.

## Ejemplo 5: la criba de Eratóstenes

**Problema.** Lista los primos menores que $50$ sin probar uno por uno.

[[M16-ej-criba]]

**Paso 1, escribir.** Escribe los números del $2$ al $49$.

**Paso 2, tachar múltiplos.** El $2$ es primo: tacha $4, 6, 8, \dots$ El siguiente sin tachar, $3$, es primo: tacha $6, 9, 12, \dots$ Luego el $5$: tacha sus múltiplos. Luego el $7$: tacha $14, 21, \dots, 49$.

**Paso 3, cuándo parar.** El siguiente sin tachar es $11$, y $11 \cdot 11 = 121 > 49$: todo compuesto menor que $50$ tiene un factor $\le 7$ y ya fue tachado.

**Paso 4, respuesta.** Quedan $2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47$: quince primos.

> **Qué aprender:** basta tachar múltiplos de los primos hasta la raíz cuadrada del límite.

## Inténtalo tú

Halla todos los números de la forma $\overline{3a6b}$ (cuatro cifras: $3$, $a$, $6$, $b$) que son múltiplos de $45$.

<details><summary>Pista</summary>

$45 = 5 \cdot 9$. Por la regla del $5$, $b$ es $0$ o $5$. Para cada caso, usa la regla del $9$ para hallar $a$.

</details>

## Para profundizar

- Apunte de OMA Foros: [Divisibilidad](https://omaforos.com.ar/viewtopic.php?t=811).
