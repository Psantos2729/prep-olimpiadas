# Casos pequeños, juegos y trabajar hacia atrás

Cuando no sabes por dónde entrar, **reduce el problema**: cambia $2026$ por $1, 2, 3, \dots$, resuelve a mano, busca el patrón y luego pruébalo. En los juegos, además, se trabaja **hacia atrás**: desde el final hacia el inicio.

## Posiciones ganadoras y perdedoras

En un juego por turnos sin empates y que siempre termina, cada posición es:

- **perdedora** (P) si toda jugada lleva a una posición ganadora para el rival;
- **ganadora** (N) si **alguna** jugada lleva a una posición perdedora.

Se calculan desde el final. Ganar es dejarle siempre al rival una posición P.

## Ejemplo 1: quitar de 1 a 3

**Problema.** Hay $2026$ piedras. Dos jugadores, por turnos, quitan $1$, $2$ o $3$. Gana quien quita la última. ¿Quién gana?

**Casos pequeños.** Con $0$ piedras pierde el que mueve (no puede). $1, 2, 3$ son N (se lleva todo). $4$ es P: deje lo que deje ($3, 2, 1$), el rival gana. $5, 6, 7$ son N (dejan $4$). $8$ es P.

**Solución.** Las posiciones P son los múltiplos de $4$: desde un múltiplo de $4$ solo se llega a no múltiplos, y desde un no múltiplo siempre se puede bajar al múltiplo de $4$ anterior. Como $2026 = 4 \cdot 506 + 2$, gana el **primero**: quita $2$ y luego siempre completa $4$ con lo que quite el rival. $\blacksquare$

> **Qué aprender:** la tabla de casos chicos **te da** la respuesta; la prueba solo verifica las dos propiedades de P y N.

## Ejemplo 2: la estrategia del espejo

**Problema.** Dos jugadores ponen por turnos monedas iguales sobre una mesa redonda, sin encimarlas. Pierde quien no puede poner. ¿Quién gana?

**Solución.** El **primero**. Pone su primera moneda con el centro en el centro de la mesa. Después, cada vez que el segundo pone una moneda, el primero pone otra en la posición **simétrica** respecto del centro. Si la del segundo cabía, la simétrica también cabe (la mesa es simétrica y el centro ya está ocupado, así que la simétrica no choca con la del rival). Por eso el primero siempre puede jugar, y el que se queda sin lugar es el segundo. $\blacksquare$

> **Qué aprender:** la simetría funciona si el **centro** (lo único que no tiene pareja) lo ocupa quien copia. Antes de usarla, revisa que la jugada simétrica nunca choque con la del rival.

## Ejemplo 3: llegar a 100

**Problema.** Se empieza en $0$. Por turnos, cada jugador suma un entero del $1$ al $10$ al total. Gana quien llega exactamente a $100$. ¿Quién gana y cómo?

**Hacia atrás.** Quien deja el total en $89$ gana: el rival suma entre $1$ y $10$, llega a algo entre $90$ y $99$, y tú completas $100$. Por la misma razón, dejar $78$ asegura llegar a $89$, y así: las posiciones buenas para dejar son $100, 89, 78, \dots$, es decir, las que dejan residuo $1$ entre $11$.

**Solución.** El primero suma $1$, y después, si el rival suma $k$, él suma $11 - k$. Así va pasando por $1, 12, 23, \dots, 89, 100$. $\blacksquare$

> **Qué aprender:** trabajar hacia atrás desde la meta revela el **período** ($11 = 10 + 1$). La estrategia es "completar" lo que juega el rival.

## Ejemplo 4: el problema de Josefo

**Problema.** $100$ personas están en ronda, numeradas del $1$ al $100$. Empezando por el $1$, se salta a uno y se elimina al siguiente: sale el $2$, luego el $4$, el $6$… y se sigue dando vueltas. ¿Quién queda al final?

**Casos pequeños.** Si $J(n)$ es el que queda con $n$ personas: $J(1) = 1$, $J(2) = 1$, $J(3) = 3$, $J(4) = 1$, $J(5) = 3$, $J(6) = 5$, $J(7) = 7$, $J(8) = 1$. Patrón: en las potencias de $2$ queda el $1$, y después sube de $2$ en $2$.

**Solución.** Si $n = 2^k$, tras una vuelta quedan $2^{k-1}$ personas y se vuelve a empezar desde el $1$, así que (por inducción) queda el $1$. Si $n = 2^k + \ell$ con $0 \le \ell < 2^k$, después de eliminar a $\ell$ personas quedan $2^k$ y el turno empieza en la persona $2\ell + 1$, que es la que queda. Con $100 = 64 + 36$: queda la persona $2 \cdot 36 + 1 = 73$. $\blacksquare$

> **Qué aprender:** sin los casos chicos nadie adivina la fórmula. Con ellos, la prueba es una inducción corta.

## Ejemplo 5: robar la estrategia

**Problema.** Una barra de chocolate de $m \times n$ (con $mn > 1$) tiene envenenada la pieza de la esquina inferior izquierda. Por turnos, cada jugador elige una pieza que quede y se come esa pieza y todas las que están arriba y a la derecha de ella. Quien se come la pieza envenenada pierde. Prueba que el primero tiene estrategia ganadora.

**Solución.** Supón que el segundo tiene estrategia ganadora. Que el primero se coma solo la pieza de la esquina superior derecha. Contra eso, el segundo tiene una respuesta ganadora, que deja cierta posición $X$. Pero $X$ también se puede obtener en **una sola** jugada desde el inicio (comerse la esquina superior derecha queda incluido en cualquier otra mordida). Entonces el primero podría haber jugado directo a $X$ y usar la estrategia del segundo. Contradicción: el primero gana. $\blacksquare$

> **Qué aprender:** el **robo de estrategia** prueba que alguien gana **sin decir cómo**. Funciona cuando "una jugada de más" nunca perjudica.

## Inténtalo tú

Hay $2026$ fósforos. Por turnos, cada jugador quita $1$, $2$ o $4$. Gana quien quita el último. ¿Quién gana?

<details><summary>Pista</summary>

Haz la tabla para $0, 1, \dots, 12$ fósforos y marca P y N. ¿Qué residuo entre $3$ tienen las posiciones P?

</details>

## Para profundizar

- Apuntes de OMA Foros sobre juegos: [1](https://omaforos.com.ar/viewtopic.php?t=1664), [2](https://omaforos.com.ar/viewtopic.php?t=7980), [3](https://omaforos.com.ar/viewtopic.php?t=3773).
- Paul Zeitz, *The Art and Craft of Problem Solving*, capítulo 2 (libro de pago).
