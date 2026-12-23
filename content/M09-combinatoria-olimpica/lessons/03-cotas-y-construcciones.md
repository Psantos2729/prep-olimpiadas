# Cotas y construcciones

"¿Cuál es el **máximo** número de…?" es de las preguntas más comunes en combinatoria. Responderla bien exige **dos** pruebas distintas, y ninguna sirve sola.

## Las palabras que vamos a usar

- **Cota superior:** "nunca se puede más de $M$". Se prueba para **todas** las configuraciones posibles.
- **Construcción** (o ejemplo): una configuración concreta que **alcanza** $M$.
- **Máximo:** un $M$ con cota superior **y** construcción. Si solo tienes la cota, $M$ podría ser demasiado grande; si solo tienes el ejemplo, podría haber algo mejor.
- **Disjuntos:** grupos sin elementos en común.
- **Grafo:** puntos (personas) y líneas (parejas que se conocen). **Grado** de un punto: cuántas líneas salen de él. **Triángulo:** tres puntos unidos todos entre sí.
  [[M09-grafo]]

**Un ejemplo muy simple.** ¿Cuántas torres se pueden poner en un tablero de $8 \times 8$ sin que se ataquen? *Cota:* dos torres en la misma fila se atacan, y hay $8$ filas: a lo más $8$. *Construcción:* las $8$ casillas de la diagonal. Respuesta: $8$.

[[M09-torres]]

## Para qué sirve y cuál es el objetivo

El objetivo es encontrar el $M$ correcto y dar las dos pruebas. Truco: la construcción óptima suele indicar cómo partir en grupos para la cota, y al revés.

## La receta

1. Prueba casos chicos y busca un buen ejemplo: eso sugiere $M$.
2. Para la cota, parte todo en $M$ grupos donde **a lo más cabe uno** (palomar), o usa doble conteo.
3. Para mínimos: encuentra $M$ objetos **disjuntos** que necesiten cada uno su propio elemento.
4. Escribe las dos partes por separado.

## Cómo saber si lo hiciste bien

- ¿Tu cota vale para **cualquier** configuración, no solo para las que probaste?
- ¿Tu construcción cumple **todas** las condiciones? Revísala.
- ¿Cota y construcción dan el **mismo** número?

## Ejemplo 1: ninguno divide a otro

**Problema.** ¿Cuántos números se pueden elegir como máximo de $\{1, 2, \dots, 100\}$ de modo que ninguno divida a otro?

[[M09-ej-cadenas]]

**Paso 1, escribir cada número.** Todo número es $2^k \cdot m$ con $m$ impar (saca todos los doses). Ejemplo: $40 = 2^3 \cdot 5$.

**Paso 2, grupos.** Agrupa por la parte impar $m$. Hay $50$ impares entre $1$ y $99$: $50$ grupos. Ejemplo: el grupo de $m = 5$ es $\{5, 10, 20, 40, 80\}$.

**Paso 3, a lo más uno por grupo.** En un grupo, de dos números el menor divide al mayor (solo cambia la potencia de $2$). Así se elige a lo más uno de cada grupo: **cota $50$**.

**Paso 4, construcción.** $51, 52, \dots, 100$: son $50$, y el doble de cualquiera pasa de $100$, así que ninguno divide a otro.

**Paso 5, respuesta.** $50$. $\blacksquare$

> **Qué aprender:** la cota viene de partir en **cadenas** donde a lo más se toma uno de cada una.

## Ejemplo 2: reyes en paz

**Problema.** ¿Cuántos reyes se pueden poner como máximo en un tablero de $8 \times 8$ sin que dos se ataquen? (Un rey ataca las $8$ casillas que lo rodean.)

**Paso 1, cota.** Parte el tablero en $16$ bloques de $2 \times 2$. Dos reyes en un mismo bloque se tocan y se atacan: a lo más uno por bloque, **$16$**.

[[M09-ej-reyes]]

**Paso 2, construcción.** Pon reyes en las casillas con fila **y** columna impares: $4 \times 4 = 16$. Dos de ellos están separados por al menos una fila o columna vacía.

**Paso 3, respuesta.** $16$. $\blacksquare$

> **Qué aprender:** los bloques de la cota son **zonas donde cabe uno**.

## Ejemplo 3: marcar para atrapar dominós

**Problema.** ¿Cuál es el menor número de casillas que hay que marcar en un tablero de $8 \times 8$ para que todo dominó colocado en el tablero cubra al menos una casilla marcada?

**Paso 1, cota inferior.** El tablero se cubre con $32$ dominós **disjuntos**. Cada uno necesita una marca, y ninguna marca sirve a dos de ellos: al menos $32$.

**Paso 2, construcción.** Marca las casillas negras del ajedrez ($32$). Todo dominó cubre una negra y una blanca.

[[M09-ej-marcas]]

**Paso 3, respuesta.** $32$. $\blacksquare$

> **Qué aprender:** para mínimos, usa **objetos disjuntos** que necesitan cada uno su propio elemento.

## Ejemplo 4: grafos sin triángulos

**Problema.** En un grupo de $n$ personas no hay tres que se conozcan entre sí. Prueba que hay a lo más $\frac{n^2}{4}$ parejas de conocidos (teorema de Mantel).

**Paso 1, el más popular.** Sea $A$ quien tiene más conocidos, $d$ de ellos. Llama $G$ a ese grupo de $d$ personas.

**Paso 2, $G$ no tiene parejas internas.** Si dos de $G$ se conocieran, con $A$ formarían un triángulo.

**Paso 3, contar parejas.** Toda pareja de conocidos tiene al menos una persona **fuera** de $G$. Hay $n - d$ personas fuera, cada una con a lo más $d$ conocidos. Así hay a lo más $(n - d)d$ parejas.

**Paso 4, AM-GM.** $(n - d)d \le \left(\frac{(n - d) + d}{2}\right)^2 = \frac{n^2}{4}$.

**Paso 5, construcción.** Dos grupos de $\frac n2$ ($n$ par), donde cada persona conoce a todos los del **otro** grupo y a nadie del suyo: $\frac n2 \cdot \frac n2 = \frac{n^2}{4}$ parejas y ningún triángulo. $\blacksquare$

[[M09-ej-mantel]]

> **Qué aprender:** en grafos, el punto de **grado máximo** suele dar la cota.

## Ejemplo 5: alfiles

**Problema.** ¿Cuántos alfiles se pueden poner como máximo en un tablero de $8 \times 8$ sin que se ataquen? (Un alfil ataca en diagonal.)

**Paso 1, cota ingenua.** Hay $15$ diagonales en dirección $\nearrow$; en cada una cabe a lo más un alfil: $15$.

**Paso 2, mejorarla.** Dos de esas diagonales tienen una sola casilla: las esquinas superior izquierda e inferior derecha. Pero esas dos esquinas están en la **misma** diagonal de la otra dirección ($\searrow$), así que no pueden tener alfil las dos. Cota: $14$.

**Paso 3, construcción.** $8$ alfiles en la primera fila y $6$ en la última, sin sus esquinas. Ninguno comparte diagonal.

[[M09-ej-alfiles]]

**Paso 4, respuesta.** $14$. $\blacksquare$

> **Qué aprender:** si la cota ingenua no se alcanza, busca **qué grupos chocan entre sí**.

## Inténtalo tú

En un tablero de $8 \times 8$, ¿cuál es el menor número de casillas que hay que marcar para que toda ficha recta de $1 \times 4$ (horizontal o vertical) cubra alguna marcada?

<details><summary>Pista</summary>

Cota con $16$ fichas disjuntas. Construcción con las casillas donde $i + j$ es múltiplo de $4$.

</details>

## Para profundizar

- Rushil Mathur, [Combinatorics book](https://www.rushilmathur.com/combinatorics-book) (en inglés).
- Apuntes de OMA Foros: [Teorema de Turán](https://omaforos.com.ar/viewtopic.php?t=299) y [Principio del mínimo](https://omaforos.com.ar/viewtopic.php?t=844).
