# Cómo se juega un examen largo

Un examen de olimpiada típico tiene $3$ problemas en $4{,}5$ horas por día. No gana quien sabe más teoría sino quien usa mejor el tiempo. Este módulo es el último escalón: problemas reales de entrenamiento, con reloj.

## Las palabras que vamos a usar

- **Simulacro:** un examen de práctica con las mismas reglas que el real (mismo tiempo, sin ayuda).
- **Solución parcial:** un avance que no resuelve todo pero vale puntos: un caso, una cota, un ejemplo.
- **Cota:** una desigualdad que limita la respuesta ("hay a lo más $16$"). **Construcción:** un ejemplo concreto que muestra que se alcanza ("aquí hay uno con $16$").
- **Invariante:** algo que no cambia con los movimientos del problema (módulo M01).
- **Doble conteo:** contar lo mismo de dos maneras y comparar (módulo M08).

## Un plan para las 4,5 horas

1. **Primeros 20 minutos:** lee los tres problemas completos. Para cada uno escribe en una hoja aparte el área, qué piden exactamente y una primera idea.
2. **Casos pequeños** antes de cualquier teoría: $n = 1, 2, 3$, un tablero de $2 \times 2$, una figura bien dibujada.
3. **Rota cuando te trabes.** Si en 40 minutos no hay avance, pasa a otro problema y vuelve después. Volver con la cabeza fresca funciona más de lo que parece.
4. **Últimos 30 minutos:** escribe en limpio lo que tengas. Una solución parcial bien escrita da puntos; una idea brillante sin escribir no da nada.

**Un ejemplo muy simple.** Te piden la suma $1 + 3 + 5 + \dots + (2n - 1)$. Casos pequeños: $1$, $4$, $9$, $16$. Parecen cuadrados: conjetura $n^2$. Ahora sí, pruébalo (por inducción, módulo M00). En 3 minutos pasaste de nada a saber **qué** probar.

## Cómo saber si lo estás haciendo bien

- Al final de cada simulacro, ¿escribiste **algo** en cada problema?
- ¿Dejaste los últimos 30 minutos para escribir? Revisa la hora a la mitad del examen.

Los ejemplos de abajo vienen de los simulacros de Jóvenes Talento El Salvador. Cada uno muestra una de estas decisiones.

## Ejemplo 1: contar al revés

**Problema** (simulacro, día 1). En cada casilla de un tablero de $8 \times 8$ se escribe cuántos rectángulos (formados por casillas del tablero) la contienen. ¿Cuánto suman todos los números?

[[M15-ej-areas]]

**Paso 1, la decisión.** Contar casilla por casilla es largo. Mejor al revés: en vez de preguntar "¿cuántos rectángulos tiene cada casilla?", pregunta "¿cuántas casillas tiene cada rectángulo?".

**Paso 2, doble conteo.** Cada rectángulo suma $1$ en cada casilla que contiene, o sea, aporta su **área**. La suma pedida es la suma de las áreas de todos los rectángulos.

**Paso 3, partir el rectángulo.** Un rectángulo es un bloque de columnas seguidas por un bloque de filas seguidas, y su área es (ancho) $\times$ (alto). Al sumar sobre todas las parejas, sale $\left(\sum \text{anchos}\right) \cdot \left(\sum \text{altos}\right) = \left(\sum \text{largos de bloques}\right)^2$.

**Paso 4, los bloques.** En $8$ columnas, un bloque de largo $L$ puede empezar en $9 - L$ lugares. Suma: $\sum_{L=1}^{8} L(9 - L) = 1\cdot8 + 2\cdot7 + 3\cdot6 + 4\cdot5 + 5\cdot4 + 6\cdot3 + 7\cdot2 + 8\cdot1 = 120$.

**Paso 5, resultado.** $120^2 = 14400$. $\blacksquare$

> **Qué aprender:** doble conteo. Si sumar por filas es feo, suma por columnas.

## Ejemplo 2: buscar el invariante primero

**Problema** (simulacro, día 4). En la pizarra hay tres números. Un paso elige uno, $c$, y lo cambia por $2a + 2b - c$, donde $a$ y $b$ son los otros dos. ¿Se puede pasar de $\{20, 21, 24\}$ a $\{11, 12, 13\}$?

**Paso 1, la decisión.** Antes de probar pasos al azar, busca qué no cambia.

**Paso 2, módulo 2.** $2a + 2b$ es par, así que $2a + 2b - c$ tiene la misma paridad que $-c$, que es la de $c$. Cada número cambiado conserva su paridad.

**Paso 3, contar paridades.** Al principio: $20$, $24$ pares y $21$ impar (dos pares, un impar). Al final: $11$, $13$ impares y $12$ par (un par, dos impares).

**Paso 4, conclusión.** El número de pares no cambia nunca, y debería pasar de $2$ a $1$. No se puede. $\blacksquare$

> **Qué aprender:** cuando preguntan "¿se puede llegar?" y la respuesta parece no, casi siempre hay un invariante. Pruébalo con restos pequeños.

## Ejemplo 3: acotar y construir

**Problema** (IMO 1977 P2). En una sucesión finita de reales, la suma de cualesquiera $7$ términos consecutivos es negativa y la de cualesquiera $11$ es positiva. ¿Cuántos términos puede tener, como máximo?

**Paso 1, las dos mitades.** Un "máximo" se responde con una **cota** (no puede haber más) y una **construcción** (sí hay una con tantos).

**Paso 2, cota.** Supón que hay $17$ términos $a_1, \dots, a_{17}$. Arma una tabla de $7$ filas y $11$ columnas con $a_{i+j-1}$ en la fila $i$, columna $j$ (el índice va de $1$ a $17$).

**Paso 3, sumar de dos formas.** Cada fila son $11$ términos seguidos: suma positiva, así que el total es positivo. Cada columna son $7$ seguidos: suma negativa, así que el total es negativo. Contradicción: hay a lo más $16$.

**Paso 4, construcción.** $5, 5, -13, 5, 5, 5, -13, 5, 5, -13, 5, 5, 5, -13, 5, 5$. Comprueba: cada $7$ seguidos tienen dos $-13$ y cinco $5$: $25 - 26 = -1 < 0$; cada $11$ seguidos tienen tres $-13$ y ocho $5$: $40 - 39 = 1 > 0$.

**Paso 5, respuesta.** $16$. $\blacksquare$

> **Qué aprender:** escribe la cota y el ejemplo con su título. Si solo tienes una, escríbela igual: vale puntos.

## Ejemplo 4: suponer lo contrario y sumar todo

**Problema** (simulacro, examen 1). Los números $1, 2, \dots, 9$ se colocan alrededor de un círculo. Prueba que hay tres vecinos seguidos que suman al menos $16$.

[[M15-ej-ternas]]

**Paso 1, suponer lo contrario.** Todas las sumas de tres vecinos son $\le 15$.

**Paso 2, sumar todas.** Hay $9$ ternas de vecinos y cada número está en $3$ de ellas. La suma de las $9$ ternas es $3 \cdot (1 + \dots + 9) = 3 \cdot 45 = 135$. Y es $\le 9 \cdot 15 = 135$.

**Paso 3, la igualdad.** Como $135 \le 135$ es justo, todas las ternas valen exactamente $15$.

**Paso 4, otra contradicción.** Dos ternas vecinas: $a_i + a_{i+1} + a_{i+2} = 15 = a_{i+1} + a_{i+2} + a_{i+3}$, así que $a_i = a_{i+3}$. Pero los nueve números son distintos. $\blacksquare$

> **Qué aprender:** cuando la suma total queda justa, el caso de igualdad suele ser imposible por otra razón. Ahí está la segunda mitad de la prueba.

## Inténtalo tú

Una rana salta en puntos de coordenadas enteras, siempre con saltos de longitud exactamente $5$. ¿Por qué no puede ir de $(0, 0)$ a $(1, 0)$ en un número par de saltos?

<details><summary>Pista</summary>

Los saltos posibles son $(\pm5, 0)$, $(0, \pm5)$, $(\pm3, \pm4)$, $(\pm4, \pm3)$: en todos, $x + y$ cambia en un número impar. Mira la paridad de $x + y$ después de cada salto.

</details>

## Para profundizar

- Evan Chen, [archivo de exámenes con soluciones](https://web.evanchen.cc/problems.html) (en inglés): IMO y USAMO con soluciones cortas.
- [OMA Foros](https://omaforos.com.ar/archivo.php?id=8): enunciados de la OMA para simulacros en español.
