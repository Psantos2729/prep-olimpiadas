# Casos pequeños, juegos y trabajar hacia atrás

Cuando no sabes por dónde entrar, **achica el problema**: cambia $2026$ por $1, 2, 3, \dots$, resuelve a mano, busca el patrón y luego pruébalo. En los juegos, además, conviene trabajar **hacia atrás**: desde el final hacia el inicio.

## Las palabras que vamos a usar

- **Casos pequeños:** el mismo problema con números chicos. No son la prueba; son la forma de **adivinar** la respuesta.
- **Conjetura:** lo que adivinas a partir de los casos chicos. Después hay que probarla.
- **Juego por turnos:** dos jugadores alternan jugadas; todos ven todo (no hay azar ni cartas ocultas), no hay empates y el juego siempre termina.
- **Posición:** cómo está el juego justo antes de que alguien mueva (por ejemplo, "quedan $7$ piedras").
- **Posición perdedora (P):** quien **debe mover** desde ahí pierde si el rival juega bien. Pasa cuando **toda** jugada lleva a una posición ganadora para el rival.
- **Posición ganadora (N):** quien mueve desde ahí gana jugando bien. Pasa cuando **alguna** jugada lleva a una posición P.
- **Estrategia ganadora:** una regla que dice qué jugar en cada momento y que gana **sin importar** lo que haga el rival.
- **Hacia atrás:** calcular P y N empezando por las posiciones finales.

## Para qué sirve y cuál es el objetivo

Los casos pequeños te dan la respuesta "gratis"; tu objetivo después es **demostrar** que el patrón sigue para siempre. En juegos, el objetivo es encontrar las posiciones P: si puedes dejarle al rival **siempre** una posición P, ganas.

**Un ejemplo muy simple de P y N.** Hay $3$ piedras y cada uno quita $1$ o $2$; gana quien quita la última. Con $0$ piedras, quien mueve ya perdió: **P**. Con $1$ o $2$ te llevas todo: **N**. Con $3$: quites $1$ o $2$, dejas $2$ o $1$, que son N para el rival: **P**. Así que con $3$ piedras gana el **segundo**.

## La receta

1. Resuelve los casos $1, 2, \dots, 8$ (o más) a mano, en una tabla.
2. Busca el patrón: periodos, potencias de $2$, residuos.
3. Escribe la conjetura con precisión.
4. Pruébala. En juegos basta revisar dos cosas: **desde P solo se va a N**, y **desde N se puede ir a P**.
5. Responde con la estrategia: qué jugar en la primera jugada y cómo responder después.

## Cómo saber si lo hiciste bien

- ¿Tu tabla de casos chicos coincide con tu fórmula?
- ¿Probaste las **dos** propiedades de P y N, no solo una?
- ¿Tu estrategia funciona contra **cualquier** jugada del rival?
- ¿Revisaste el caso final (posición sin jugadas posibles)?

## Ejemplo 1: quitar de 1 a 3

**Problema.** Hay $2026$ piedras. Dos jugadores, por turnos, quitan $1$, $2$ o $3$. Gana quien quita la última. ¿Quién gana?

[[M18-ej-fichas]]

**Paso 1, tabla.** Con $0$ piedras, quien mueve ya perdió (el rival quitó la última): **P**. Con $1, 2, 3$ te llevas todo: **N**. Con $4$: quites lo que quites dejas $3, 2$ o $1$, que son N para el rival: **P**. Con $5, 6, 7$ puedes dejar $4$: **N**. Con $8$: **P**.

**Paso 2, conjetura.** Las P son los múltiplos de $4$.

**Paso 3, desde P solo a N.** Desde un múltiplo de $4$, quitar $1$, $2$ o $3$ deja algo que **no** es múltiplo de $4$. ✓

**Paso 4, desde N se puede ir a P.** Si $n$ deja residuo $r \in \{1, 2, 3\}$ entre $4$, quitar $r$ deja un múltiplo de $4$. ✓

**Paso 5, respuesta.** $2026 = 4 \cdot 506 + 2$: residuo $2$, posición N. Gana el **primero**: quita $2$, y luego si el rival quita $k$, él quita $4 - k$. $\blacksquare$

> **Qué aprender:** la tabla de casos chicos **te da** la respuesta; la prueba solo verifica las dos propiedades de P y N.

## Ejemplo 2: la estrategia del espejo

**Problema.** Dos jugadores ponen por turnos monedas iguales sobre una mesa redonda, sin encimarlas. Pierde quien no puede poner. ¿Quién gana?

**Paso 1, idea.** La mesa es simétrica respecto de su centro. Si el primero logra **copiar** cada jugada del rival en el lugar simétrico, nunca se quedará sin jugada antes que el rival.

**Paso 2, primera jugada.** El primero pone su moneda con el centro **exactamente** en el centro de la mesa. Esa es la única posición que no tiene "pareja simétrica" distinta.

**Paso 3, responder.** Cada vez que el segundo pone una moneda en un lugar, el primero pone otra en el lugar simétrico respecto del centro.

[[M18-ej-mesa]]

**Paso 4, siempre cabe.** Después de cada respuesta del primero, la mesa es simétrica. Si la moneda del segundo cabía, su simétrica también cabe, y no choca con la del segundo (si chocaran, la del segundo tocaría el centro, que ya está ocupado).

**Paso 5, conclusión.** El primero siempre puede jugar; el que se queda sin lugar es el segundo. Gana el **primero**. $\blacksquare$

> **Qué aprender:** la simetría funciona si el **centro** lo ocupa quien copia.

## Ejemplo 3: llegar a 100

**Problema.** Se empieza en $0$. Por turnos, cada jugador suma un entero del $1$ al $10$ al total. Gana quien llega exactamente a $100$. ¿Quién gana y cómo?

[[M01-ej-cien]]

**Paso 1, desde el final.** Si tú dejas el total en $89$, el rival lo lleva a algo entre $90$ y $99$, y tú completas $100$. Así que dejar $89$ es bueno.

**Paso 2, otro paso atrás.** Si dejas $78$, el rival llega a algo entre $79$ y $88$, y tú puedes dejar $89$. Así que $78$ también es bueno. Igual $67, 56, \dots, 12, 1$.

**Paso 3, patrón.** Los totales buenos son $1, 12, 23, \dots, 89, 100$: los que dejan residuo $1$ entre $11$ (se restan de $11$ en $11$ porque $11 = 10 + 1$).

**Paso 4, estrategia.** El primero suma $1$. Después, si el rival suma $k$, él suma $11 - k$ (que está entre $1$ y $10$). El total pasa por $1, 12, 23, \dots, 100$. Gana el **primero**. $\blacksquare$

> **Qué aprender:** hacia atrás desde la meta aparece el **período** ($11$). La estrategia es "completar" lo que juega el rival.

## Ejemplo 4: el problema de Josefo

**Problema.** $100$ personas están en ronda, numeradas del $1$ al $100$. Empezando por el $1$, se salta a uno y se elimina al siguiente: sale el $2$, luego el $4$, el $6$… y se sigue dando vueltas. ¿Quién queda al final?

[[M01-ej-josefo]]

**Paso 1, tabla.** Sea $J(n)$ quien queda con $n$ personas. A mano: $J(1) = 1$, $J(2) = 1$, $J(3) = 3$, $J(4) = 1$, $J(5) = 3$, $J(6) = 5$, $J(7) = 7$, $J(8) = 1$.

**Paso 2, patrón.** En las potencias de $2$ ($1, 2, 4, 8$) queda el $1$; después sube de $2$ en $2$ hasta la siguiente potencia.

**Paso 3, potencias de 2.** Si $n = 2^k$, en la primera vuelta salen todos los pares y quedan $2^{k-1}$ personas, con el turno otra vez en el $1$. Repitiendo (es una inducción), queda el $1$.

**Paso 4, el resto.** Si $n = 2^k + \ell$ con $0 \le \ell < 2^k$: después de eliminar a $\ell$ personas (las $2, 4, \dots, 2\ell$) quedan exactamente $2^k$, y el turno empieza en la persona $2\ell + 1$. Renumera a los que quedan empezando por ella: la persona $2\ell + 1$ pasa a ser la «nueva $1$». Ahora es una ronda de $2^k$ personas que empieza en la nueva $1$, justo la situación del paso 3, donde queda la $1$. Así que queda la nueva $1$, que es la persona $2\ell + 1$: $J(n) = 2\ell + 1$.

**Paso 5, aplicar.** $100 = 64 + 36$, así que $\ell = 36$ y queda la persona $2 \cdot 36 + 1 = 73$. $\blacksquare$

> **Qué aprender:** sin los casos chicos nadie adivina la fórmula. Con ellos, la prueba es corta.

## Ejemplo 5: robar la estrategia

**Problema.** Una barra de chocolate de $m \times n$ (con $mn > 1$) tiene envenenada la pieza de la esquina inferior izquierda. Por turnos, cada jugador elige una pieza que quede y se come esa pieza y todas las que están arriba y a la derecha de ella. Quien se come la pieza envenenada pierde. Prueba que el primero tiene estrategia ganadora.

[[M01-ej-chocolate]]

**Paso 1, alguien gana.** El juego termina y no hay empates, así que uno de los dos tiene estrategia ganadora.

**Paso 2, suponer que es el segundo.** Supón que el segundo tiene una estrategia ganadora.

**Paso 3, una jugada de prueba.** El primero se come solo la pieza de la esquina **superior derecha**. Según la estrategia del segundo, él responde con una jugada ganadora que deja cierta posición $X$, y desde $X$ el segundo gana.

**Paso 4, robar.** Toda mordida se come también la esquina superior derecha (está arriba y a la derecha de todo). Por eso $X$ se puede obtener **en una sola jugada desde el inicio**. El primero puede jugar directo a $X$ y, desde ahí, usar la estrategia que iba a usar el segundo.

**Paso 5, contradicción.** Entonces el primero gana, contra lo supuesto. El que tiene estrategia ganadora es el **primero**. $\blacksquare$

> **Qué aprender:** el **robo de estrategia** prueba que alguien gana **sin decir cómo**. Funciona cuando "una jugada de más" nunca perjudica.

## Inténtalo tú

Hay $2026$ fósforos. Por turnos, cada jugador quita $1$, $2$ o $4$. Gana quien quita el último. ¿Quién gana?

<details><summary>Pista</summary>

Haz la tabla para $0, 1, \dots, 12$ fósforos y marca P y N. ¿Qué residuo entre $3$ tienen las posiciones P?

</details>

## Para profundizar

- Apuntes de OMA Foros sobre juegos: [1](https://omaforos.com.ar/viewtopic.php?t=1664), [2](https://omaforos.com.ar/viewtopic.php?t=7980), [3](https://omaforos.com.ar/viewtopic.php?t=3773).
- Paul Zeitz, *The Art and Craft of Problem Solving*, capítulo 2 (libro de pago).
