# Grafos: grados, caminos y árboles

Un **grafo** son puntos (**vértices**) unidos por segmentos (**aristas**). El **grado** de un vértice es cuántas aristas salen de él. Casi cualquier situación con "parejas relacionadas" (amigos, partidas, rutas) es un grafo.

## Hechos básicos

- **Apretones de manos:** la suma de los grados es $2 \times$ (número de aristas).
- Un **árbol** es un grafo conexo sin ciclos. Con $n$ vértices tiene exactamente $n - 1$ aristas y al menos dos **hojas** (vértices de grado $1$) si $n \ge 2$.
- **Euler:** un grafo conexo tiene un circuito que usa cada arista una vez si y solo si todos los grados son pares.
- **Bipartito:** un grafo se puede pintar con dos colores sin aristas monocromáticas si y solo si no tiene ciclos impares.

## Ejemplo 1: los árboles tienen $n - 1$ aristas

**Problema.** Prueba que un árbol con $n$ vértices tiene $n - 1$ aristas.

**Solución.** Por inducción. Toma un camino de longitud máxima; su extremo $v$ es una hoja (si tuviera otro vecino, o el camino se alargaría o habría un ciclo). Quitar $v$ y su arista deja un árbol con $n - 1$ vértices, que por hipótesis tiene $n - 2$ aristas. Con la de $v$ son $n - 1$. $\blacksquare$

> **Qué aprender:** el **camino más largo** es la herramienta estándar para encontrar hojas y para probar que existen ciclos.

## Ejemplo 2: dibujar sin levantar el lápiz

**Problema.** ¿Se puede recorrer cada arista de un cubo exactamente una vez y volver al inicio?

**Solución.** En el grafo del cubo cada vértice tiene grado $3$, impar. Cada vez que el recorrido pasa por un vértice usa dos aristas (una de entrada, una de salida), así que un circuito necesita grados pares. No se puede. $\blacksquare$

> **Qué aprender:** con exactamente **dos** vértices impares hay un **camino** (no circuito) que usa cada arista una vez, empezando en uno y terminando en el otro.

## Ejemplo 3: ciclos impares

**Problema.** Prueba que si un grafo conexo no tiene ciclos de longitud impar, entonces es bipartito.

**Solución.** Fija un vértice $v$ y pinta cada vértice según la paridad de su distancia a $v$. Si dos vértices $x, y$ del mismo color estuvieran unidos, los caminos más cortos de $v$ a $x$ y a $y$ más la arista $xy$ formarían un camino cerrado de longitud impar, que contiene un ciclo impar. $\blacksquare$

> **Qué aprender:** para colorear con dos colores, pinta por **distancia a un vértice fijo**.

## Ejemplo 4: dos grados iguales

**Problema.** Prueba que en todo grafo con $n \ge 2$ vértices hay dos vértices con el mismo grado.

**Solución.** Los grados están entre $0$ y $n - 1$. Pero no pueden estar el $0$ y el $n - 1$ a la vez (el de grado $n - 1$ conoce a todos). Así hay a lo más $n - 1$ valores posibles para $n$ vértices, y por palomar dos coinciden. $\blacksquare$

> **Qué aprender:** palomar en grafos casi siempre necesita descartar **un valor** con un argumento extra.

## Ejemplo 5: grados grandes obligan a estar conectado

**Problema.** En un grafo con $n$ vértices, cada vértice tiene grado al menos $\frac{n - 1}{2}$. Prueba que el grafo es conexo.

**Solución.** Sean $x, y$ no vecinos. Cada uno tiene al menos $\frac{n-1}{2}$ vecinos entre los otros $n - 2$ vértices. Como $\frac{n-1}{2} + \frac{n-1}{2} = n - 1 > n - 2$, tienen un vecino común: están conectados por un camino de longitud $2$. $\blacksquare$

> **Qué aprender:** dos conjuntos grandes dentro de un conjunto chico **se cruzan**.

## Inténtalo tú

Prueba que un grafo con $n$ vértices y al menos $n$ aristas tiene un ciclo.

<details><summary>Pista</summary>

Si no tuviera ciclos, cada componente sería un árbol, y un bosque con $c$ componentes tiene $n - c$ aristas.

</details>

## Para profundizar

- Po-Shen Loh, [materiales de olimpiada](https://math.cmu.edu/~ploh/olympiad.shtml), sesiones de grafos (en inglés).
- Recopilación de problemas de grafos en [AoPS](https://www.aops.com/community/c6h601134) (en inglés).
