# Inversión

La **inversión** de centro $O$ y radio $r$ manda cada punto $P \ne O$ al punto $P'$ de la semirrecta $OP$ con $$OP \cdot OP' = r^2.$$ Los puntos de la circunferencia de inversión quedan fijos; los de adentro van afuera y al revés. Aplicarla dos veces es la identidad.

## Las reglas

- Una recta **por** $O$ va a sí misma.
- Una recta que **no** pasa por $O$ va a una circunferencia que **sí** pasa por $O$, y al revés.
- Una circunferencia que no pasa por $O$ va a otra circunferencia que no pasa por $O$.
- Conserva ángulos entre curvas, y por eso conserva tangencias.
- **Distancias:** $P'Q' = \dfrac{r^2 \cdot PQ}{OP \cdot OQ}$.

La idea de fondo: elegir el centro en un punto "feo" (donde se tocan muchas circunferencias) para que esas circunferencias se vuelvan rectas.

## Ejemplo 1: la fórmula de distancias

**Problema.** Prueba que $P'Q' = \frac{r^2\, PQ}{OP \cdot OQ}$ si $O$, $P$, $Q$ no están alineados.

**Solución.** De $OP \cdot OP' = OQ \cdot OQ' = r^2$ sale $\frac{OP}{OQ} = \frac{OQ'}{OP'}$. Los triángulos $OPQ$ y $OQ'P'$ comparten el ángulo en $O$ y tienen los lados que lo forman en esa proporción, así que son semejantes (LAL): $\frac{P'Q'}{PQ} = \frac{OP'}{OQ} = \frac{r^2}{OP \cdot OQ}$. $\blacksquare$

> **Qué aprender:** la semejanza $OPQ \sim OQ'P'$ también da $\angle OPQ = \angle OQ'P'$. Es la fuente de casi todas las cuentas de ángulos con inversión.

## Ejemplo 2: la imagen de una recta

**Problema.** Sea $\ell$ una recta que no pasa por $O$. Prueba que su imagen es una circunferencia que pasa por $O$.

**Solución.** Sea $F$ el pie de la perpendicular desde $O$ a $\ell$ y $F'$ su imagen. Para $P$ en $\ell$, por la semejanza del ejemplo 1, $\angle OP'F' = \angle OFP = 90^\circ$. Así $P'$ ve el segmento $OF'$ con ángulo recto: está en la circunferencia de diámetro $OF'$. Al revés, cada punto de esa circunferencia (menos $O$) viene de un punto de $\ell$. $\blacksquare$

> **Qué aprender:** el diámetro de la circunferencia imagen está sobre la perpendicular desde $O$, y mide $\frac{r^2}{OF}$.

## Ejemplo 3: la desigualdad de Ptolomeo

**Problema.** Para cuatro puntos $A$, $B$, $C$, $D$ del plano, prueba que $AB \cdot CD + BC \cdot DA \ge AC \cdot BD$, con igualdad si $ABCD$ es cíclico (en ese orden).

**Solución.** Invierte con centro $D$ y radio $1$. Por la fórmula de distancias, $A'B' = \frac{AB}{DA \cdot DB}$, $B'C' = \frac{BC}{DB \cdot DC}$ y $A'C' = \frac{AC}{DA \cdot DC}$. La desigualdad triangular $A'B' + B'C' \ge A'C'$, multiplicada por $DA \cdot DB \cdot DC$, es justo lo pedido. La igualdad ocurre cuando $B'$ está en el segmento $A'C'$, o sea cuando $A$, $B$, $C$ están en una circunferencia por $D$ con $B$ en el arco $AC$ que no contiene a $D$. $\blacksquare$

> **Qué aprender:** la inversión convierte "cuatro puntos en una circunferencia" en "tres puntos en una recta".

## Ejemplo 4: circunferencias ortogonales

**Problema.** Sea $\gamma$ una circunferencia que corta a la de inversión $\omega$ en ángulo recto. Prueba que la inversión deja fija a $\gamma$.

**Solución.** Si $\gamma$ corta a $\omega$ en $T$ con ángulo recto, el radio $OT$ es tangente a $\gamma$, así que la potencia de $O$ respecto a $\gamma$ es $OT^2 = r^2$. Para $P$ en $\gamma$, la recta $OP$ corta a $\gamma$ otra vez en $Q$ con $OP \cdot OQ = r^2$ y $Q$ en la misma semirrecta (porque $O$ está fuera de $\gamma$). Así $Q = P'$, que está en $\gamma$. $\blacksquare$

> **Qué aprender:** la inversión con potencia igual a la de $O$ respecto a una circunferencia la deja fija. Esto es útil cuando no quieres que una circunferencia se mueva.

## Ejemplo 5: la inversión de raíz bc

**Problema.** En el triángulo $ABC$ con $b = CA$, $c = AB$, considera la inversión de centro $A$ y radio $\sqrt{bc}$ seguida de la reflexión en la bisectriz de $\angle A$. Prueba que intercambia $B$ y $C$ y manda la recta $BC$ a la circunferencia circunscrita.

**Solución.** La imagen de $B$ por la inversión está en la semirrecta $AB$ a distancia $\frac{bc}{c} = b$; al reflejar en la bisectriz pasa a la semirrecta $AC$ a distancia $b$: es $C$. Igual $C$ va a $B$. La recta $BC$ no pasa por $A$, así que va a una circunferencia por $A$; como contiene a las imágenes de $B$ y $C$, que son $C$ y $B$, es la circunferencia $ABC$. $\blacksquare$

> **Qué aprender:** esta transformación intercambia lados con la circunferencia circunscrita y deja fija la bisectriz. Sirve cuando hay simetría entre $B$ y $C$.

## Inténtalo tú

Con una inversión de centro $O$ y radio $6$, ¿a qué distancia de $O$ queda la imagen de un punto que está a distancia $4$?

<details><summary>Pista</summary>

$4 \cdot OP' = 36$, así que $OP' = 9$.

</details>

## Para profundizar

- Evan Chen, [EGMO](https://web.evanchen.cc/geombook.html), capítulo 8: inversión (en inglés).
- Yufei Zhao, [Circles](https://yufeizhao.com/olympiad/imo2008/zhao-circles.pdf) (en inglés).
