# Factores primos, divisores y criptaritmos

Todo número mayor que $1$ se arma multiplicando primos, como un juguete con piezas. Si conoces las piezas, sabes cuántos divisores tiene, si es perfecto y mucho más. Al final usamos todo lo de este módulo para resolver criptaritmos: sumas donde las cifras se esconden detrás de letras.

## Las palabras que vamos a usar

- **Factorizar en primos:** escribir un número como producto de primos. $60 = 2 \cdot 2 \cdot 3 \cdot 5 = 2^2 \cdot 3 \cdot 5$. Cada número tiene una sola factorización (sin contar el orden).
- **Exponente:** cuántas veces se repite un primo. En $2^2 \cdot 3 \cdot 5$ el exponente del $2$ es $2$ y el del $3$ es $1$.
- **Divisores de $n$:** todos los números positivos que dividen a $n$, incluidos $1$ y $n$. Los de $12$ son $1, 2, 3, 4, 6, 12$.
- **Número perfecto:** igual a la suma de sus divisores **sin contarse a sí mismo**. $6 = 1 + 2 + 3$.
- **Criptaritmo:** una cuenta donde cada letra es una cifra; letras distintas, cifras distintas, y ningún número empieza con $0$.

## Para qué sirve y cuál es el objetivo

Con la factorización contestas preguntas que parecen de fuerza bruta: "¿cuántos divisores tiene $720$?" sin listarlos. El objetivo es pasar de **listar** a **contar con la estructura**.

**Un ejemplo muy simple.** $12 = 2^2 \cdot 3$. Un divisor de $12$ toma del $2$ cero, una o dos copias ($3$ opciones) y del $3$ cero o una copia ($2$ opciones). En total $3 \cdot 2 = 6$ divisores, justo los que listamos arriba.

## La receta

1. **Factoriza** dividiendo entre $2$ mientras se pueda, luego entre $3$, $5$, $7$… (la criba de la lección anterior te dice los primos).
2. **Cantidad de divisores:** si $n = p^a \cdot q^b \cdot r^c$, entonces tiene $(a+1)(b+1)(c+1)$ divisores. Cada exponente puede ir de $0$ hasta el máximo.
3. **Criptaritmos:** empieza por la columna con **más información** (la del acarreo más grande o la que tiene menos letras), anota qué acarreos son posibles, y cuando quede poco, prueba casos con orden.

## Cómo saber si lo hiciste bien

- Multiplica tu factorización: debe dar el número original.
- Para divisores, prueba la fórmula con un número chico que puedas listar.
- En un criptaritmo, sustituye las cifras y haz la cuenta completa. Revisa que letras distintas tengan cifras distintas.

## Ejemplo 1: factorizar sin perderse

**Problema.** Factoriza $720$.

**Paso 1, el 2.** $720 \to 360 \to 180 \to 90 \to 45$: dividimos entre $2$ cuatro veces. Hay $2^4$.

**Paso 2, el 3.** $45 \to 15 \to 5$: dos veces. Hay $3^2$.

**Paso 3, lo que queda.** Queda $5$, que es primo.

**Paso 4, juntar y comprobar.** $720 = 2^4 \cdot 3^2 \cdot 5$. Comprobación: $16 \cdot 9 = 144$ y $144 \cdot 5 = 720$. ✓

> **Qué aprender:** saca cada primo **todas** las veces antes de pasar al siguiente. Así no se te escapa ninguna copia.

## Ejemplo 2: cuántos divisores

**Problema.** ¿Cuántos divisores tiene $720$? ¿Cuántos son pares?

**Paso 1, la factorización.** Del ejemplo anterior, $720 = 2^4 \cdot 3^2 \cdot 5^1$.

**Paso 2, contar.** Un divisor elige exponente del $2$ entre $0$ y $4$ ($5$ opciones), del $3$ entre $0$ y $2$ ($3$ opciones) y del $5$ entre $0$ y $1$ ($2$ opciones). Total $5 \cdot 3 \cdot 2 = 30$.

**Paso 3, los pares.** Par quiere decir que tiene al menos un $2$: el exponente del $2$ va de $1$ a $4$ ($4$ opciones). Pares: $4 \cdot 3 \cdot 2 = 24$.

**Paso 4, comprobar.** Los impares son los divisores de $3^2 \cdot 5 = 45$: $1, 3, 5, 9, 15, 45$, seis. Y $24 + 6 = 30$. ✓

> **Qué aprender:** una condición sobre los divisores ("par", "múltiplo de $9$") solo cambia cuántas opciones tiene cada exponente.

## Ejemplo 3: números perfectos

**Problema.** Comprueba que $28$ es perfecto y que $12$ no lo es.

**Paso 1, divisores de 28.** $28 = 2^2 \cdot 7$: los divisores son $1, 2, 4, 7, 14, 28$.

**Paso 2, sumar sin el 28.** $1 + 2 + 4 + 7 + 14 = 28$. Es perfecto.

**Paso 3, el 12.** Divisores sin el $12$: $1, 2, 3, 4, 6$, que suman $16 \ne 12$. No es perfecto (se dice que es **abundante** porque la suma se pasa).

**Paso 4, el patrón.** $6 = 2 \cdot 3$ y $28 = 4 \cdot 7$. Fíjate: $3 = 2^2 - 1$ y $7 = 2^3 - 1$ son primos. Euclides probó que si $2^k - 1$ es primo (un **primo de Mersenne**), entonces $2^{k-1}(2^k - 1)$ es perfecto. Con $k = 5$: $2^5 - 1 = 31$ es primo y sale $16 \cdot 31 = 496$.

> **Qué aprender:** un patrón que ves en casos chicos se convierte en una fórmula. Aquí, la forma $2^{k-1}(2^k - 1)$.

## Ejemplo 4: un criptaritmo con acarreo

**Problema.** Resuelve $\text{AB} + \text{BA} = \text{CDC}$ (letras distintas, cifras distintas).

**Paso 1, el tamaño.** Dos números de dos cifras suman menos de $200$. Un resultado de tres cifras empieza con $1$: $C = 1$.

**Paso 2, escribir con valores.** $\text{AB} = 10A + B$ y $\text{BA} = 10B + A$. La suma es $11(A + B)$.

**Paso 3, el resultado.** $\text{CDC} = \text{1D1} = 101 + 10D$. Necesitamos $11(A + B) = 101 + 10D$. Los múltiplos de $11$ entre $101$ y $191$ de la forma $1\square1$: probamos $D = 0, \dots, 9$ y solo $121 = 11 \cdot 11$ funciona. Así $D = 2$ y $A + B = 11$.

**Paso 4, las letras.** $A + B = 11$ sin usar el $1$ ni el $2$ y con $A \ne B$: $(3,8), (4,7), (5,6)$ y al revés. Por ejemplo $38 + 83 = 121$. ✓

> **Qué aprender:** escribe cada número con sus cifras ($10A + B$). La cuenta con letras se vuelve una ecuación.

## Ejemplo 5: un criptaritmo con divisibilidad

**Problema.** En $\text{ABCD} \cdot 4 = \text{DCBA}$ cada letra es una cifra. Halla el número $\text{ABCD}$.

**Paso 1, la A.** $\text{ABCD} \cdot 4$ sigue teniendo cuatro cifras, así que $\text{ABCD} < 2500$ y $A$ es $1$ o $2$. Además $\text{DCBA}$ es múltiplo de $4$, es par, y su última cifra es $A$: $A = 2$.

**Paso 2, la D.** $D$ es la primera cifra de $4 \cdot \text{2BCD}$, que está entre $8000$ y $9999$: $D$ es $8$ o $9$. Y la última cifra de $4D$ es $A = 2$: $4 \cdot 8 = 32$ ✓, $4 \cdot 9 = 36$ ✗. Así $D = 8$.

**Paso 3, la B.** $4 \cdot \text{2BCD}$ no pasa de $8999$: $\text{2BCD} \le 2249$, así que $B$ es $0$, $1$ o $2$. Usando la regla del $4$, $\text{BA} = \text{B2}$ es múltiplo de $4$: $12$ sirve, $02$ y $22$ no. $B = 1$.

**Paso 4, la C.** $\text{ABCD} = 2108 + 10C$ y $\text{DCBA} = 8012 + 100C$. La ecuación es $4(2108 + 10C) = 8012 + 100C$, es decir $8432 + 40C = 8012 + 100C$. Restando: $420 = 60C$, así que $C = 7$.

**Paso 5, comprobar.** $2178 \cdot 4 = 8712$. ✓

> **Qué aprender:** las reglas de divisibilidad recortan muchísimos casos. Úsalas antes de probar.

## Inténtalo tú

Halla el menor número positivo que tiene exactamente $10$ divisores.

<details><summary>Pista</summary>

$10 = 10$ o $10 = 2 \cdot 5$. Eso da las formas $p^9$ o $p^4 \cdot q$. Usa los primos más chicos y pon el exponente grande en el $2$.

</details>

## Para profundizar

- Apuntes de teoría de números en [OMA Foros](https://omaforos.com.ar/viewforum.php?f=7).
