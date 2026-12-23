# Coloraciones y teselados

¿Se puede cubrir este tablero con estas piezas? Si sí, basta mostrar cómo. Si no, hay que **probar** que es imposible, y la herramienta favorita es pintar el tablero.

## Las palabras que vamos a usar

- **Teselar** (o cubrir): poner piezas sobre el tablero sin encimarlas, sin salirse y sin dejar huecos.
- **Dominó:** pieza de $1 \times 2$. **Tetrominó:** pieza de $4$ casillas (formas I, O, T, S, L).
  [[M09-tetrominos]]
- **Coloración:** asignar un color a cada casilla (o a cada punto).
- **Coloreo de ajedrez:** dos colores alternados; casillas vecinas tienen colores distintos.
  [[M18-coloreo]]
- **$i + j \bmod k$:** el resto de dividir $i + j$ entre $k$; sirve como "color" número $0, 1, \dots, k - 1$.
- **Balanceada:** una pieza que cubre la misma cantidad de cada color.

**Un ejemplo muy simple.** ¿Se puede cubrir un tablero de $3 \times 3$ con dominós? Un dominó cubre $2$ casillas, así que cualquier cantidad de dominós cubre un número par. Pero $3 \times 3 = 9$ es impar. No se puede. (Aquí bastó contar; en los ejemplos hará falta pintar.)

## Para qué sirve y cuál es el objetivo

Si **cada pieza** cubre siempre la misma cantidad de cada color, el tablero completo tendría que tener esa misma proporción. Si no la tiene, es imposible. El objetivo es **elegir la coloración** que haga a las piezas balanceadas y al tablero desbalanceado.

## Coloraciones útiles

- **Ajedrez:** para dominós, caballos, paridad.
- **Diagonal módulo $k$:** color de $(i, j)$ = $i + j \bmod k$. Una pieza recta de $1 \times k$ cubre un color de cada uno.
  [[M09-diagonal]]
- **Por bloques o por filas:** para piezas con formas especiales.

## La receta

1. Prueba la coloración de ajedrez. Cuenta cuánto cubre cada pieza de cada color.
2. Si las piezas son balanceadas, cuenta los colores del tablero.
3. Si no sale contradicción, prueba otra coloración (módulo $k$, por bloques).

## Cómo saber si lo hiciste bien

- ¿Revisaste **todas** las posiciones de la pieza (horizontal, vertical, girada)?
- ¿Contaste bien los colores del tablero? Hazlo fila por fila.

## Ejemplo 1: fichas de $1 \times 4$

**Problema.** Prueba que un tablero de $10 \times 10$ no se puede cubrir con fichas de $1 \times 4$.

**Paso 1, coloración.** Parte el tablero en $25$ bloques de $2 \times 2$ y pinta los **bloques** como ajedrez: $13$ bloques negros y $12$ blancos, o sea $52$ casillas negras y $48$ blancas.

[[M09-ej-bloques]]

**Paso 2, ficha horizontal que empieza en columna impar.** Cubre $2$ casillas de un bloque y $2$ del bloque vecino, que tiene el otro color: $2$ y $2$.

**Paso 3, ficha horizontal que empieza en columna par.** Cubre $1 + 2 + 1$ casillas de tres bloques seguidos de colores alternados: también $2$ y $2$. Las verticales, igual.

**Paso 4, contradicción.** $25$ fichas cubrirían $50$ negras y $50$ blancas, pero hay $52$ y $48$. $\blacksquare$

> **Qué aprender:** si la coloración simple no funciona (aquí módulo $4$ da $25$ de cada color), prueba **otra escala**.

## Ejemplo 2: líneas sin cortar

**Problema.** Un tablero de $6 \times 6$ se cubre con $18$ dominós. Prueba que hay una recta interior (entre dos filas o dos columnas) que no corta a ningún dominó.

**Paso 1, contar rectas.** $5$ entre filas y $5$ entre columnas: $10$ rectas interiores.

**Paso 2, una recta.** Deja de un lado $6k$ casillas: número par. Los dominós que no la cortan cubren de ese lado un número par de casillas (cada uno $2$ o $0$); cada dominó que la corta cubre exactamente $1$. Para que el total sea par, la cortan un número **par** de dominós: $0$ o al menos $2$.

[[M09-ej-rectas]]

**Paso 3, suponer lo contrario.** Si todas las rectas fueran cortadas, cada una por al menos $2$ dominós, y cada dominó corta una sola recta: harían falta al menos $20$ dominós.

**Paso 4, contradicción.** Hay $18$. $\blacksquare$

> **Qué aprender:** paridad más conteo: cada recta pide $0$ o $\ge 2$, y el total no alcanza.

## Ejemplo 3: dos puntos del mismo color

**Problema.** Cada punto del plano se pinta de rojo o azul. Prueba que hay dos puntos a distancia $1$ del mismo color.

**Paso 1, figura.** Un triángulo equilátero de lado $1$.

[[M09-ej-triangulo]]

**Paso 2, palomar.** $3$ vértices, $2$ colores: dos vértices tienen el mismo color, y están a distancia $1$. $\blacksquare$

> **Qué aprender:** para coloraciones del plano, busca una **figura pequeña** donde los colores no alcanzan.

## Ejemplo 4: el caballo en un tablero impar

**Problema.** Prueba que en un tablero de $5 \times 5$ un caballo no puede visitar todas las casillas exactamente una vez y volver a la de inicio.

**Paso 1, coloración.** Ajedrez. Cada salto de caballo **cambia de color**: suma $\pm 2$ a una coordenada y $\pm 1$ a la otra, así que $x + y$ cambia en un impar y cambia su paridad (M01, lección «Invariantes», ejemplo 5).

[[M09-ej-caballo]]

**Paso 2, recorrido cerrado.** Alterna negro, blanco, negro, blanco… y vuelve al inicio. Para cerrar, el número de casillas tiene que ser **par**.

**Paso 3, contradicción.** $5 \times 5 = 25$ es impar. $\blacksquare$

> **Qué aprender:** el coloreo de ajedrez convierte movimientos en **paridad**.

## Ejemplo 5: los cinco tetrominós

**Problema.** ¿Se puede cubrir un rectángulo de $4 \times 5$ usando exactamente una vez cada uno de los cinco tetrominós (I, O, T, S, L)?

**Paso 1, el rectángulo.** Ajedrez: $20$ casillas, $10$ de cada color.

**Paso 2, pieza por pieza.** I (recta), O (cuadrado), S y L cubren siempre $2$ y $2$ (dibújalas para comprobarlo). La T cubre $3$ de un color y $1$ del otro.

[[M09-ej-te]]

**Paso 3, total.** $2 + 2 + 2 + 2 + 3 = 11$ de un color y $9$ del otro.

**Paso 4, contradicción.** El rectángulo pide $10$ y $10$. No se puede. $\blacksquare$

> **Qué aprender:** revisa **pieza por pieza**; basta una desbalanceada.

## Inténtalo tú

Las casillas de un tablero de $3 \times 7$ se pintan de blanco o negro. Prueba que hay un rectángulo (con lados paralelos al tablero) cuyas cuatro esquinas son del mismo color.

[[M09-try-esquinas]]

<details><summary>Pista</summary>

Cada columna tiene dos casillas del mismo color en un par de filas. Hay $3$ pares de filas y $2$ colores: $6$ opciones para $7$ columnas.

</details>

## Para profundizar

- Yufei Zhao, [Tiling](https://yufeizhao.com/olympiad/tiling.pdf) (en inglés).
- Apuntes de OMA Foros: [Coloraciones](https://omaforos.com.ar/viewtopic.php?t=3296) y [Cubrir tableros](https://omaforos.com.ar/viewtopic.php?t=6817).
