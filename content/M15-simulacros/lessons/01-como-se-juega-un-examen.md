# Cómo se juega un examen largo

Un examen de olimpiada típico tiene $3$ problemas en $4{,}5$ horas por día. No gana quien sabe más teoría sino quien usa mejor el tiempo. Este módulo es el último escalón: problemas reales de entrenamiento, con reloj.

## Un plan para las 4,5 horas

1. **Primeros 20 minutos:** lee los tres problemas completos. Para cada uno escribe en una hoja aparte el área, qué piden exactamente y una primera idea.
2. **Casos pequeños** antes de cualquier teoría: $n = 1, 2, 3$, un tablero de $2 \times 2$, una figura bien dibujada.
3. **Rota cuando te trabes.** Si en 40 minutos no hay avance, pasa a otro problema y vuelve después. Volver con la cabeza fresca funciona más de lo que parece.
4. **Últimos 30 minutos:** escribe en limpio lo que tengas. Una solución parcial bien escrita (un caso, una cota, una construcción) da puntos; una idea brillante sin escribir no da nada.

Los ejemplos de abajo vienen de los simulacros de Jóvenes Talento El Salvador. Cada uno muestra una de estas decisiones.

## Ejemplo 1: contar al revés

**Problema** (simulacro, día 1). En cada casilla de un tablero de $8 \times 8$ se escribe cuántos rectángulos (formados por casillas del tablero) la contienen. ¿Cuánto suman todos los números?

**Solución.** Contar casilla por casilla es largo. Al revés: cada rectángulo aporta $1$ por cada casilla que contiene, o sea su **área**. La suma es la suma de las áreas de todos los rectángulos. Un rectángulo es un intervalo de columnas por un intervalo de filas, así que la suma es $\left(\sum \text{largo de los intervalos}\right)^2$. Hay $9 - L$ intervalos de largo $L$, y $\sum_{L=1}^{8} L(9 - L) = 9 \cdot 36 - 204 = 120$. La suma es $120^2 = 14400$. $\blacksquare$

> **Qué aprender:** doble conteo. Si sumar por filas es feo, suma por columnas.

## Ejemplo 2: buscar el invariante primero

**Problema** (simulacro, día 4). En la pizarra hay tres números. Un paso elige uno, $c$, y lo cambia por $2a + 2b - c$, donde $a$ y $b$ son los otros dos. ¿Se puede pasar de $\{20, 21, 24\}$ a $\{11, 12, 13\}$?

**Solución.** Antes de probar pasos, busca qué no cambia. Módulo $2$: $2a + 2b - c \equiv -c \equiv c$. Cada número conserva su paridad. Al principio hay dos pares y un impar; al final, dos impares y un par. No se puede. $\blacksquare$

> **Qué aprender:** cuando preguntan "¿se puede llegar?" y la respuesta parece no, el examen casi siempre esconde un invariante. Pruébalo con restos pequeños.

## Ejemplo 3: acotar y construir

**Problema** (IMO 1977 P2). En una sucesión finita de reales, la suma de cualesquiera $7$ términos consecutivos es negativa y la de cualesquiera $11$ es positiva. ¿Cuántos términos puede tener, como máximo?

**Solución.** **Cota.** Si hubiera $17$ términos, escribe la tabla de $7$ filas y $11$ columnas con $a_{i+j-1}$ en la fila $i$, columna $j$. Cada fila suma $11$ seguidos: positiva, así que el total es positivo. Cada columna suma $7$ seguidos: negativa, así que el total es negativo. Contradicción: hay a lo más $16$.

**Construcción.** $5, 5, -13, 5, 5, 5, -13, 5, 5, -13, 5, 5, 5, -13, 5, 5$ cumple las dos condiciones (cada $7$ seguidos suman $-1$ y cada $11$ seguidos suman $1$). La respuesta es $16$. $\blacksquare$

> **Qué aprender:** un problema de "máximo" se divide en dos: la cota y el ejemplo. Escribe las dos partes con su título, y si solo tienes una, escríbela igual.

## Ejemplo 4: suponer lo contrario y sumar todo

**Problema** (simulacro, examen 1). Los números $1, 2, \dots, 9$ se colocan alrededor de un círculo. Prueba que hay tres vecinos seguidos que suman al menos $16$.

**Solución.** Supón que todas las sumas de tres vecinos son $\le 15$. Hay $9$ ternas y cada número está en $3$ de ellas, así que sumándolas sale $3 \cdot 45 = 135 \le 9 \cdot 15 = 135$. Entonces todas valen exactamente $15$. Pero $a_i + a_{i+1} + a_{i+2} = a_{i+1} + a_{i+2} + a_{i+3}$ obliga a $a_i = a_{i+3}$, y los números son distintos. Contradicción. $\blacksquare$

> **Qué aprender:** cuando la suma total queda justa, el caso de igualdad suele ser imposible por otra razón. Ahí está la segunda mitad de la prueba.

## Inténtalo tú

Una rana salta en puntos de coordenadas enteras, siempre con saltos de longitud exactamente $5$. ¿Por qué no puede ir de $(0, 0)$ a $(1, 0)$ en un número par de saltos?

<details><summary>Pista</summary>

Los saltos posibles son $(\pm5, 0)$, $(0, \pm5)$, $(\pm3, \pm4)$, $(\pm4, \pm3)$. Mira la paridad de $x + y$ después de cada salto.

</details>

## Para profundizar

- Evan Chen, [archivo de exámenes con soluciones](https://web.evanchen.cc/problems.html) (en inglés): IMO y USAMO con soluciones cortas.
- [OMA Foros](https://omaforos.com.ar/archivo.php?id=8): enunciados de la OMA para simulacros en español.
