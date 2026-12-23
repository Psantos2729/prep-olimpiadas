# Sistemas de numeración

Escribimos los números en base $10$ porque tenemos diez dedos, pero nada obliga a eso. Las computadoras usan base $2$; los relojes, base $60$. Cambiar de base es una herramienta de olimpiada: hay problemas que en base $10$ parecen raros y en otra base son evidentes.

## Las palabras que vamos a usar

- **Base $b$:** un entero $b \ge 2$. En base $b$ se usan las cifras $0, 1, \dots, b - 1$.
- **Escritura en base $b$:** $\overline{a_k \dots a_1 a_0}_{(b)} = a_k b^k + \cdots + a_1 b + a_0$. Por ejemplo $\overline{1011}_{(2)} = 8 + 0 + 2 + 1 = 11$.
- **Binario:** base $2$; sus cifras son $0$ y $1$.
- **Suma de cifras en base $b$:** $s_b(n)$.

## Los dos pasos

1. **De base $b$ a base $10$:** multiplica cada cifra por su potencia de $b$ y suma. Más rápido (Horner): empieza por la cifra de la izquierda, y repite "multiplica por $b$ y suma la siguiente cifra".
2. **De base $10$ a base $b$:** divide entre $b$; el resto es la última cifra. Divide el cociente otra vez; el resto es la penúltima. Sigue hasta que el cociente sea $0$ y lee los restos al revés.

**Un ejemplo muy simple.** $13$ a base $2$: $13 = 2 \cdot 6 + 1$, $6 = 2 \cdot 3 + 0$, $3 = 2 \cdot 1 + 1$, $1 = 2 \cdot 0 + 1$. Restos al revés: $\overline{1101}_{(2)}$. Comprobación: $8 + 4 + 0 + 1 = 13$. ✓

## Para qué sirve y cuál es el objetivo

- Contar números con ciertas cifras.
- Reglas de divisibilidad en otras bases: en base $b$, un número es congruente con su suma de cifras módulo $b - 1$, porque $b \equiv 1 \pmod{b - 1}$.
- Problemas de pesas, juegos y sucesiones donde las potencias de $2$ o $3$ aparecen solas.

El objetivo es reconocer cuándo una base distinta ordena el problema.

## La receta

1. Si el problema habla de potencias de un mismo número, prueba escribir en esa base.
2. Para pasar de base, usa divisiones sucesivas o Horner.
3. Para divisibilidad entre $b - 1$ o $b + 1$, usa suma de cifras o suma alternada de cifras en base $b$.

## Cómo saber si lo hiciste bien

- Vuelve a base $10$ y compara.
- En base $b$ ninguna cifra puede ser $\ge b$.
- El número de cifras de $n$ en base $b$ es $k + 1$ cuando $b^k \le n < b^{k+1}$.

## Ejemplo 1: Horner

**Problema.** Pasa $\overline{2103}_{(4)}$ a base $10$.

**Paso 1, empezar.** La primera cifra es $2$.

**Paso 2, repetir.** $2 \cdot 4 + 1 = 9$. $9 \cdot 4 + 0 = 36$. $36 \cdot 4 + 3 = 147$.

**Paso 3, comprobar.** $2 \cdot 64 + 1 \cdot 16 + 0 + 3 = 147$. ✓

> **Qué aprender:** Horner evita calcular potencias grandes.

## Ejemplo 2: de base 10 a base 3

**Problema.** Escribe $100$ en base $3$.

**Paso 1, divisiones.** $100 = 3 \cdot 33 + 1$; $33 = 3 \cdot 11 + 0$; $11 = 3 \cdot 3 + 2$; $3 = 3 \cdot 1 + 0$; $1 = 3 \cdot 0 + 1$.

**Paso 2, leer al revés.** $\overline{10201}_{(3)}$.

**Paso 3, comprobar.** $81 + 0 + 18 + 0 + 1 = 100$. ✓

> **Qué aprender:** los restos salen de la última cifra a la primera.

## Ejemplo 3: divisibilidad en otra base

**Problema.** ¿Es $\overline{3521}_{(6)}$ múltiplo de $5$?

**Paso 1, la idea.** $6 \equiv 1 \pmod 5$, así que cada $6^k \equiv 1$ y el número es congruente con su suma de cifras.

**Paso 2, sumar.** $3 + 5 + 2 + 1 = 11 \equiv 1 \pmod 5$. No es múltiplo.

**Paso 3, comprobar.** $3 \cdot 216 + 5 \cdot 36 + 2 \cdot 6 + 1 = 841$, y $841 = 5 \cdot 168 + 1$. ✓

> **Qué aprender:** la regla del $9$ en base $10$ es la regla del $b - 1$ en base $b$.

## Ejemplo 4: las pesas

**Problema.** Con pesas de $1, 3, 9, 27$ gramos, que se pueden poner en **cualquiera** de los dos platos de una balanza, ¿qué pesos enteros puedes medir?

[[M06-ej-pesas]]

**Paso 1, qué hace cada pesa.** Cada pesa va en el plato contrario al objeto ($+1$ vez), en el mismo ($-1$ vez) o no se usa ($0$).

**Paso 2, base 3 con cifras $-1, 0, 1$.** Medir $n$ es escribir $n = c_3 \cdot 27 + c_2 \cdot 9 + c_1 \cdot 3 + c_0$ con cada $c_i \in \{-1, 0, 1\}$.

**Paso 3, cuántos.** Hay $3^4 = 81$ combinaciones, que dan los enteros de $-40$ a $40$ (cada uno una vez). Los positivos: de $1$ a $40$.

**Paso 4, un caso.** $20 = 27 - 9 + 3 - 1$: pesas $27$ y $3$ en el plato contrario, $9$ y $1$ junto al objeto.

> **Qué aprender:** cuando cada objeto tiene tres estados, piensa en base $3$.

## Ejemplo 5: contar en binario

**Problema.** ¿Cuántos números del $1$ al $100$ tienen exactamente dos unos en binario?

**Paso 1, la forma.** Son $2^i + 2^j$ con $i > j \ge 0$.

**Paso 2, el límite.** $2^6 = 64 \le 100 < 128$: los exponentes van de $0$ a $6$. Si $i \le 5$, todo $2^i + 2^j \le 63$ sirve. Si $i = 6$, necesitamos $64 + 2^j \le 100$: $2^j \le 36$, así que $j = 0, \dots, 5$.

**Paso 3, contar.** Con $i \le 5$: parejas $i > j$ dentro de $\{0, \dots, 5\}$; con $i = 5$ hay $5$ opciones de $j$, con $i = 4$ hay $4$, y así: $5 + 4 + 3 + 2 + 1 = 15$. Con $i = 6$: $6$. Total $21$.

> **Qué aprender:** en binario, "exactamente $k$ unos" es elegir $k$ posiciones.

## Inténtalo tú

¿Qué número de base $10$ es $\overline{777}_{(8)}$? ¿Y cuántas cifras tiene $1000$ en base $2$?

<details><summary>Pista</summary>

$\overline{777}_{(8)} = 8^3 - 1$. Para $1000$: busca $k$ con $2^k \le 1000 < 2^{k+1}$.

</details>

## Para profundizar

- Apunte de OMA Foros: [Divisibilidad](https://omaforos.com.ar/viewtopic.php?t=2131).
