# Potencia de un punto y eje radical

La **potencia** de un punto $P$ respecto a una circunferencia de centro $O$ y radio $r$ es
$$\operatorname{pot}(P) = OP^2 - r^2.$$
Es positiva fuera, cero sobre la circunferencia y negativa dentro. Lo importante: **para cualquier recta por $P$** que corte a la circunferencia en $X$ e $Y$, se cumple $PX \cdot PY = |\operatorname{pot}(P)|$. Si la recta es tangente en $T$, $PT^2 = \operatorname{pot}(P)$.

El **eje radical** de dos circunferencias (no concéntricas) es el conjunto de puntos con la misma potencia respecto a las dos. Es una **recta perpendicular** a la recta de los centros; si las circunferencias se cortan, es la recta por los dos puntos de corte.

## Ejemplo 1: cuerdas que se cortan

**Problema.** Las cuerdas $AB$ y $CD$ se cortan en $P$, con $AP = 4$, $PB = 6$ y $CP = 3$. Calcula $PD$.

**Solución.** $PA \cdot PB = PC \cdot PD$, así que $24 = 3\,PD$ y $PD = 8$. $\blacksquare$

> **Qué aprender:** el producto es el mismo para **todas** las cuerdas por $P$. Es la versión con longitudes de la semejanza de triángulos.

## Ejemplo 2: el eje radical es una recta

**Problema.** Dos circunferencias tienen centros $O_1 = (0, 0)$ y $O_2 = (d, 0)$ y radios $r_1$, $r_2$. Prueba que los puntos de igual potencia forman la recta $x = \frac{d^2 + r_1^2 - r_2^2}{2d}$.

**Solución.** $P = (x, y)$ tiene igual potencia si $x^2 + y^2 - r_1^2 = (x - d)^2 + y^2 - r_2^2$, es decir $2dx = d^2 + r_1^2 - r_2^2$. $\blacksquare$

> **Qué aprender:** la $y$ y los cuadrados se **cancelan**: por eso el eje radical es siempre una recta perpendicular a $O_1O_2$.

## Ejemplo 3: el centro radical

**Problema.** Tres circunferencias se cortan dos a dos. Prueba que las tres cuerdas comunes son concurrentes (o paralelas).

**Solución.** Si dos de los ejes radicales se cortan en $P$, $P$ tiene la misma potencia respecto a la primera y la segunda circunferencia, y respecto a la segunda y la tercera. Entonces también respecto a la primera y la tercera: $P$ está en el tercer eje. $\blacksquare$

> **Qué aprender:** para probar que **tres rectas concurren**, intenta verlas como ejes radicales.

## Ejemplo 4: la cuerda común biseca la tangente

**Problema.** Dos circunferencias se cortan en $P$ y $Q$. Una tangente común las toca en $X$ e $Y$. Prueba que la recta $PQ$ pasa por el punto medio de $XY$.

**Solución.** Sea $M = PQ \cap XY$. $M$ está en el eje radical, así que tiene la misma potencia respecto a las dos: $MX^2 = MY^2$. Así $MX = MY$. $\blacksquare$

> **Qué aprender:** en el eje radical, las **tangentes** a las dos circunferencias miden lo mismo.

## Ejemplo 5: potencia del ortocentro

**Problema.** Sea $H$ el ortocentro de $ABC$ acutángulo, con alturas $AD$, $BE$, $CF$. Prueba que $AH \cdot HD = BH \cdot HE$.

**Solución.** $\angle ADB = \angle AEB = 90^\circ$, así que $A, B, D, E$ están en la circunferencia de diámetro $AB$. Las cuerdas $AD$ y $BE$ de esa circunferencia se cortan en $H$, así que $HA \cdot HD = HB \cdot HE$. $\blacksquare$

> **Qué aprender:** cuando dos segmentos se cortan y quieres igualar productos, **busca una circunferencia** que pase por sus cuatro extremos.

## Inténtalo tú

Desde un punto $P$ se traza una tangente $PT$ de longitud $6$ y una secante que corta a la circunferencia en $A$ y $B$ con $PA = 4$. Calcula $PB$.

<details><summary>Pista</summary>

$PT^2 = PA \cdot PB$: debe salir $9$.

</details>

## Para profundizar

- Yufei Zhao, [Power of a Point](https://yufeizhao.com/olympiad/power_of_a_point.pdf) (en inglés).
- Apuntes de OMA Foros: [Potencia de un punto](https://omaforos.com.ar/viewtopic.php?t=2641) y [Eje radical](https://omaforos.com.ar/viewtopic.php?t=4100).
