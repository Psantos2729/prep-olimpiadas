# Cotas y construcciones

Muchos problemas preguntan "**¿cuál es el máximo (o mínimo)?**". Una solución completa tiene siempre dos partes, y ninguna sirve sola:

1. **Cota:** prueba que no se puede hacer mejor que $M$ (casi siempre con palomar, partición en grupos, o doble conteo).
2. **Construcción:** muestra un ejemplo que alcanza $M$.

Truco: la construcción óptima suele indicar cómo partir en grupos para la cota, y al revés.

## Ejemplo 1: ninguno divide a otro

**Problema.** ¿Cuántos números se pueden elegir como máximo de $\{1, 2, \dots, 100\}$ de modo que ninguno divida a otro?

**Solución.** **Cota:** cada número es $2^k \cdot m$ con $m$ impar. Agrupa según $m$: hay $50$ grupos (uno por impar $m \le 99$), y en cada grupo, de dos números uno divide al otro. Por palomar, se eligen a lo más $50$. **Construcción:** $51, 52, \dots, 100$; el doble de cualquiera pasa de $100$. Respuesta: $50$. $\blacksquare$

> **Qué aprender:** la cota viene de partir en **cadenas** donde a lo más se toma uno de cada una.

## Ejemplo 2: reyes en paz

**Problema.** ¿Cuántos reyes se pueden poner como máximo en un tablero de $8 \times 8$ sin que dos se ataquen?

**Solución.** **Cota:** parte el tablero en $16$ bloques de $2 \times 2$. Dos reyes en el mismo bloque se atacan, así que hay a lo más $16$. **Construcción:** reyes en las casillas con fila y columna impares. Respuesta: $16$. $\blacksquare$

> **Qué aprender:** los bloques de la cota son **"zonas donde cabe uno"**. Elige su forma mirando la pieza.

## Ejemplo 3: marcar para atrapar dominós

**Problema.** ¿Cuál es el menor número de casillas que hay que marcar en un tablero de $8 \times 8$ para que todo dominó colocado en el tablero cubra al menos una casilla marcada?

**Solución.** **Cota:** el tablero se cubre con $32$ dominós **disjuntos**, y cada uno necesita su propia marca: al menos $32$. **Construcción:** marca las casillas negras del ajedrez; todo dominó cubre una negra. Respuesta: $32$. $\blacksquare$

> **Qué aprender:** para mínimos, la cota se obtiene con **objetos disjuntos** que necesitan cada uno su propio elemento.

## Ejemplo 4: grafos sin triángulos

**Problema.** En un grupo de $n$ personas no hay tres que se conozcan entre sí. Prueba que hay a lo más $\frac{n^2}{4}$ parejas de conocidos (Mantel).

**Solución.** Sea $A$ la persona con más conocidos, $d$. Sus $d$ conocidos no se conocen entre sí (si no, habría triángulo). Así, cada pareja de conocidos tiene al menos una persona **fuera** de ese grupo de $d$. Hay $n - d$ personas fuera y cada una tiene a lo más $d$ conocidos, así que hay a lo más $(n - d)d \le \frac{n^2}{4}$ parejas (por AM-GM). La construcción: dos grupos de $\frac n2$ donde todos conocen a todos los del otro grupo y a nadie del suyo. $\blacksquare$

> **Qué aprender:** en grafos, el vértice de **grado máximo** suele dar la cota. La construcción extremal es casi siempre "bipartita equilibrada".

## Ejemplo 5: alfiles

**Problema.** ¿Cuántos alfiles se pueden poner como máximo en un tablero de $8 \times 8$ sin que se ataquen?

**Solución.** **Cota:** hay $15$ diagonales en una dirección ($\nearrow$) y en cada una cabe a lo más un alfil. Pero las dos diagonales de una sola casilla (las esquinas superior izquierda e inferior derecha) están en la misma diagonal de la otra dirección, así que no pueden tener alfil las dos: a lo más $14$. **Construcción:** $8$ alfiles en la primera fila y $6$ en la última (sin las esquinas). Respuesta: $14$. $\blacksquare$

> **Qué aprender:** si la cota ingenua no se alcanza, busca **qué grupos chocan entre sí** y réstalos.

## Inténtalo tú

En un tablero de $8 \times 8$, ¿cuál es el menor número de casillas que hay que marcar para que toda ficha recta de $1 \times 4$ (horizontal o vertical) cubra alguna marcada?

<details><summary>Pista</summary>

Cota con $16$ fichas disjuntas. Construcción con las casillas donde $i + j$ es múltiplo de $4$.

</details>

## Para profundizar

- Rushil Mathur, [Combinatorics book](https://www.rushilmathur.com/combinatorics-book) (en inglés).
- Apuntes de OMA Foros: [Teorema de Turán](https://omaforos.com.ar/viewtopic.php?t=299) y [Principio del mínimo](https://omaforos.com.ar/viewtopic.php?t=844).
