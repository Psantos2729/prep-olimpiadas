# Tableros, poliminós y dados

Muchos problemas de olimpiada son rompecabezas: cubrir un tablero con piezas, pintar cubos, girar dados. Parecen de "probar y probar", pero casi siempre hay una idea que decide sin probar: pintar el tablero como de ajedrez y contar colores, o contar caras con orden.

## Las palabras que vamos a usar

- **Poliminó:** pieza hecha de cuadritos pegados por sus lados. **Dominó:** $2$ cuadritos. **Triminó:** $3$. **Tetraminó:** $4$ (los del juego de bloques que caen).
  [[M18-poliminos]]
- **Cubrir un tablero:** poner piezas sin encimarlas, sin salirse, tapando todos los cuadritos.
- **Coloreo:** pintar los cuadritos con un patrón (por ejemplo, blanco y negro alternados, como el ajedrez) para contar algo.
  [[M18-coloreo]]
- **Dado normal:** cubo con caras $1$ a $6$; las caras **opuestas** suman $7$ ($1$–$6$, $2$–$5$, $3$–$4$).
  [[M18-dado]]
- **Cubo de $n \times n \times n$:** armado con $n^3$ cubitos.

## Para qué sirve y cuál es el objetivo

Para decir "**sí se puede**" basta mostrar un cubrimiento. Para decir "**no se puede**" no sirve probar: hay que encontrar una razón, y la mejor suele ser un **coloreo** que cada pieza respeta. El objetivo es encontrar esa razón.

**Un ejemplo muy simple.** Un tablero de $3 \times 3$ tiene $9$ cuadritos. Cada dominó tapa $2$. Como $9$ es impar, no se puede cubrir con dominós.

## La receta

1. Cuenta cuadritos: si el total no es múltiplo del tamaño de la pieza, es imposible.
2. Si el conteo no basta, **colorea**: ajedrez para dominós, rayas o diagonales para piezas más largas.
3. Mira cuántos cuadritos de cada color tapa **cada** pieza y compáralo con el tablero.
4. Con dados, usa que opuestas suman $7$. Con cubos pintados, clasifica cubitos por cuántas caras quedan afuera.

## Cómo saber si lo hiciste bien

- Si dices "se puede", dibuja el cubrimiento completo.
- Si dices "no se puede", tu argumento debe valer para **cualquier** forma de poner las piezas.
- En cubos pintados, los grupos deben sumar $n^3$.

## Ejemplo 1: el tablero sin dos esquinas

**Problema.** A un tablero de ajedrez de $8 \times 8$ se le quitan dos esquinas opuestas. ¿Se puede cubrir con $31$ dominós?

[[M18-ej-esquinas]]

**Paso 1, contar.** Quedan $62$ cuadritos, y $31$ dominós tapan $62$. El conteo no lo prohíbe.

**Paso 2, colorear.** Pinta como ajedrez. Dos esquinas opuestas son del **mismo** color: si las dos son blancas, quedan $30$ blancas y $32$ negras.

**Paso 3, qué tapa un dominó.** Dos cuadritos vecinos siempre son de colores distintos: cada dominó tapa una blanca y una negra.

**Paso 4, contradicción.** $31$ dominós taparían $31$ blancas y $31$ negras, pero hay $30$ blancas. No se puede.

> **Qué aprender:** un coloreo que cada pieza respeta convierte "no encuentro cómo" en "es imposible".

## Ejemplo 2: contar caras de un cubo pintado

**Problema.** Un cubo de $4 \times 4 \times 4$ se pinta por fuera y se corta en $64$ cubitos. ¿Cuántos cubitos tienen exactamente $0$, $1$, $2$ y $3$ caras pintadas?

[[M18-ej-cubo]]

**Paso 1, tres caras.** Solo las esquinas: un cubo tiene $8$.

**Paso 2, dos caras.** Las aristas sin sus esquinas. Cada arista tiene $4$ cubitos; quitando las dos puntas quedan $2$. Un cubo tiene $12$ aristas: $24$.

**Paso 3, una cara.** El centro de cada cara: un cuadrado de $2 \times 2$, o sea $4$. Por $6$ caras: $24$.

**Paso 4, ninguna.** El interior: un cubo de $2 \times 2 \times 2 = 8$.

**Paso 5, comprobar.** $8 + 24 + 24 + 8 = 64$. ✓

> **Qué aprender:** clasifica por posición (esquina, arista, cara, interior). Los grupos deben sumar el total.

## Ejemplo 3: dados apilados

**Problema.** Se apilan $3$ dados normales en una torre sobre la mesa. ¿Cuánto suman todas las caras que **no** se ven (la de abajo de cada dado y la de arriba de los dos de abajo), si la cara de arriba de la torre es un $5$?

[[M18-ej-torre]]

**Paso 1, qué caras se esconden.** Cada dado de abajo y del medio esconde su cara de arriba y su cara de abajo: son opuestas, suman $7$. El dado de arriba esconde solo la de abajo, opuesta al $5$: es un $2$.

**Paso 2, sumar.** $7 + 7 + 2 = 16$.

> **Qué aprender:** con dados, piensa en pares de caras opuestas: siempre suman $7$.

## Ejemplo 4: triminós rectos

**Problema.** A un tablero de $4 \times 4$ se le quita la casilla de la fila $1$, columna $2$. ¿Se puede cubrir lo que queda con triminós rectos ($1 \times 3$)?

**Paso 1, contar.** Quedan $15$ casillas y cada triminó tapa $3$: harían falta $5$. El conteo no lo prohíbe.

**Paso 2, colorear en diagonal.** A la casilla de fila $f$ y columna $c$ (de $1$ a $4$) dale el número "resto de $f + c$ al dividir entre $3$": $0$, $1$ o $2$. Un triminó recto tapa tres casillas seguidas, horizontales o verticales, y ahí $f + c$ toma tres valores seguidos: tapa **una casilla de cada número**.

[[M18-ej-diagonal]]

**Paso 3, contar en el tablero completo.** $f + c$ va de $2$ a $8$. Cuántas casillas tienen cada suma: $2$: una; $3$: dos; $4$: tres; $5$: cuatro; $6$: tres; $7$: dos; $8$: una. Número $0$ (sumas $3$ y $6$): $2 + 3 = 5$. Número $1$ (sumas $4$ y $7$): $3 + 2 = 5$. Número $2$ (sumas $2$, $5$, $8$): $1 + 4 + 1 = 6$.

**Paso 4, quitar la casilla.** La casilla quitada tiene $f + c = 3$, número $0$. Quedan $4$, $5$ y $6$ casillas de los números $0$, $1$, $2$.

**Paso 5, contradicción.** Cinco triminós taparían exactamente $5$ de cada número, pero solo hay $4$ con el $0$. No se puede.

**Paso 6, cuidado con la esquina.** Si en cambio quitas la esquina (fila $1$, columna $1$, suma $2$, número $2$) quedan $5$, $5$, $5$, y de hecho **sí** se puede: tapa la fila $1$ con un triminó horizontal en las columnas $2$ a $4$, la columna $1$ con uno vertical en las filas $2$ a $4$, y las filas $2$, $3$, $4$ con uno horizontal cada una en las columnas $2$ a $4$.

> **Qué aprender:** para piezas de largo $3$, colorea con $3$ números en diagonal: cada pieza tapa uno de cada número. Si el coloreo no lo prohíbe, busca el cubrimiento.

## Ejemplo 5: armar con poliminós

**Problema.** ¿De cuántas formas se puede cubrir un rectángulo de $2 \times 6$ con triminós en forma de L (tres cuadritos en esquina)?

[[M18-ej-eles]]

**Paso 1, cómo es una L.** Una L ocupa siempre dos columnas vecinas: dos casillas en una y una en la otra.

**Paso 2, la columna 1.** Sus dos casillas no pueden ir en dos L distintas: cada una tendría su otra parte (dos casillas) en la columna $2$, y la columna $2$ solo tiene dos casillas para cuatro. Así una sola L tapa la columna $1$ completa y una casilla de la columna $2$ (la de arriba o la de abajo: $2$ formas).

**Paso 3, la columna 2.** Le queda una casilla libre. La L que la tapa no puede volver a la columna $1$ (está llena), así que ocupa esa casilla y las dos de la columna $3$. Las columnas $1$ a $3$ quedan llenas exactamente, y la forma la decidió el paso 2.

**Paso 4, repetir.** Las columnas $4$ a $6$ son otro $2 \times 3$ con el mismo razonamiento: $2$ formas. Total $2 \cdot 2 = 4$.

> **Qué aprender:** empieza por la orilla: la primera columna tiene pocas opciones y obliga todo lo demás.

## Inténtalo tú

Un cubo de $3 \times 3 \times 3$ se pinta por fuera y se corta en $27$ cubitos. ¿Cuántos tienen exactamente dos caras pintadas?

[[M18-try-cubo]]

<details><summary>Pista</summary>

Aristas sin las esquinas: cada una tiene $3 - 2 = 1$ cubito.

</details>

## Para profundizar

- Apuntes de combinatoria en [OMA Foros](https://omaforos.com.ar/viewforum.php?f=5).
