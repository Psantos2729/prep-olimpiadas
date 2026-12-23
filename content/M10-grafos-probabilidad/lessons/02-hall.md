# Emparejamientos y el teorema de Hall

Tienes estudiantes y proyectos, y cada estudiante acepta algunos proyectos. ¿Se puede dar a cada uno un proyecto distinto? El teorema de Hall responde exactamente cuándo.

## Las palabras que vamos a usar

- **Grafo bipartito con lados $A$ y $B$:** los vértices están en dos grupos y las aristas siempre van de $A$ a $B$ (estudiantes y proyectos).
  [[M10-lados]]
- **Emparejamiento:** un conjunto de aristas **sin vértices en común**: cada estudiante con a lo más un proyecto y cada proyecto con a lo más un estudiante.
- **Emparejamiento que cubre $A$:** todos los de $A$ quedan emparejados. **Perfecto:** cubre $A$ y $B$.
- **$S \subseteq A$:** $S$ es un subconjunto de $A$ (un grupo de estudiantes).
- **$N(S)$:** los **vecinos** de $S$: todos los proyectos que acepta al menos un estudiante de $S$. **$|S|$**: cuántos elementos tiene $S$.
- **$d$-regular:** todos los vértices tienen grado $d$.

## El teorema de Hall

Hay un emparejamiento que cubre todo $A$ **si y solo si** para **cada** grupo $S \subseteq A$:
$$|N(S)| \ge |S|.$$
En palabras: cualquier grupo de estudiantes acepta, entre todos, al menos tantos proyectos como estudiantes hay en el grupo.

Que la condición es **necesaria** es obvio: los de $S$ necesitan $|S|$ proyectos distintos. Lo poderoso es que también **basta**.

**Un ejemplo muy simple.** Ana acepta $\{1, 2\}$, Beto $\{1\}$, Caro $\{2, 3\}$. Grupos: cada uno solo tiene al menos $1$ proyecto; $\{A, B\} \to \{1, 2\}$, $\{A, C\} \to \{1, 2, 3\}$, $\{B, C\} \to \{1, 2, 3\}$, todos $\to \{1, 2, 3\}$. Hall se cumple. Emparejamiento: Beto–$1$, Ana–$2$, Caro–$3$.

[[M10-emparejamiento]]

## Para qué sirve y cuál es el objetivo

Probar que existe una asignación **sin construirla**: basta revisar la condición de Hall para todo $S$. El objetivo es encontrar un argumento general (casi siempre contando aristas) que la pruebe para cualquier $S$.

## La receta

1. Arma el grafo bipartito: ¿quiénes son $A$, $B$ y las aristas?
2. Toma un $S \subseteq A$ **cualquiera**.
3. Cuenta las aristas que salen de $S$ y compáralas con las que pueden llegar a $N(S)$.
4. Concluye $|N(S)| \ge |S|$ y aplica Hall.

## Cómo saber si lo hiciste bien

- ¿Tomaste $S$ **arbitrario**, no uno particular?
- Para probar que **no** hay emparejamiento, basta **un** $S$ que viole la condición.

## Ejemplo 1: grafos regulares

**Problema.** Un grafo bipartito tiene lados $A$ y $B$ y cada vértice tiene grado exactamente $d \ge 1$. Prueba que tiene un emparejamiento perfecto.

[[M10-ej-regular]]

**Paso 1, tamaños.** Contando aristas desde $A$: $d|A|$. Desde $B$: $d|B|$. Así $|A| = |B|$, y cubrir $A$ es perfecto.

**Paso 2, $S$ cualquiera.** De $S$ salen $d|S|$ aristas, y todas llegan a $N(S)$.

**Paso 3, lo que cabe en $N(S)$.** A los vértices de $N(S)$ llegan en total $d|N(S)|$ aristas (contando también las que vienen de fuera de $S$).

**Paso 4, comparar.** $d|S| \le d|N(S)|$, así que $|S| \le |N(S)|$. Por Hall hay emparejamiento. $\blacksquare$

> **Qué aprender:** para verificar Hall, **cuenta aristas** entre $S$ y $N(S)$ de dos formas.

## Ejemplo 2: las cartas en montones

**Problema.** Una baraja de $52$ cartas ($13$ valores, $4$ palos) se reparte en $13$ montones de $4$. Prueba que se puede elegir una carta de cada montón de modo que salgan los $13$ valores.

[[M10-ej-cartas]]

**Paso 1, grafo.** $A$ = montones, $B$ = valores. Arista si el montón tiene alguna carta de ese valor.

**Paso 2, $S$ con $k$ montones.** Tienen $4k$ cartas en total.

**Paso 3, suponer que falla.** Si $|N(S)| \le k - 1$, todas esas cartas tendrían a lo más $k - 1$ valores; pero de cada valor hay solo $4$ cartas: a lo más $4(k - 1) < 4k$. Contradicción.

**Paso 4, Hall.** Hay un emparejamiento perfecto: cada montón con un valor distinto. $\blacksquare$

> **Qué aprender:** "elegir un representante distinto de cada grupo" es un **emparejamiento**.

## Ejemplo 3: cuando Hall falla

**Problema.** Cinco estudiantes eligen entre cinco proyectos; tres de ellos solo aceptan los proyectos $1$ o $2$. ¿Se puede asignar un proyecto distinto a cada estudiante?

[[M10-ej-falla]]

**Paso 1, el grupo problemático.** $S$ = esos tres. $N(S) = \{1, 2\}$.

**Paso 2, comparar.** $|N(S)| = 2 < 3 = |S|$.

**Paso 3, conclusión.** No se puede: tres personas no caben en dos proyectos. $\blacksquare$

> **Qué aprender:** para probar que **no** hay emparejamiento, basta **un** conjunto que viola Hall.

## Ejemplo 4: torres y líneas

**Problema.** En un tablero hay casillas marcadas. Prueba que el máximo número de marcas sin dos en la misma fila o columna es **a lo más** el mínimo número de filas y columnas que cubren todas las marcas. (De hecho son iguales: teorema de Kőnig.)

**Paso 1, grafo.** $A$ = filas, $B$ = columnas, una arista por cada marca (une su fila con su columna).

[[M10-ej-torres]]

**Paso 2, traducir.** Marcas sin dos en la misma fila o columna = emparejamiento. Filas y columnas que cubren todas las marcas = vértices que tocan todas las aristas.

**Paso 3, comparar.** Cada arista del emparejamiento necesita al menos uno de sus dos extremos en el cubrimiento, y no comparten extremos: cubrimiento $\ge$ emparejamiento.

**Paso 4, la igualdad.** Que se alcanza se prueba aplicando Hall a un grafo modificado (puedes intentarlo). $\blacksquare$

> **Qué aprender:** **máximo emparejamiento $=$ mínimo cubrimiento** en grafos bipartitos.

## Inténtalo tú

Prueba que en un grafo bipartito donde todos los vértices tienen grado $d \ge 1$, las aristas se pueden partir en $d$ emparejamientos perfectos.

<details><summary>Pista</summary>

El ejemplo 1 dice que un bipartito con todos los grados iguales a $d \ge 1$ tiene un emparejamiento perfecto: tómalo. Quítalo: queda un grafo $(d - 1)$-regular. Inducción.

</details>

## Para profundizar

- Po-Shen Loh, [materiales de olimpiada](https://math.cmu.edu/~ploh/olympiad.shtml), sesión de Hall (en inglés).
- Apunte de OMA Foros: [Emparejamientos y biyección](https://omaforos.com.ar/viewtopic.php?t=10163).
