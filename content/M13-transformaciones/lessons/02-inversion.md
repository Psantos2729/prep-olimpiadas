# Inversión

La inversión es una transformación que **voltea** el plano respecto a una circunferencia: lo de adentro sale, lo de afuera entra. Su superpoder: puede convertir circunferencias en rectas, y las rectas son mucho más fáciles.

## Las palabras que vamos a usar

- **Inversión** de centro $O$ y radio $r$: manda cada punto $P \ne O$ al punto $P'$ de la **semirrecta** $OP$ (la que sale de $O$ y pasa por $P$) con
$$OP \cdot OP' = r^2.$$
  La circunferencia de centro $O$ y radio $r$ se llama **circunferencia de inversión** $\omega$.
- **Inverso** de $P$: su imagen $P'$. El centro $O$ no tiene imagen.
- **Ortogonales:** dos circunferencias que se cortan en ángulo recto (sus tangentes en el punto de corte son perpendiculares).
  [[M13-ortogonales]]
- **LAL** (semejanza): dos lados proporcionales y el ángulo entre ellos igual.

**Un ejemplo muy simple.** Con $O$ en el origen y $r = 2$: un punto a distancia $1$ va a distancia $4$ (porque $1 \cdot 4 = 4 = r^2$); uno a distancia $4$ va a distancia $1$; uno a distancia $2$ se queda donde está.

[[M13-inversion]]

## Lo que hace

- Los puntos de $\omega$ quedan **fijos**; los de adentro van afuera y al revés. Aplicarla **dos veces** devuelve todo a su lugar.
- Una recta **por** $O$ va a sí misma.
- Una recta que **no** pasa por $O$ va a una circunferencia que **sí** pasa por $O$, y al revés (ejemplo 2).
  [[M13-recta-circulo]]
- Una circunferencia que no pasa por $O$ va a otra circunferencia que no pasa por $O$.
- Conserva **ángulos** entre curvas, y por eso conserva **tangencias**.
- **Distancias:** $P'Q' = \dfrac{r^2 \cdot PQ}{OP \cdot OQ}$ (ejemplo 1).

**Un ejemplo muy simple.** Con $r = 2$, la recta vertical $x = 1$ (a distancia $1$ de $O$) va a una circunferencia que pasa por $O$ y por el inverso de $(1, 0)$, que es $(4, 0)$: la circunferencia de diámetro $O$–$(4, 0)$.

## Para qué sirve y cuál es el objetivo

Simplificar una figura con muchas circunferencias que pasan por un mismo punto: con centro en ese punto, se vuelven rectas. El objetivo es resolver la figura invertida (más fácil) y traducir la respuesta de vuelta.

## La receta

1. Elige el centro en el punto "más feo": por donde pasan más circunferencias o donde se tocan.
2. Elige $r$ cómodo (a veces $1$; a veces uno que deje fija una circunferencia, ejemplo 4).
3. Escribe la imagen de cada objeto con las reglas de arriba.
4. Resuelve la figura nueva y traduce de vuelta.

## Cómo saber si lo hiciste bien

- Revisa cada imagen con la regla: ¿pasa por $O$ o no? ¿es recta o circunferencia?
- Comprueba una distancia con $OP \cdot OP' = r^2$.

## Ejemplo 1: la fórmula de distancias

**Problema.** Prueba que $P'Q' = \frac{r^2\, PQ}{OP \cdot OQ}$ si $O$, $P$, $Q$ no están alineados.

[[M13-ej-distancias]]

**Paso 1, una proporción.** $OP \cdot OP' = r^2 = OQ \cdot OQ'$. Dividiendo: $\frac{OP}{OQ} = \frac{OQ'}{OP'}$.

**Paso 2, semejanza LAL.** Los triángulos $OPQ$ y $OQ'P'$ comparten el ángulo en $O$, y los lados que lo forman están en esa proporción. Son semejantes, con $P \to Q'$ y $Q \to P'$.

**Paso 3, el tercer lado.** $\frac{P'Q'}{PQ} = \frac{OP'}{OQ} = \frac{r^2 / OP}{OQ} = \frac{r^2}{OP \cdot OQ}$. $\blacksquare$

> **Qué aprender:** la semejanza $OPQ \sim OQ'P'$ también da $\angle OPQ = \angle OQ'P'$. Es la fuente de casi todas las cuentas de ángulos con inversión.

## Ejemplo 2: la imagen de una recta

**Problema.** Sea $\ell$ una recta que no pasa por $O$. Prueba que su imagen es una circunferencia que pasa por $O$.

[[M13-ej-imagen-recta]]

**Paso 1, un punto especial.** Sea $F$ el pie de la perpendicular desde $O$ a $\ell$, y $F'$ su inverso.

**Paso 2, un punto cualquiera.** Para $P$ en $\ell$, por el ejemplo 1 (con $F$ en el papel de $P$ y $P$ en el de $Q$): $\angle OP'F' = \angle OFP = 90^\circ$.

**Paso 3, Tales.** $P'$ ve el segmento $OF'$ con ángulo recto: está en la circunferencia de diámetro $OF'$.

**Paso 4, al revés.** Aplicando la inversión otra vez, cada punto de esa circunferencia (menos $O$) viene de un punto de $\ell$. $\blacksquare$

> **Qué aprender:** el diámetro de la circunferencia imagen está sobre la perpendicular desde $O$ y mide $\frac{r^2}{OF}$.

## Ejemplo 3: la desigualdad de Ptolomeo

**Problema.** Para cuatro puntos $A$, $B$, $C$, $D$ del plano, prueba que $AB \cdot CD + BC \cdot DA \ge AC \cdot BD$, con igualdad si $ABCD$ es cíclico (en ese orden).

**Paso 1, invertir.** Centro $D$, radio $1$. Por el ejemplo 1:
$$A'B' = \frac{AB}{DA \cdot DB}, \quad B'C' = \frac{BC}{DB \cdot DC}, \quad A'C' = \frac{AC}{DA \cdot DC}.$$

[[M13-ej-ptolomeo]]

**Paso 2, desigualdad triangular.** Para tres puntos cualesquiera, $A'B' + B'C' \ge A'C'$.

**Paso 3, sustituir y multiplicar.** Multiplica por $DA \cdot DB \cdot DC$: $AB \cdot DC + BC \cdot DA \ge AC \cdot DB$.

**Paso 4, la igualdad.** Ocurre cuando $B'$ está en el segmento $A'C'$. Esa recta no pasa por $D$, así que viene de una circunferencia por $D$: $A$, $B$, $C$, $D$ concíclicos, con $B$ entre $A$ y $C$. $\blacksquare$

> **Qué aprender:** la inversión convierte "cuatro puntos en una circunferencia" en "tres puntos en una recta".

## Ejemplo 4: circunferencias ortogonales

**Problema.** Sea $\gamma$ una circunferencia ortogonal a la de inversión $\omega$. Prueba que la inversión deja fija a $\gamma$.

[[M13-ej-ortogonal]]

**Paso 1, una tangente.** Sea $T$ un punto de corte. Ser ortogonales dice que el radio $OT$ de $\omega$ es **tangente** a $\gamma$ en $T$.

**Paso 2, la potencia.** Así la potencia de $O$ respecto a $\gamma$ es $OT^2 = r^2$.

**Paso 3, un punto de $\gamma$.** Para $P$ en $\gamma$, la recta $OP$ corta a $\gamma$ otra vez en $Q$, con $OP \cdot OQ = r^2$. Como $O$ está fuera de $\gamma$, $Q$ está en la misma semirrecta que $P$.

**Paso 4, conclusión.** Esa es la definición del inverso: $Q = P'$, y está en $\gamma$. $\blacksquare$

> **Qué aprender:** si eliges $r^2$ igual a la potencia de $O$ respecto a una circunferencia, esa circunferencia no se mueve.

## Ejemplo 5: la inversión de raíz bc

**Problema.** En el triángulo $ABC$, con $b = CA$ y $c = AB$, haz la inversión de centro $A$ y radio $\sqrt{bc}$ y después refleja sobre la bisectriz de $\angle A$. Prueba que esto intercambia $B$ y $C$ y manda la recta $BC$ a la circunferencia circunscrita.

[[M13-ej-raiz-bc]]

**Paso 1, la imagen de $B$.** La inversión la deja en la semirrecta $AB$ a distancia $\frac{bc}{AB} = \frac{bc}{c} = b$.

**Paso 2, reflejar.** La reflexión sobre la bisectriz intercambia las semirrectas $AB$ y $AC$. El punto queda en $AC$ a distancia $b$ de $A$: es $C$. Igual, $C$ va a $B$.

**Paso 3, la recta $BC$.** No pasa por $A$, así que va a una circunferencia por $A$ (la reflexión no cambia eso). Contiene las imágenes de $B$ y $C$, que son $C$ y $B$.

**Paso 4, conclusión.** La circunferencia por $A$, $B$, $C$ es la circunscrita. $\blacksquare$

> **Qué aprender:** esta transformación intercambia el lado $BC$ con la circunferencia circunscrita. Sirve cuando hay simetría entre $B$ y $C$.

## Inténtalo tú

Con una inversión de centro $O$ y radio $6$, ¿a qué distancia de $O$ queda la imagen de un punto que está a distancia $4$?

<details><summary>Pista</summary>

Usa la definición: $OP \cdot OP' = r^2 = 36$.

</details>

## Para profundizar

- Evan Chen, [EGMO](https://web.evanchen.cc/geombook.html), capítulo 8: inversión (en inglés).
- Yufei Zhao, [Circles](https://yufeizhao.com/olympiad/imo2008/zhao-circles.pdf) (en inglés).
