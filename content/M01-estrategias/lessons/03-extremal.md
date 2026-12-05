# El principio extremal

Entre un número finito de objetos siempre hay uno **más grande**, uno **más chico**, uno **más a la izquierda**, un camino **más largo**. Mirar ese objeto extremo suele dar información que los demás no dan.

## La receta

1. Elige qué medir (tamaño, posición, longitud, cantidad de vecinos…).
2. Toma el objeto que lo hace máximo o mínimo. Asegúrate de que **existe** (en un conjunto finito siempre; en uno infinito, por ejemplo, todo conjunto de enteros positivos tiene mínimo).
3. Usa que nada lo supera: si algo lo superara, contradicción.

## Ejemplo 1: el rey del torneo

**Problema.** En un torneo cada par de jugadores se enfrenta una vez y no hay empates. Prueba que hay un jugador $R$ tal que cada otro jugador perdió contra $R$ o perdió contra alguien que perdió contra $R$.

**Solución.** Sea $R$ el jugador con **más victorias**. Supón que hay un $X$ que no cumple: $X$ le ganó a $R$ y $X$ le ganó a todos los que perdieron contra $R$. Entonces $X$ le ganó a $R$ y a todos los derrotados por $R$: tiene al menos una victoria más que $R$. Contradicción con que $R$ tenía el máximo. $\blacksquare$

> **Qué aprender:** el extremo correcto es el que hace **imposible** al contraejemplo. Aquí "más victorias" choca de frente con "le ganó a todos los de $R$, y a $R$".

## Ejemplo 2: el promedio de los vecinos

**Problema.** En cada punto de coordenadas enteras del plano hay un entero positivo, y cada uno es el promedio de sus cuatro vecinos (arriba, abajo, izquierda, derecha). Prueba que todos son iguales.

**Solución.** Los números son enteros positivos, así que hay un **mínimo** $m$, alcanzado en algún punto $P$. El valor de $P$ es el promedio de sus cuatro vecinos, y cada vecino vale al menos $m$. Si alguno valiera más, el promedio sería mayor que $m$. Así los cuatro vecinos valen $m$. Repitiendo desde cada vecino, todos los puntos alcanzables valen $m$, y desde $P$ se alcanza todo el plano. $\blacksquare$

> **Qué aprender:** el mínimo existe porque son **enteros positivos**. Con reales cualesquiera el argumento falla: $f(x, y) = x$ cumple la condición y no es constante.

## Ejemplo 3: descenso infinito

**Problema.** Prueba que $x^2 + y^2 = 3z^2$ no tiene soluciones en enteros positivos.

**Solución.** Supón que hay soluciones y toma una con $z$ **mínimo**. Los cuadrados dejan residuo $0$ o $1$ entre $3$, y $x^2 + y^2 \equiv 0$ solo si $x \equiv y \equiv 0$. Escribe $x = 3a$, $y = 3b$: entonces $9a^2 + 9b^2 = 3z^2$, o sea $z^2 = 3(a^2+b^2)$, y $3 \mid z$: $z = 3c$. Sustituyendo, $a^2 + b^2 = 3c^2$, una solución con $c < z$. Contradicción con la minimalidad. $\blacksquare$

> **Qué aprender:** "toma la solución más chica y fabrica una más chica todavía" es el **descenso infinito** de Fermat. Es el principio extremal aplicado a ecuaciones.

## Ejemplo 4: el camino más largo

**Problema.** En un grupo, cada persona tiene al menos $d \ge 2$ amigos dentro del grupo. Prueba que hay **al menos** $d + 1$ personas que se pueden sentar en una ronda de modo que cada una es amiga de las dos que tiene al lado.

**Solución.** Toma una cadena $P_1, P_2, \dots, P_k$ de personas **distintas**, cada una amiga de la siguiente, con $k$ **máximo**. Todos los amigos de $P_1$ están en la cadena: si $P_1$ tuviera un amigo $Q$ fuera, la cadena $Q, P_1, \dots, P_k$ sería más larga. $P_1$ tiene al menos $d$ amigos entre $P_2, \dots, P_k$, así que alguno es $P_j$ con $j \ge d + 1$. Entonces $P_1, P_2, \dots, P_j$ sentados en ronda cumplen lo pedido ($P_j$ queda junto a $P_1$, y son amigos), y son $j \ge d+1$ personas. $\blacksquare$

> **Qué aprender:** el objeto extremo da información sobre **sus vecinos**: los amigos de la punta de la cadena más larga no pueden estar afuera. Fíjate en que se pide **al menos** $d+1$: con "exactamente" el problema sería otro.

## Ejemplo 5: rojos y azules sin cruces

**Problema.** En el plano hay $n$ puntos rojos y $n$ azules, sin tres en una recta. Prueba que se pueden unir con $n$ segmentos, cada uno de un rojo a un azul, sin que dos segmentos se crucen.

**Solución.** De todas las formas de emparejar (son finitas), toma la de **suma de longitudes mínima**. Supón que dos segmentos $R_1A_1$ y $R_2A_2$ se cruzan en $O$. Por la desigualdad triangular,
$$R_1A_2 + R_2A_1 < (R_1O + OA_2) + (R_2O + OA_1) = R_1A_1 + R_2A_2,$$
(la desigualdad es estricta porque no hay tres puntos en una recta). Intercambiar las parejas da una suma menor. Contradicción. $\blacksquare$

> **Qué aprender:** cuando piden que **exista** una configuración "buena", toma la que minimiza algo y prueba que cualquier defecto se podría arreglar bajando ese algo.

## Inténtalo tú

Se tienen $13$ pesas de pesos enteros. Si se quita cualquiera de ellas, las $12$ restantes se pueden repartir en dos grupos de $6$ con el mismo peso total. Prueba que las $13$ pesas pesan lo mismo.

<details><summary>Pista</summary>

Si todas las pesas cumplen la propiedad, también la cumplen si les restas a todas el mismo número, o si (cuando todas son pares) las divides entre $2$. Resta el peso mínimo y mira la paridad: ¿qué pasa con la pesa de mayor peso?

</details>

## Para profundizar

- Apunte de OMA Foros: [Mirar extremos](https://omaforos.com.ar/viewtopic.php?t=1665) y [Principio del mínimo](https://omaforos.com.ar/viewtopic.php?t=844).
- Arthur Engel, *Problem-Solving Strategies*, capítulo 3 (libro de pago).
