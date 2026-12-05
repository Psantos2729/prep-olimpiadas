# Coloraciones y teselados

Para probar que algo **no** se puede cubrir, se pinta el tablero de modo que cada pieza cubra siempre la misma cantidad de cada color. Si el tablero no tiene esa proporción, es imposible.

## Coloraciones útiles

- **Ajedrez** (dos colores alternados): dominós, caballos, paridad.
- **Diagonal módulo $k$:** pintar $(i, j)$ con el color $i + j \bmod k$. Una pieza recta de $1 \times k$ cubre un color de cada uno.
- **Por bloques o por filas:** para piezas con formas especiales (L, T).

## Ejemplo 1: fichas de $1 \times 4$

**Problema.** Prueba que un tablero de $10 \times 10$ no se puede cubrir con fichas de $1 \times 4$.

**Solución.** Divide el tablero en $25$ bloques de $2 \times 2$ y píntalos como un tablero de ajedrez: $13$ bloques negros y $12$ blancos, es decir $52$ casillas negras y $48$ blancas. Una ficha horizontal de $1 \times 4$ que empieza en una columna impar cubre $2$ casillas de cada uno de dos bloques vecinos (de colores distintos); si empieza en una columna par, cubre $1 + 2 + 1$ casillas de tres bloques seguidos, de colores alternados. En los dos casos cubre $2$ negras y $2$ blancas, y lo mismo con las verticales. Así $25$ fichas cubrirían $50$ y $50$. $\blacksquare$

> **Qué aprender:** si la coloración simple no funciona (aquí, módulo $4$ da $25$ de cada color), prueba **otra escala**.

## Ejemplo 2: líneas sin cortar

**Problema.** Un tablero de $6 \times 6$ se cubre con $18$ dominós. Prueba que hay una recta interior (entre dos filas o dos columnas) que no corta a ningún dominó.

**Solución.** Hay $10$ rectas interiores. Fija una: deja a un lado $6k$ casillas, un número par. Los dominós que no la cortan cubren un número par de esas casillas, y cada dominó que la corta cubre una. Así la corta un número **par** de dominós: $0$ o al menos $2$. Si todas fueran cortadas, harían falta $2 \cdot 10 = 20$ dominós distintos (cada dominó corta una sola recta). Pero hay $18$. $\blacksquare$

> **Qué aprender:** paridad más conteo: cada recta pide $0$ o $\ge 2$, y el total no alcanza.

## Ejemplo 3: dos puntos del mismo color

**Problema.** Cada punto del plano se pinta de rojo o azul. Prueba que hay dos puntos a distancia $1$ del mismo color.

**Solución.** Toma un triángulo equilátero de lado $1$. Sus tres vértices tienen solo dos colores, así que dos son iguales, y están a distancia $1$. $\blacksquare$

> **Qué aprender:** para "coloraciones del plano", busca una **figura pequeña** donde los colores no alcanzan.

## Ejemplo 4: el caballo en un tablero impar

**Problema.** Prueba que en un tablero de $5 \times 5$ un caballo no puede visitar todas las casillas exactamente una vez y volver a la casilla de inicio.

**Solución.** En el coloreo de ajedrez, el caballo **siempre cambia de color**. Un recorrido cerrado alterna colores, así que tiene tantas casillas negras como blancas y un número par de casillas. Pero hay $25$. $\blacksquare$

> **Qué aprender:** el coloreo de ajedrez convierte movimientos en **paridad**.

## Ejemplo 5: los cinco tetrominós

**Problema.** ¿Se puede cubrir un rectángulo de $4 \times 5$ usando exactamente una vez cada uno de los cinco tetrominós (I, O, T, S, L)?

**Solución.** Con el coloreo de ajedrez, el rectángulo tiene $10$ casillas de cada color. Las piezas I, O, S y L cubren siempre $2$ y $2$, pero la T cubre $3$ de un color y $1$ del otro. En total habría $9$ de un color y $11$ del otro. No se puede. $\blacksquare$

> **Qué aprender:** revisa **pieza por pieza** cuánto cubre de cada color: basta una pieza desbalanceada.

## Inténtalo tú

Las casillas de un tablero de $3 \times 7$ se pintan de blanco o negro. Prueba que hay un rectángulo (con lados paralelos al tablero) cuyas cuatro esquinas son del mismo color.

<details><summary>Pista</summary>

Cada columna tiene dos casillas del mismo color en un par de filas. Hay $3$ pares de filas y $2$ colores: $6$ opciones para $7$ columnas.

</details>

## Para profundizar

- Yufei Zhao, [Tiling](https://yufeizhao.com/olympiad/tiling.pdf) (en inglés).
- Apuntes de OMA Foros: [Coloraciones](https://omaforos.com.ar/viewtopic.php?t=3296) y [Cubrir tableros](https://omaforos.com.ar/viewtopic.php?t=6817).
