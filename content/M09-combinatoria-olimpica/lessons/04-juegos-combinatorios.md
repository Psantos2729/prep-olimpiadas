# Juegos combinatorios: Nim y la teoría de Sprague–Grundy

En los juegos de dos jugadores sin azar, donde los dos ven todo y pierde quien no puede mover, siempre uno de los dos tiene estrategia ganadora. Esta lección da el método general para encontrarla: el Nim, la suma XOR, y los números de Grundy que convierten cualquier juego de este tipo en un montón de Nim.

## Las palabras que vamos a usar

- **Juego imparcial:** los dos jugadores tienen las mismas jugadas disponibles; el juego termina siempre; pierde quien no puede mover.
- **Posición P** (gana el **p**revio, el que acaba de mover) y **posición N** (gana el que mueve ahora, el **n**uevo). Son las "perdedoras" y "ganadoras" de la lección de juegos de El Inicio.
- **Nim:** varios montones de fichas; en cada turno se quitan cuantas fichas se quiera (al menos una) de **un** montón.
  [[M09-nim]]
- **XOR** ($\oplus$): sumar en binario **sin llevar**. $5 \oplus 3$: $101 \oplus 011 = 110 = 6$.
- **mex** de un conjunto: el menor entero $\ge 0$ que **no** está en él. $\operatorname{mex}\{0, 1, 3\} = 2$.

## Los dos teoremas

1. **Bouton (Nim).** Una posición de Nim con montones $a_1, \dots, a_k$ es P si y solo si $a_1 \oplus a_2 \oplus \cdots \oplus a_k = 0$.
2. **Sprague–Grundy.** A cada posición se le asigna un número $g$ = mex de los $g$ de las posiciones a las que se puede mover. La posición es P si y solo si $g = 0$. Y si un juego es la **suma** de varios juegos (en cada turno mueves en uno solo), su número es el XOR de los números.

**Un ejemplo muy simple.** Nim con montones $1$ y $1$: $1 \oplus 1 = 0$, posición P. En efecto, quien mueve deja un solo montón de $1$, y el rival lo toma y gana.

## Para qué sirve y cuál es el objetivo

Muchos juegos de olimpiada son Nim disfrazado, o una suma de juegos pequeños. El objetivo es **calcular los números de Grundy de las piezas** (con una tabla, desde las posiciones finales), juntarlos con XOR y decidir.

## La receta

1. Identifica las posiciones finales (sin jugadas): tienen $g = 0$.
2. Calcula $g$ hacia atrás con el mex. Busca el patrón.
3. Si el juego se parte en piezas independientes, haz XOR de sus $g$.
4. Para ganar: desde una posición con $g \ne 0$, mueve a una con $g = 0$.

## Cómo saber si lo hiciste bien

- Desde una posición P, **ninguna** jugada debe llevar a otra P.
- Desde una N, **alguna** jugada debe llevar a una P.
- Comprueba el patrón de $g$ con dos o tres valores más de los que usaste para encontrarlo.

## Ejemplo 1: ganar al Nim

**Problema.** Montones de $3$, $4$ y $5$. ¿Quién gana y cuál es la buena jugada?

[[M09-ej-nim]]

**Paso 1, XOR.** $3 = 011$, $4 = 100$, $5 = 101$. $011 \oplus 100 = 111$, y $111 \oplus 101 = 010 = 2$. No es $0$: gana quien mueve.

**Paso 2, buscar la jugada.** Hay que cambiar un montón $a$ por $a \oplus 2$ y que eso sea menor que $a$. $3 \oplus 2 = 1 < 3$ ✓.

**Paso 3, jugar.** Deja el montón de $3$ en $1$: montones $1, 4, 5$, y $1 \oplus 4 \oplus 5 = 0$.

> **Qué aprender:** la jugada ganadora deja XOR igual a $0$.

## Ejemplo 2: por qué funciona Bouton

**Problema.** Explica por qué desde XOR $0$ toda jugada deja XOR distinto de $0$, y desde XOR distinto de $0$ hay una jugada que deja $0$.

**Paso 1, desde $0$.** Cambiar un solo montón $a$ por $a' \ne a$ cambia el XOR en $a \oplus a' \ne 0$. Así deja de ser $0$.

**Paso 2, desde $s \ne 0$.** Mira el bit más alto de $s$. Algún montón $a$ tiene ese bit en $1$. Entonces $a \oplus s$ tiene ese bit en $0$ y los bits más altos iguales: $a \oplus s < a$. Cambiar $a$ por $a \oplus s$ es una jugada válida, y el nuevo XOR es $s \oplus a \oplus (a \oplus s) = 0$.

**Paso 3, conclusión.** El juego termina con todos los montones en $0$ (XOR $0$), así que quien deja siempre XOR $0$ hace la última jugada.

> **Qué aprender:** una posición es P si toda jugada va a N y N si alguna va a P; Bouton es exactamente eso.

## Ejemplo 3: un juego de restas

**Problema.** Un montón de $n$ fichas; se quitan $1$, $3$ o $4$. Pierde quien no puede mover. Calcula $g(n)$ para $n = 0, \dots, 10$.

[[M09-ej-grundy]]

**Paso 1, el final.** $g(0) = 0$.

**Paso 2, tabla.** $g(1) = \operatorname{mex}\{g(0)\} = 1$. $g(2) = \operatorname{mex}\{g(1)\} = 0$. $g(3) = \operatorname{mex}\{g(2), g(0)\} = 1$. $g(4) = \operatorname{mex}\{g(3), g(1), g(0)\} = 2$. $g(5) = \operatorname{mex}\{g(4), g(2), g(1)\} = 3$. $g(6) = \operatorname{mex}\{g(5), g(3), g(2)\} = 2$. $g(7) = \operatorname{mex}\{g(6), g(4), g(3)\} = 0$.

**Paso 3, el patrón.** Siguiendo: $g(8) = 1$, $g(9) = 0$, $g(10) = 1$. Se repite cada $7$: $0, 1, 0, 1, 2, 3, 2$.

**Paso 4, posiciones P.** $n \equiv 0$ o $2 \pmod 7$.

> **Qué aprender:** los números de Grundy de un juego de restas se vuelven periódicos.

## Ejemplo 4: una suma de juegos

**Problema.** Tres montones de $5$, $7$ y $9$ fichas. En cada turno se elige un montón y se le quitan $1$, $3$ o $4$ fichas. ¿Quién gana?

[[M09-ej-suma-juegos]]

**Paso 1, cada montón.** Del ejemplo anterior (periodo $7$): $g(5) = 3$, $g(7) = 0$, $g(9) = g(2) = 0$.

**Paso 2, XOR.** $3 \oplus 0 \oplus 0 = 3 \ne 0$: gana quien mueve.

**Paso 3, la jugada.** Hay que llevar el montón de $5$ a uno con $g = 0$: quitando $3$ queda $2$, y $g(2) = 0$. ✓

> **Qué aprender:** con varios montones independientes, calcula cada $g$ y haz XOR.

## Ejemplo 5: Nim disfrazado

**Problema.** En una fila de casillas hay fichas en las casillas $3$, $7$ y $12$ (numeradas desde $1$). En cada turno se mueve una ficha hacia la izquierda las casillas que se quiera (al menos una), sin salir de la fila. Las fichas pueden pasar unas sobre otras y compartir casilla. Pierde quien no puede mover. ¿Quién gana?

[[M09-ej-fila]]

**Paso 1, traducir.** Una ficha en la casilla $c$ puede moverse $1, 2, \dots, c - 1$ casillas: es un montón de $c - 1$ fichas, y mover $k$ casillas es quitar $k$. Montones $2$, $6$, $11$.

**Paso 2, XOR.** $010 \oplus 110 = 100$; $100 \oplus 1011 = 1111 = 15$. Gana quien mueve.

**Paso 3, la jugada.** $11 \oplus 15 = 4 < 11$: lleva la ficha de la casilla $12$ a la casilla $5$ (montón $4$). Queda $2 \oplus 6 \oplus 4 = 0$. ✓

> **Qué aprender:** si las piezas no interactúan, cada una es un montón de Nim.

## Inténtalo tú

Nim con montones $2$, $5$, $6$. ¿Es posición P o N? Si es N, ¿cuál es la jugada ganadora?

<details><summary>Pista</summary>

$2 \oplus 5 \oplus 6 = 1$. Busca un montón $a$ con $a \oplus 1 < a$.

</details>

## Para profundizar

- Apuntes de combinatoria en [OMA Foros](https://omaforos.com.ar/viewforum.php?f=5).
