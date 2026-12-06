# Semejanza espiral y polo y polar

Una **semejanza espiral** de centro $X$ es una rotación alrededor de $X$ seguida de una homotecia con el mismo centro. Si manda $A \to C$ y $B \to D$, entonces los triángulos $XAB$ y $XCD$ son semejantes, con la misma orientación.

## Dos hechos para recordar

- **Dónde está el centro.** Si las rectas $AB$ y $CD$ se cortan en $P$, el centro de la semejanza espiral que manda $AB$ a $CD$ es el segundo punto de corte de las circunferencias $PAC$ y $PBD$.
- **Vienen en pares.** El mismo centro $X$ manda también $A \to B$ y $C \to D$ (con otra razón y otro ángulo).
- **Polar.** Dada la circunferencia $\omega$ (centro $O$, radio $r$) y un punto $P \ne O$, la **polar** de $P$ es la recta perpendicular a $OP$ que pasa por el inverso $P'$ de $P$. Si $P$ está afuera, la polar es la recta que une los puntos de tangencia de las tangentes desde $P$.
- **La Hire:** $P$ está en la polar de $Q$ si y solo si $Q$ está en la polar de $P$.

## Ejemplo 1: el centro de la espiral

**Problema.** Las rectas $AB$ y $CD$ se cortan en $P$, y las circunferencias $PAC$ y $PBD$ se cortan otra vez en $X$. Prueba que los triángulos $XAB$ y $XCD$ son semejantes.

**Solución.** En la circunferencia $PAC$, $\angle XAP = \angle XCP$ (abarcan el arco $XP$), es decir, $\angle XAB = \angle XCD$ (con ángulos dirigidos módulo $180^\circ$ esto vale en cualquier figura). En la circunferencia $PBD$, $\angle XBP = \angle XDP$, o sea $\angle XBA = \angle XDC$. Dos ángulos iguales: $XAB \sim XCD$. $\blacksquare$

> **Qué aprender:** cuando dos segmentos "giran" uno en otro, busca su centro en el segundo corte de dos circunferencias.

## Ejemplo 2: los pares

**Problema.** Si $XAB \sim XCD$ (misma orientación), prueba que $XAC \sim XBD$.

**Solución.** De la semejanza, $\frac{XA}{XC} = \frac{XB}{XD}$, así que $\frac{XA}{XB} = \frac{XC}{XD}$. Además $\angle AXB = \angle CXD$; sumando o restando $\angle BXC$ queda $\angle AXC = \angle BXD$. Por LAL, $XAC \sim XBD$. $\blacksquare$

> **Qué aprender:** si una semejanza espiral manda $AB \to CD$, la misma manda $AC \to BD$. Muchas soluciones usan solo esto.

## Ejemplo 3: la polar desde afuera

**Problema.** Desde un punto $P$ fuera de $\omega$ se trazan las tangentes $PT_1$ y $PT_2$. Prueba que la recta $T_1T_2$ es la polar de $P$.

**Solución.** Por simetría, $T_1T_2$ es perpendicular a $OP$; sea $M$ su corte con $OP$. En el triángulo rectángulo $OT_1P$ (recto en $T_1$), $M$ es el pie de la altura, así que $OM \cdot OP = OT_1^2 = r^2$. Entonces $M$ es el inverso de $P$ y $T_1T_2$ es la perpendicular a $OP$ por $M$: la polar. $\blacksquare$

> **Qué aprender:** la polar de un punto exterior se construye con las dos tangentes. Del lado de adentro se define con el inverso.

## Ejemplo 4: La Hire

**Problema.** Prueba que $P$ está en la polar de $Q$ si y solo si $Q$ está en la polar de $P$.

**Solución.** Pon $O$ en el origen. La polar de $Q$ es la recta de los $X$ con $X \cdot Q = r^2$ (producto punto): es perpendicular a $OQ$ y pasa por $Q' = \frac{r^2}{|Q|^2}Q$, que cumple $Q' \cdot Q = r^2$. Entonces "$P$ en la polar de $Q$" es $P \cdot Q = r^2$, que es simétrico en $P$ y $Q$. $\blacksquare$

> **Qué aprender:** consecuencia directa: si $P$ se mueve sobre una recta $\ell$, su polar gira alrededor de un punto fijo, el polo de $\ell$.

## Ejemplo 5: el punto de Miquel

**Problema.** En el cuadrilátero $ABCD$, las rectas $AB$ y $CD$ se cortan en $P$, y las rectas $AD$ y $BC$ se cortan en $Q$. Prueba que las circunferencias $PAD$, $PBC$, $QAB$ y $QDC$ pasan por un mismo punto.

**Solución.** Los segmentos $AB$ y $DC$ están sobre rectas que se cortan en $P$. Por el ejemplo 1, el centro $M$ de la semejanza espiral que manda $A \to D$ y $B \to C$ es el segundo corte de las circunferencias $PAD$ y $PBC$. Por el ejemplo 2, el mismo $M$ manda $A \to B$ y $D \to C$, es decir, el segmento $AD$ al segmento $BC$. Esas rectas se cortan en $Q$, así que, otra vez por el ejemplo 1, $M$ es el segundo corte de las circunferencias $QAB$ y $QDC$. Las cuatro pasan por $M$. $\blacksquare$

> **Qué aprender:** el **punto de Miquel** de cuatro rectas es el centro de espiral de todos los pares a la vez. Aparece en muchos problemas de concurrencia de circunferencias.

## Inténtalo tú

Una circunferencia tiene radio $5$ y centro $O$, y $P$ está a distancia $13$ de $O$. ¿A qué distancia de $O$ está la polar de $P$?

<details><summary>Pista</summary>

La polar pasa por el inverso de $P$: $\frac{25}{13}$.

</details>

## Para profundizar

- Yufei Zhao, [Lemmas in Euclidean Geometry](https://yufeizhao.com/olympiad/geolemmas.pdf), sección de semejanza espiral (en inglés).
- Yufei Zhao, [Similarity](https://yufeizhao.com/olympiad/similarity.pdf) (en inglés).
- Alexander Remorov, [handouts de geometría proyectiva](https://alexanderrem.weebly.com/math-competitions.html) (en inglés): polo y polar.
