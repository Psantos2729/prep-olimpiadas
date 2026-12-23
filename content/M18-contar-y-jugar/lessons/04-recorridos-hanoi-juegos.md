# Recorridos, la torre de Hanoi y juegos

Tres clásicos que aparecen una y otra vez: dibujar una figura sin levantar el lápiz, mover una torre de discos y ganar un juego de dos jugadores. Los tres se resuelven con la misma actitud: probar casos chicos, encontrar el patrón y explicar **por qué** funciona.

## Las palabras que vamos a usar

- **Red** (o grafo): puntos (**vértices**) unidos por líneas (**aristas**).
- **Grado** de un vértice: cuántas aristas salen de él.
  [[M18-red]]
- **Recorrido de Euler:** camino que pasa por **todas las aristas** una sola vez (dibujar sin levantar el lápiz ni repetir trazo).
  [[M18-euler]]
- **Recorrido de Hamilton:** camino que pasa por **todos los vértices** una sola vez.
  [[M18-hamilton]]
- **Torre de Hanoi:** $n$ discos de tamaños distintos en una de tres varillas, del más grande abajo al más chico arriba. Se mueven de uno en uno, nunca uno grande sobre uno chico, y hay que pasar la torre a otra varilla.
  [[M18-hanoi]]
- **Posición ganadora:** desde ella, quien juega puede ganar haga lo que haga el rival. **Perdedora:** cualquier jugada deja al rival en una ganadora.

## Para qué sirve y cuál es el objetivo

Son modelos de muchos problemas: rutas, rompecabezas con pasos, juegos. El objetivo es decidir **sin probar todo**: con una regla (grados), una fórmula (Hanoi) o una estrategia (juegos).

**Un ejemplo muy simple.** Un cuadrado con sus dos diagonales: cada esquina tiene grado $3$. Veremos que con cuatro vértices de grado impar no se puede dibujar sin levantar el lápiz.

## Las reglas

1. **Euler:** una red conectada se puede recorrer pasando una vez por cada arista si tiene $0$ o $2$ vértices de grado impar. Con $2$, el camino empieza en uno y termina en el otro.
2. **Hanoi:** con $n$ discos hacen falta $2^n - 1$ movimientos, y no menos.
3. **Juegos:** una posición es perdedora si **toda** jugada lleva a una ganadora; es ganadora si **alguna** jugada lleva a una perdedora. Se calculan desde el final hacia atrás.

## La receta

1. Recorridos: anota el grado de cada vértice y cuenta los impares.
2. Hanoi y procesos con pasos: escribe cuántos pasos con $n = 1, 2, 3$ y busca cómo el caso $n$ usa el caso $n - 1$.
3. Juegos: marca las posiciones finales, ve hacia atrás marcando ganadoras y perdedoras, y busca el patrón. Si el tablero es simétrico, piensa en **copiar** al rival.

## Cómo saber si lo hiciste bien

- Si dices que hay recorrido, dibújalo.
- Comprueba tu fórmula de Hanoi con $n = 1$ ($1$ movimiento) y $n = 2$ ($3$).
- En un juego, revisa que desde cada posición perdedora **ninguna** jugada lleve a otra perdedora.

## Ejemplo 1: por qué importan los grados impares

**Problema.** Explica por qué una red con $4$ vértices de grado impar no se puede dibujar sin levantar el lápiz.

[[M18-red]]

**Paso 1, un vértice de en medio.** Si el lápiz pasa por un vértice sin empezar ni terminar ahí, cada vez que llega también sale: usa aristas de dos en dos. Su grado es par.

**Paso 2, quiénes pueden ser impares.** Solo el vértice donde empiezas y el vértice donde terminas pueden tener grado impar: a lo más $2$.

**Paso 3, conclusión.** Con $4$ impares es imposible. El cuadrado con diagonales no se puede.

> **Qué aprender:** contar entradas y salidas en cada vértice decide el problema sin probar caminos.

## Ejemplo 2: la casita

**Problema.** La "casita" es un cuadrado con sus dos diagonales y un techo triangular encima (el lado de arriba del cuadrado es la base del techo). ¿Se puede dibujar sin levantar el lápiz?

[[M18-ej-casita]]

**Paso 1, grados.** Esquinas de abajo: lado de abajo, lado vertical y una diagonal: $3$ cada una. Esquinas de arriba: lado de arriba, lado vertical, una diagonal y un lado del techo: $4$ cada una. Punta del techo: $2$. Centro (donde se cruzan las diagonales): $4$.

**Paso 2, contar impares.** Solo las dos esquinas de abajo: $2$. Sí se puede.

**Paso 3, dónde empezar.** En una esquina de abajo, y se termina en la otra.

> **Qué aprender:** con exactamente dos impares, empieza en uno de ellos.

## Ejemplo 3: la torre de Hanoi

**Problema.** ¿Cuántos movimientos hacen falta para mover una torre de $5$ discos?

**Paso 1, casos chicos.** $1$ disco: $1$ movimiento. $2$ discos: el chico a un lado, el grande al destino, el chico encima: $3$.

**Paso 2, cómo se arma el caso $n$.** Para mover el disco más grande, todos los demás ($n - 1$ discos) deben estar en la otra varilla. Entonces: mover $n - 1$ discos fuera, mover el grande, volver a poner los $n - 1$ encima. Si $h_n$ es el número de movimientos, $h_n = 2h_{n-1} + 1$.

[[M18-ej-hanoi]]

**Paso 3, calcular.** $h_1 = 1$, $h_2 = 3$, $h_3 = 7$, $h_4 = 15$, $h_5 = 31$.

**Paso 4, el patrón.** $1, 3, 7, 15, 31$ son $2^n - 1$. Sumar $1$ da $2, 4, 8, 16, 32$, que se duplica en cada paso igual que $h_n + 1 = 2(h_{n-1} + 1)$.

> **Qué aprender:** para procesos con pasos, encuentra cómo el caso grande usa el caso chico.

## Ejemplo 4: quitar fichas

**Problema.** Hay $20$ fichas. Dos jugadores, por turnos, quitan $1$, $2$ o $3$ fichas. Gana quien quita la última. ¿Quién gana si los dos juegan bien?

[[M18-ej-fichas]]

**Paso 1, desde el final.** Con $1$, $2$ o $3$ fichas, quien juega se las lleva todas y gana: ganadoras. Con $4$, quite lo que quite deja $3$, $2$ o $1$: perdedora.

**Paso 2, seguir.** Con $5$, $6$ o $7$ quitas lo justo para dejar $4$: ganadoras. Con $8$ solo puedes dejar $7$, $6$ o $5$: perdedora.

**Paso 3, el patrón.** Las perdedoras son los múltiplos de $4$. La estrategia: deja siempre un múltiplo de $4$. Si el rival quita $k$, tú quitas $4 - k$.

**Paso 4, respuesta.** $20$ es múltiplo de $4$: quien empieza está en perdedora. Gana el **segundo** jugador.

> **Qué aprender:** calcula ganadoras y perdedoras desde el final; el patrón aparece pronto.

## Ejemplo 5: copiar al rival

**Problema.** Dos jugadores ponen por turnos monedas iguales sobre una mesa redonda, sin encimarlas. Pierde quien ya no puede poner. ¿Quién gana?

**Paso 1, la jugada del centro.** El primero pone su moneda justo en el centro de la mesa.

**Paso 2, copiar.** Después, cada vez que el rival pone una moneda, el primero pone otra en el punto **simétrico** respecto al centro.

[[M18-ej-mesa]]

**Paso 3, siempre se puede copiar.** Si el lugar del rival estaba libre, su simétrico también lo estaba antes (la mesa ocupada es simétrica después de cada jugada del primero), y no choca con la moneda del rival porque el centro ya está ocupado.

**Paso 4, conclusión.** El primero siempre tiene jugada: quien se queda sin lugar es el segundo. Gana el **primero**.

> **Qué aprender:** en un tablero simétrico, copiar al rival es una estrategia ganadora. A veces hace falta una primera jugada que deje todo simétrico.

## Inténtalo tú

En el juego de las fichas, ahora se puede quitar $1$, $2$, $3$ o $4$ fichas, y hay $23$. ¿Quién gana y cuánto debe quitar en la primera jugada?

<details><summary>Pista</summary>

Calcula las perdedoras como en el ejemplo 4: ahora son los múltiplos de $5$.

</details>

## Para profundizar

- Apuntes de combinatoria en [OMA Foros](https://omaforos.com.ar/viewforum.php?f=5).
