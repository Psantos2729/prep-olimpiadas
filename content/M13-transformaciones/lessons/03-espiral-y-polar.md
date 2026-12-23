# Semejanza espiral y polo y polar

Dos herramientas más avanzadas. La **semejanza espiral** explica por qué tantas circunferencias pasan por un mismo punto. El **polo y la polar** convierten puntos en rectas y rectas en puntos respecto a una circunferencia.

## Las palabras que vamos a usar

- **Rotación** de centro $X$ y ángulo $\theta$: gira cada punto alrededor de $X$ un ángulo $\theta$, sin cambiar su distancia a $X$.
- **Semejanza espiral** de centro $X$: una rotación alrededor de $X$ seguida de una homotecia con el mismo centro. Gira **y** hace zoom.
  [[M13-espiral]]
- **Misma orientación:** dos triángulos semejantes recorridos en el mismo sentido (los dos horario o los dos antihorario), sin reflejar.
- **Polar** de un punto $P \ne O$ respecto a la circunferencia $\omega$ (centro $O$, radio $r$): la recta **perpendicular** a $OP$ que pasa por el inverso $P'$ de $P$ (lección anterior). $P$ es el **polo** de esa recta.
  [[M13-polar]]

**Un ejemplo muy simple.** Con centro en el origen, rotar $90^\circ$ manda $(1, 0)$ a $(0, 1)$; si además haces homotecia de razón $2$, llega a $(0, 2)$. Esa es una semejanza espiral de ángulo $90^\circ$ y razón $2$.

## Semejanza espiral: los dos hechos

- **Qué dice.** Si una semejanza espiral de centro $X$ manda $A \mapsto C$ y $B \mapsto D$, los triángulos $XAB$ y $XCD$ son semejantes con la misma orientación.
- **Dónde está el centro.** Si las rectas $AB$ y $CD$ se cortan en $P$, el centro $X$ es el **segundo punto de corte** de las circunferencias $PAC$ y $PBD$ (ejemplo 1).
- **Vienen en pares.** El mismo $X$ manda también $A \mapsto B$ y $C \mapsto D$ (ejemplo 2).

**Un ejemplo muy simple.** La espiral de centro el origen, ángulo $90^\circ$ y razón $2$ manda $(1, 0) \mapsto (0, 2)$ y $(1, 1) \mapsto (-2, 2)$. Los triángulos $O(1,0)(1,1)$ y $O(0,2)(-2,2)$ tienen lados $1, 1, \sqrt2$ y $2, 2, 2\sqrt2$: semejantes. ✓

## Polo y polar: los dos hechos

- **Desde afuera.** Si $P$ está fuera de $\omega$, su polar es la recta que une los dos puntos de tangencia de las tangentes desde $P$ (ejemplo 3).
  [[M13-polar-tangentes]]
- **La Hire.** $P$ está en la polar de $Q$ si y solo si $Q$ está en la polar de $P$ (ejemplo 4).
  [[M13-la-hire]]

**Un ejemplo muy simple.** Circunferencia de centro el origen y radio $2$, y $P = (4, 0)$. Su inverso está a distancia $\frac44 = 1$: es $(1, 0)$. La polar es la recta vertical $x = 1$.

## Para qué sirve y cuál es el objetivo

La espiral prueba que **circunferencias concurren** y que triángulos son semejantes. La polar prueba **alineaciones** y **concurrencias** de rectas. El objetivo es reconocer la configuración y aplicar el hecho que toca.

## La receta

1. ¿Dos segmentos $AB$ y $CD$ que "se corresponden" y circunferencias por sus extremos? Busca el centro de espiral.
2. ¿Tangentes desde un punto y una cuerda que une los toques? Es una polar; usa La Hire.

## Cómo saber si lo hiciste bien

- En la espiral, revisa que la correspondencia de letras sea la misma en los dos triángulos.
- En la polar, revisa que sea perpendicular a $OP$.

## Ejemplo 1: el centro de la espiral

**Problema.** Las rectas $AB$ y $CD$ se cortan en $P$, y las circunferencias $PAC$ y $PBD$ se cortan otra vez en $X$. Prueba que los triángulos $XAB$ y $XCD$ son semejantes.

[[M13-ej-espiral]]

**Paso 1, primera circunferencia.** En $PAC$, $\angle XAP$ y $\angle XCP$ abarcan el arco $XP$: son iguales. Como $P$ está en las rectas $AB$ y $CD$, eso es $\angle XAB = \angle XCD$.

**Paso 2, segunda circunferencia.** En $PBD$, igual: $\angle XBP = \angle XDP$, o sea $\angle XBA = \angle XDC$.

**Paso 3, AA.** Dos ángulos iguales: $\triangle XAB \sim \triangle XCD$. (Con ángulos dirigidos módulo $180^\circ$ el argumento vale en cualquier dibujo.) $\blacksquare$

> **Qué aprender:** cuando dos segmentos "giran" uno en otro, busca su centro en el segundo corte de dos circunferencias.

## Ejemplo 2: los pares

**Problema.** Si $XAB \sim XCD$ con la misma orientación, prueba que $XAC \sim XBD$.

[[M13-ej-pares]]

**Paso 1, proporción.** De la semejanza, $\frac{XA}{XC} = \frac{XB}{XD}$. Reordenando: $\frac{XA}{XB} = \frac{XC}{XD}$.

**Paso 2, ángulos.** También $\angle AXB = \angle CXD$. Suma $\angle BXC$ a los dos (la misma orientación garantiza que se suma en los dos lados): $\angle AXC = \angle BXD$.

**Paso 3, LAL.** Lados proporcionales y ángulo entre ellos igual: $\triangle XAC \sim \triangle XBD$. $\blacksquare$

> **Qué aprender:** si una espiral manda $AB \to CD$, otra con el mismo centro manda $AC \to BD$. Muchas soluciones usan solo esto.

## Ejemplo 3: la polar desde afuera

**Problema.** Desde $P$ fuera de $\omega$ se trazan las tangentes $PT_1$ y $PT_2$. Prueba que la recta $T_1T_2$ es la polar de $P$.

[[M13-polar-tangentes]]

**Paso 1, perpendicular.** La figura es simétrica respecto a la recta $OP$, así que $T_1T_2 \perp OP$. Sea $M$ el corte.

**Paso 2, triángulo rectángulo.** $OT_1P$ es rectángulo en $T_1$ (tangente $\perp$ radio) y $T_1M$ es su altura.

**Paso 3, semejanza.** $\triangle OMT_1 \sim \triangle OT_1P$ (comparten el ángulo en $O$ y tienen un recto), así que $\frac{OM}{OT_1} = \frac{OT_1}{OP}$: $OM \cdot OP = r^2$.

**Paso 4, conclusión.** $M$ es el inverso de $P$, y $T_1T_2$ es la perpendicular a $OP$ por $M$: la polar. $\blacksquare$

> **Qué aprender:** la polar de un punto exterior se dibuja con las dos tangentes.

## Ejemplo 4: La Hire

**Problema.** Prueba que $P$ está en la polar de $Q$ si y solo si $Q$ está en la polar de $P$.

[[M13-la-hire]]

**Paso 1, vectores.** Pon $O$ en el origen y usa el producto escalar (módulo anterior).

**Paso 2, la polar en una ecuación.** El inverso de $Q$ es $Q' = \frac{r^2}{|Q|^2}Q$, que cumple $Q' \cdot Q = r^2$. Los puntos $X$ con $X \cdot Q = r^2$ forman una recta perpendicular a $Q$ que pasa por $Q'$: es la polar de $Q$.

**Paso 3, simetría.** "$P$ está en la polar de $Q$" es $P \cdot Q = r^2$. "$Q$ está en la polar de $P$" es $Q \cdot P = r^2$. Son la misma ecuación. $\blacksquare$

> **Qué aprender:** si $P$ se mueve sobre una recta $\ell$, su polar gira alrededor de un punto fijo: el polo de $\ell$.

## Ejemplo 5: el punto de Miquel

**Problema.** En el cuadrilátero $ABCD$, las rectas $AB$ y $CD$ se cortan en $P$, y las rectas $AD$ y $BC$ en $Q$. Prueba que las circunferencias $PAD$, $PBC$, $QAB$ y $QDC$ pasan por un mismo punto.

[[M13-ej-miquel]]

**Paso 1, primera espiral.** Las rectas $AB$ y $DC$ se cortan en $P$. Por el ejemplo 1 (con $C$ y $D$ intercambiados), el centro $M$ de la espiral $A \mapsto D$, $B \mapsto C$ es el segundo corte de $PAD$ y $PBC$.

**Paso 2, el par.** Por el ejemplo 2, el mismo $M$ es centro de la espiral $A \mapsto B$, $D \mapsto C$: manda el segmento $AD$ al $BC$.

**Paso 3, segunda vez el ejemplo 1.** Las rectas $AD$ y $BC$ se cortan en $Q$, así que $M$ es el segundo corte de $QAB$ y $QDC$.

**Paso 4, conclusión.** Las cuatro circunferencias pasan por $M$. $\blacksquare$

> **Qué aprender:** el **punto de Miquel** de cuatro rectas es el centro de espiral de todos los pares a la vez.

## Inténtalo tú

Una circunferencia tiene radio $5$ y centro $O$, y $P$ está a distancia $13$ de $O$. ¿A qué distancia de $O$ está la polar de $P$?

<details><summary>Pista</summary>

La polar pasa por el inverso de $P$ y es perpendicular a $OP$. Usa $OP \cdot OP' = r^2$.

</details>

## Para profundizar

- Yufei Zhao, [Lemmas in Euclidean Geometry](https://yufeizhao.com/olympiad/geolemmas.pdf), sección de semejanza espiral (en inglés).
- Yufei Zhao, [Similarity](https://yufeizhao.com/olympiad/similarity.pdf) (en inglés).
- Alexander Remorov, [handouts de geometría proyectiva](https://alexanderrem.weebly.com/math-competitions.html) (en inglés): polo y polar.
