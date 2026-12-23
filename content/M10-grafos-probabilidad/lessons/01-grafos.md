# Grafos: grados, caminos y árboles

Amistades, partidos de un torneo, carreteras entre ciudades: todo eso son **grafos**. Dibujarlos como puntos y líneas hace visibles cosas que en palabras se pierden.

## Las palabras que vamos a usar

- **Grafo:** puntos llamados **vértices** y líneas llamadas **aristas**, cada una entre dos vértices distintos.
  [[M10-grafo]]
- **Vecinos:** dos vértices unidos por una arista. **Grado** $\deg(v)$: cuántos vecinos tiene $v$.
- **Camino:** una sucesión de vértices distintos donde cada uno es vecino del siguiente. Su **longitud** es su número de aristas.
  [[M10-camino]]
- **Ciclo:** un camino que vuelve a su inicio (al menos $3$ vértices). Es **impar** si tiene un número impar de aristas.
  [[M10-ciclo]]
- **Conexo:** de cualquier vértice se llega a cualquier otro por un camino.
  [[M10-no-conexo]]
- **Árbol:** un grafo conexo **sin ciclos**. **Hoja:** vértice de grado $1$.
  [[M10-arbol]]
- **Bipartito:** los vértices se pueden pintar de dos colores de modo que cada arista una colores distintos.
  [[M10-bipartito]]
- **Distancia** entre $x$ e $y$: la longitud del camino más corto entre ellos.

**Un ejemplo muy simple.** Ana conoce a Beto y a Caro; Beto conoce a Caro; Dani conoce solo a Caro. Vértices $A, B, C, D$; aristas $AB, AC, BC, CD$. Grados: $A = 2$, $B = 2$, $C = 3$, $D = 1$. Suma $8 = 2 \cdot 4$ aristas. Hay un ciclo $A, B, C$. $D$ es una hoja.

[[M10-ejemplo]]

## Hechos básicos

- **Apretones de manos:** la suma de los grados es $2 \times$ (número de aristas), porque cada arista suma $1$ al grado de sus dos extremos.
- **Árboles:** con $n$ vértices tienen exactamente $n - 1$ aristas y, si $n \ge 2$, al menos dos hojas.
- **Euler:** un grafo conexo tiene un recorrido cerrado que usa **cada arista una vez** si y solo si todos los grados son pares.
- **Bipartito** si y solo si no tiene ciclos impares.

## Para qué sirve y cuál es el objetivo

Traducir el problema a un grafo y usar estos hechos. El objetivo suele ser contar aristas, encontrar un camino o ciclo, o probar que no existe.

## La receta

1. Decide quiénes son los vértices y qué significa una arista.
2. Calcula grados y número de aristas.
3. Aplica el hecho que corresponda; si necesitas un vértice especial, toma el **camino más largo** o el de **grado máximo**.

## Cómo saber si lo hiciste bien

- ¿Tu grafo representa **exactamente** el problema (ni más ni menos relaciones)?
- Prueba tu argumento en un grafo de $4$ o $5$ vértices dibujado a mano.

## Ejemplo 1: los árboles tienen $n - 1$ aristas

**Problema.** Prueba que un árbol con $n$ vértices tiene $n - 1$ aristas.

**Paso 1, inducción.** Con $n = 1$: $0$ aristas. ✓ Supón que vale para $n - 1$.

**Paso 2, encontrar una hoja.** Toma un camino de longitud **máxima**, y sea $v$ su extremo. Si $v$ tuviera otro vecino además del anterior en el camino: si está fuera del camino, el camino se alarga (contradicción); si está dentro, hay un ciclo (contradicción). Así $\deg(v) = 1$: es hoja.

[[M10-ej-hoja]]

**Paso 3, quitarla.** Quita $v$ y su arista. Queda un grafo conexo y sin ciclos con $n - 1$ vértices: un árbol, con $n - 2$ aristas por hipótesis.

**Paso 4, devolverla.** $n - 2 + 1 = n - 1$. $\blacksquare$

> **Qué aprender:** el **camino más largo** es la herramienta estándar para encontrar hojas.

## Ejemplo 2: dibujar sin levantar el lápiz

**Problema.** ¿Se puede recorrer cada arista de un cubo exactamente una vez y volver al inicio?

[[M10-ej-cubo]]

**Paso 1, el grafo.** $8$ vértices (esquinas) y $12$ aristas; cada esquina tiene grado $3$.

**Paso 2, qué pide un recorrido cerrado.** Cada vez que pasas por un vértice entras por una arista y sales por otra: usas **dos**. Si vuelves al inicio, eso también vale ahí. Así cada grado debe ser par.

**Paso 3, contradicción.** Los grados son $3$, impares. No se puede. $\blacksquare$

> **Qué aprender:** con exactamente **dos** vértices impares hay un recorrido **abierto** que usa cada arista una vez.

## Ejemplo 3: ciclos impares

**Problema.** Prueba que si un grafo conexo no tiene ciclos de longitud impar, entonces es bipartito.

**Paso 1, pintar.** Fija un vértice $v$. Pinta cada vértice según si su distancia a $v$ es par (rojo) o impar (azul).

**Paso 2, suponer una arista mala.** Supón que $x$ e $y$, del mismo color, son vecinos.

**Paso 3, armar un recorrido cerrado.** Camino más corto de $v$ a $x$, la arista $xy$, y camino más corto de $y$ a $v$. Longitud: $d(x) + 1 + d(y)$. Como $d(x)$ y $d(y)$ tienen la misma paridad, esto es **impar**.

[[M10-ej-impar]]

**Paso 4, contradicción.** Un recorrido cerrado de longitud impar contiene un ciclo impar. $\blacksquare$

> **Qué aprender:** para colorear con dos colores, pinta por **distancia a un vértice fijo**.

## Ejemplo 4: dos grados iguales

**Problema.** Prueba que en todo grafo con $n \ge 2$ vértices hay dos vértices con el mismo grado.

[[M10-ej-grados]]

**Paso 1, valores posibles.** Cada grado está entre $0$ y $n - 1$: $n$ valores.

**Paso 2, descartar uno.** No pueden estar el $0$ y el $n - 1$ a la vez: el de grado $n - 1$ es vecino de todos, incluido el de grado $0$. Así hay a lo más $n - 1$ valores en uso.

**Paso 3, palomar.** $n$ vértices, $n - 1$ valores: dos coinciden. $\blacksquare$

> **Qué aprender:** palomar en grafos suele necesitar descartar **un valor** con un argumento extra.

## Ejemplo 5: grados grandes obligan a estar conectado

**Problema.** En un grafo con $n$ vértices, cada vértice tiene grado al menos $\frac{n - 1}{2}$. Prueba que el grafo es conexo.

**Paso 1, dos vértices cualesquiera.** Sean $x, y$. Si son vecinos, listo.

**Paso 2, si no lo son.** Sus vecinos están entre los otros $n - 2$ vértices. Cada uno tiene al menos $\frac{n - 1}{2}$.

**Paso 3, se cruzan.** $\frac{n-1}{2} + \frac{n-1}{2} = n - 1 > n - 2$: no caben sin compartir. Tienen un vecino común $z$, y $x, z, y$ es un camino. $\blacksquare$

[[M10-ej-vecino]]

> **Qué aprender:** dos conjuntos grandes dentro de uno chico **se cruzan**.

## Inténtalo tú

Prueba que un grafo con $n$ vértices y al menos $n$ aristas tiene un ciclo.

<details><summary>Pista</summary>

Si no tuviera ciclos, cada parte conexa sería un árbol, y $c$ árboles con $n$ vértices en total tienen $n - c$ aristas.

</details>

## Para profundizar

- Po-Shen Loh, [materiales de olimpiada](https://math.cmu.edu/~ploh/olympiad.shtml), sesiones de grafos (en inglés).
- Recopilación de problemas de grafos en [AoPS](https://www.aops.com/community/c6h601134) (en inglés).
