# Emparejamientos y el teorema de Hall

En un grafo **bipartito** con lados $A$ y $B$, un **emparejamiento** es un conjunto de aristas sin vértices en común. Queremos saber cuándo se puede emparejar **todo** $A$.

**Teorema de Hall.** Hay un emparejamiento que cubre todo $A$ si y solo si, para cada subconjunto $S \subseteq A$, el conjunto $N(S)$ de vecinos de $S$ cumple $|N(S)| \ge |S|$.

Que la condición es necesaria es obvio (los de $S$ necesitan $|S|$ parejas distintas). Lo poderoso es que **basta**.

## Ejemplo 1: grafos regulares

**Problema.** Un grafo bipartito tiene lados $A$ y $B$ y cada vértice tiene grado exactamente $d \ge 1$. Prueba que tiene un emparejamiento perfecto.

**Solución.** Contando aristas, $d|A| = d|B|$, así que $|A| = |B|$. Sea $S \subseteq A$. De $S$ salen $d|S|$ aristas, todas hacia $N(S)$, y a $N(S)$ llegan en total $d|N(S)|$ aristas. Así $d|S| \le d|N(S)|$, y vale Hall. $\blacksquare$

> **Qué aprender:** para verificar Hall, **cuenta aristas** entre $S$ y $N(S)$ de dos formas.

## Ejemplo 2: las cartas en montones

**Problema.** Una baraja de $52$ cartas ($13$ valores, $4$ palos) se reparte en $13$ montones de $4$. Prueba que se puede elegir una carta de cada montón de modo que salgan los $13$ valores.

**Solución.** Grafo bipartito: montones a un lado, valores al otro, unidos si el montón tiene una carta de ese valor. Si $k$ montones juntos tuvieran menos de $k$ valores, tendrían $4k$ cartas con a lo más $k - 1$ valores, es decir a lo más $4(k - 1)$ cartas. Absurdo. Por Hall hay un emparejamiento perfecto. $\blacksquare$

> **Qué aprender:** traduce "elegir un representante distinto de cada grupo" a un **emparejamiento**.

## Ejemplo 3: cuando Hall falla

**Problema.** Cinco estudiantes eligen entre cinco proyectos: tres de ellos solo aceptan los proyectos $1$ o $2$. ¿Se puede asignar un proyecto distinto a cada estudiante?

**Solución.** No: con $S$ igual a esos tres estudiantes, $|N(S)| = 2 < 3$. $\blacksquare$

> **Qué aprender:** para probar que **no** hay emparejamiento, basta exhibir **un** conjunto que viola Hall.

## Ejemplo 4: torres y líneas

**Problema.** En un tablero hay casillas marcadas. Prueba que el máximo número de marcas sin dos en la misma fila o columna es igual al mínimo número de filas y columnas que cubren todas las marcas (teorema de Kőnig).

**Solución (idea).** Grafo bipartito: filas a un lado, columnas al otro, y cada marca es una arista. Marcas "en torres que no se atacan" son un emparejamiento; filas y columnas que cubren todo son un conjunto de vértices que toca todas las aristas. Cada arista del emparejamiento necesita su propio vértice, así que el máximo es $\le$ el mínimo. Que son iguales se prueba aplicando Hall a un grafo modificado. $\blacksquare$

> **Qué aprender:** **máximo emparejamiento $=$ mínimo cubrimiento** en grafos bipartitos. Es una herramienta clásica para tableros.

## Inténtalo tú

Prueba que en un grafo bipartito donde todos los vértices tienen grado $d \ge 1$, las aristas se pueden partir en $d$ emparejamientos perfectos.

<details><summary>Pista</summary>

Por el ejemplo 1 hay un emparejamiento perfecto. Quítalo: queda un grafo $(d - 1)$-regular. Inducción.

</details>

## Para profundizar

- Po-Shen Loh, [materiales de olimpiada](https://math.cmu.edu/~ploh/olympiad.shtml), sesión de Hall (en inglés).
- Apunte de OMA Foros: [Emparejamientos y biyección](https://omaforos.com.ar/viewtopic.php?t=10163).
