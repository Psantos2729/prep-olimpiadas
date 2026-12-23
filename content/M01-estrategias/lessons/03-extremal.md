# El principio extremal

Cuando hay muchos objetos y no sabes por cuál empezar, empieza por el **más extremo**: el más grande, el más chico, el que está más a la izquierda, el camino más largo. Ese objeto tiene propiedades especiales que los demás no tienen, porque **nada lo supera**.

## Las palabras que vamos a usar

- **Máximo / mínimo:** el valor más grande / más chico de una lista. "Tomar el máximo" es elegir el objeto que lo alcanza.
- **Existe el máximo (o mínimo):** en una cantidad **finita** de objetos, siempre hay uno más grande y uno más chico. Con infinitos no siempre: $1, \frac12, \frac13, \dots$ no tiene mínimo. Pero **todo conjunto no vacío de enteros positivos tiene mínimo**: esa es la regla que más usarás.
- **Minimalidad:** la propiedad de ser el más chico. "Contradicción con la minimalidad" = "encontré uno todavía más chico, y eso no puede ser".
- **Descenso infinito:** si de cada solución entera positiva fabricas otra **más chica**, no puede haber ninguna, porque los enteros positivos no bajan para siempre.
- **Desigualdad triangular:** en un triángulo, un lado es menor que la suma de los otros dos. Equivale a "la línea recta es el camino más corto".
- **Torneo:** cada par de jugadores juega una vez y uno gana (no hay empates).

## Para qué sirve y cuál es el objetivo

El objeto extremo te da una desigualdad gratis: "**nadie** es mayor que él". El objetivo es elegir **qué medir** para que esa desigualdad choque con lo que quieres descartar.

**Un ejemplo muy simple.** En una fila de personas de distintas estaturas, prueba que alguien es más alto que sus dos vecinos (o que su único vecino, si está en una punta). Toma a la persona **más alta** de toda la fila: nadie la supera, así que en particular es más alta que sus vecinos. Listo: no hubo que revisar a nadie más.

## La receta

1. Elige qué medir: tamaño, cantidad de victorias, longitud de un camino, suma de distancias…
2. Toma el objeto extremo y **justifica que existe** (finito, o enteros positivos).
3. Supón que no cumple lo pedido. Usa eso para construir algo **más extremo** todavía.
4. Contradicción: el extremo no se puede superar. Listo.

## Cómo saber si lo hiciste bien

- ¿Justificaste que el máximo o mínimo **existe**?
- ¿Usaste en algún renglón la frase "esto contradice que era el máximo/mínimo"?
- Si la idea falla, ¿probaste medir otra cosa? Elegir la medida correcta es casi todo el problema.

## Ejemplo 1: el rey del torneo

**Problema.** En un torneo cada par de jugadores se enfrenta una vez y no hay empates. Prueba que hay un jugador $R$ tal que cada otro jugador perdió contra $R$ o perdió contra alguien que perdió contra $R$.

[[M01-ej-rey]]

**Paso 1, qué medir.** Nos interesa alguien "fuerte": medimos **el número de victorias**. Son finitos jugadores, así que existe $R$ con el máximo de victorias.

**Paso 2, suponer que falla.** Supón que hay un jugador $X$ que no cumple: **no** perdió contra $R$ y **no** perdió contra nadie de los que perdieron contra $R$.

**Paso 3, traducir.** Sin empates, "no perdió" es "ganó". Así que $X$ le ganó a $R$ y le ganó a **todos** los que perdieron contra $R$.

**Paso 4, contar.** Si $R$ tiene $v$ victorias, $X$ le ganó a esos $v$ jugadores y además a $R$: tiene al menos $v + 1$ victorias.

**Paso 5, contradicción.** $R$ tenía el máximo, $v$. Imposible. $\blacksquare$

> **Qué aprender:** el extremo correcto es el que hace **imposible** el contraejemplo.

## Ejemplo 2: el promedio de los vecinos

**Problema.** En cada punto de coordenadas enteras del plano hay un entero positivo, y cada uno es el promedio de sus cuatro vecinos (arriba, abajo, izquierda, derecha). Prueba que todos son iguales.

**Paso 1, existe el mínimo.** Hay infinitos puntos, pero todos los valores son **enteros positivos**, así que hay un valor mínimo $m$, y algún punto $P$ lo tiene.

**Paso 2, mirar los vecinos.** El valor de $P$ es $m = \frac{a + b + c + d}{4}$, donde $a, b, c, d$ son los vecinos. Cada uno es $\ge m$ (porque $m$ es el mínimo).

[[M01-ej-vecinos]]

**Paso 3, todos valen $m$.** Si alguno fuera mayor que $m$, la suma $a + b + c + d$ sería mayor que $4m$ y el promedio mayor que $m$. Así que $a = b = c = d = m$.

**Paso 4, propagar.** Cada vecino de $P$ también vale $m$, así que el paso 3 se aplica a él, y a sus vecinos, y así. Moviéndote arriba, abajo, izquierda y derecha llegas a **cualquier** punto: todos valen $m$. $\blacksquare$

> **Qué aprender:** el mínimo existe porque son **enteros positivos**. Con reales falla: $f(x, y) = x$ cumple la condición y no es constante.

## Ejemplo 3: descenso infinito

**Problema.** Prueba que $x^2 + y^2 = 3z^2$ no tiene soluciones en enteros positivos.

**Paso 1, suponer y elegir la mínima.** Supón que hay soluciones. Entre todas, toma una con $z$ **mínimo** (existe: $z$ es entero positivo).

**Paso 2, residuos entre $3$.** Usamos el dato de M00 (lección «Casos y paridad», ejemplo 2): $(3k)^2$ deja residuo $0$ entre $3$, y $(3k+1)^2$ y $(3k+2)^2$ dejan residuo $1$. O sea, un cuadrado deja $0$ o $1$, y deja $0$ solo si el número es múltiplo de $3$. El lado derecho, $3z^2$, deja $0$. Las sumas posibles de dos cuadrados: $0+0$, $0+1$, $1+0$, $1+1$; solo $0+0$ da residuo $0$. Así $x^2$ y $y^2$ dejan $0$, y por el dato, $3 \mid x$ y $3 \mid y$.

**Paso 3, sustituir.** $x = 3a$, $y = 3b$: $\;9a^2 + 9b^2 = 3z^2$, o sea $z^2 = 3(a^2 + b^2)$. Entonces $3 \mid z^2$ y, como $3$ es primo, $3 \mid z$: $z = 3c$.

**Paso 4, nueva solución.** $9c^2 = 3(a^2 + b^2)$ da $a^2 + b^2 = 3c^2$. ¡Otra solución en enteros positivos!

**Paso 5, contradicción.** $c = z/3 < z$, pero $z$ era el mínimo. $\blacksquare$

> **Qué aprender:** "toma la solución más chica y fabrica una más chica" es el **descenso infinito** de Fermat.

## Ejemplo 4: el camino más largo

**Problema.** En un grupo, cada persona tiene al menos $d \ge 2$ amigos dentro del grupo. Prueba que hay **al menos** $d + 1$ personas que se pueden sentar en una ronda de modo que cada una es amiga de las dos que tiene al lado.

**Paso 1, qué medir.** Una **cadena** es una lista $P_1, P_2, \dots, P_k$ de personas distintas donde cada una es amiga de la siguiente. Hay finitas cadenas: toma una de **longitud $k$ máxima**.

**Paso 2, los amigos de la punta.** Si $P_1$ tuviera un amigo $Q$ **fuera** de la cadena, $Q, P_1, \dots, P_k$ sería una cadena más larga. Contradicción. Así que **todos** los amigos de $P_1$ están entre $P_2, \dots, P_k$.

**Paso 3, uno está lejos.** $P_1$ tiene al menos $d$ amigos, en posiciones distintas entre $2$ y $k$. Si todos estuvieran en las posiciones $2, \dots, d$, serían a lo más $d - 1$. Así que alguno, $P_j$, tiene $j \ge d + 1$.

**Paso 4, la ronda.** Sienta a $P_1, P_2, \dots, P_j$ en ronda en ese orden. Vecinos consecutivos son amigos (es una cadena) y $P_j$, que queda junto a $P_1$, también. Son $j \ge d + 1$ personas. $\blacksquare$

[[M01-ej-ronda]]

> **Qué aprender:** el objeto extremo da información sobre **sus vecinos**: los amigos de la punta de la cadena más larga no pueden estar afuera.

## Ejemplo 5: rojos y azules sin cruces

**Problema.** En el plano hay $n$ puntos rojos y $n$ azules, sin tres en una recta. Prueba que se pueden unir con $n$ segmentos, cada uno de un rojo a un azul (cada punto en exactamente un segmento), sin que dos segmentos se crucen.

**Paso 1, qué medir.** Hay finitas formas de emparejar. Para cada una, suma las longitudes de sus $n$ segmentos. Toma el emparejamiento de **suma mínima**.

**Paso 2, suponer un cruce.** Supón que $R_1A_1$ y $R_2A_2$ se cruzan en un punto $O$.

[[M01-ej-cruce]]

**Paso 3, intercambiar.** Cambia a $R_1A_2$ y $R_2A_1$. Por la desigualdad triangular en los triángulos $R_1OA_2$ y $R_2OA_1$:
$$R_1A_2 < R_1O + OA_2, \qquad R_2A_1 < R_2O + OA_1.$$
(Son estrictas porque no hay tres puntos en una recta.)

**Paso 4, sumar.** $R_1A_2 + R_2A_1 < (R_1O + OA_1) + (R_2O + OA_2) = R_1A_1 + R_2A_2$, porque $O$ está sobre los dos segmentos originales.

**Paso 5, contradicción.** El nuevo emparejamiento suma menos que el mínimo. Así que no hay cruces. $\blacksquare$

> **Qué aprender:** para probar que **existe** algo "bueno", toma lo que minimiza una cantidad y prueba que cualquier defecto se arreglaría bajándola.

## Inténtalo tú

Se tienen $13$ pesas de pesos enteros. Si se quita cualquiera de ellas, las $12$ restantes se pueden repartir en dos grupos de $6$ con el mismo peso total. Prueba que las $13$ pesas pesan lo mismo.

<details><summary>Pista</summary>

Si todas las pesas cumplen la propiedad, también la cumplen si les restas a todas el mismo número, o si (cuando todas son pares) las divides entre $2$. Resta el peso mínimo y mira la paridad: ¿qué pasa con la pesa de mayor peso?

</details>

## Para profundizar

- Apunte de OMA Foros: [Mirar extremos](https://omaforos.com.ar/viewtopic.php?t=1665) y [Principio del mínimo](https://omaforos.com.ar/viewtopic.php?t=844).
- Arthur Engel, *Problem-Solving Strategies*, capítulo 3 (libro de pago).
