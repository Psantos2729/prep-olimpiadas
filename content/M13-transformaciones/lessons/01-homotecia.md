# Homotecia

Una homotecia es un **zoom** desde un punto fijo: todo se acerca o se aleja de ese punto en la misma proporción. Sirve sobre todo para probar que tres puntos están en línea y que dos rectas son paralelas.

## Las palabras que vamos a usar

- **Transformación:** una regla que a cada punto $X$ le asigna otro punto $X'$, su **imagen**. Decimos que "manda $X$ a $X'$" y escribimos $X \mapsto X'$.
- **Homotecia** de centro $O$ y razón $k \ne 0$: manda $X$ al punto $X'$ de la recta $OX$ con $OX' = |k| \cdot OX$, **del mismo lado** de $O$ que $X$ si $k > 0$ y **del otro lado** si $k < 0$. En vectores: $\vec{OX'} = k\,\vec{OX}$. Se escribe $(O, k)$.
  [[M13-homotecia]] [[M13-homotecia-negativa]]
- **Alineados** (o **colineales**): tres o más puntos sobre una misma recta.
- **Triángulo medial:** el que tiene por vértices los puntos medios $M_a$, $M_b$, $M_c$ de los lados.
  [[M13-medial]]

**Un ejemplo muy simple.** Pon $O$ en el origen y usa $k = 2$: el punto $(1, 3)$ va a $(2, 6)$. Con $k = -\frac12$, va a $(-\frac12, -\frac32)$, del otro lado del origen y a la mitad de distancia.

## Lo que conserva

- Manda rectas a rectas **paralelas** y circunferencias a circunferencias (el radio se multiplica por $|k|$, el centro va al centro).
- Conserva ángulos y multiplica todas las longitudes por $|k|$: es una semejanza.
- **Un punto, su imagen y el centro están alineados.** Es lo que más se usa: para probar que $P$, $Q$, $R$ están alineados, busca una homotecia con centro en uno que mande otro al tercero.
- Dos circunferencias de radios distintos $r_1$, $r_2$ tienen dos centros de homotecia que mandan una a la otra: uno **exterior** ($k = \frac{r_2}{r_1}$) y uno **interior** ($k = -\frac{r_2}{r_1}$). Los dos están en la recta de los centros.
  [[M13-centros]]
- Si una circunferencia es **tangente** a otra en $T$, el punto $T$ es un centro de homotecia entre ellas.
  [[M13-tangentes-t]]

**Un ejemplo muy simple.** El segmento de $(1, 0)$ a $(0, 1)$ con $(O, 3)$ va al segmento de $(3, 0)$ a $(0, 3)$: paralelo y $3$ veces más largo.

## Para qué sirve y cuál es el objetivo

Probar **alineaciones** y **paralelismos**, y trasladar información de una figura chica a una grande. El objetivo es encontrar el centro y la razón correctos; después todo sale de "lo que conserva".

## La receta

1. Busca dos figuras **iguales en forma** con lados paralelos (dos triángulos, dos circunferencias).
2. El centro está donde se cortan las rectas que unen puntos correspondientes; la razón es el cociente de tamaños.
3. Escribe qué va a qué y usa: rectas a paralelas, centros a centros, tangentes a tangentes.

## Cómo saber si lo hiciste bien

- Comprueba en el dibujo que cada punto, su imagen y el centro están en línea.
- El signo de $k$: si la imagen queda del otro lado del centro, $k < 0$.

## Ejemplo 1: la recta de Euler

**Problema.** Sean $O$, $G$, $H$ el circuncentro, el baricentro y el ortocentro de $ABC$. Prueba que están alineados y que $HG = 2\,GO$.

[[M13-ej-euler]]

**Paso 1, la homotecia.** Usa $(G, -\frac12)$. Como $G$ divide cada mediana en razón $2 : 1$ ($AG = 2\,GM_a$), manda $A \mapsto M_a$, $B \mapsto M_b$, $C \mapsto M_c$.

**Paso 2, la altura desde $A$.** Va a una recta paralela que pasa por $M_a$. Como la altura es perpendicular a $BC$, la imagen también: es la perpendicular a $BC$ por su punto medio, la **mediatriz** de $BC$.

**Paso 3, el ortocentro.** Igual con las otras alturas. $H$ (corte de las alturas) va al corte de las tres mediatrices, que es $O$.

**Paso 4, conclusión.** $H$, su imagen $O$ y el centro $G$ están alineados, y $GO = \frac12 GH$. $\blacksquare$

> **Qué aprender:** el triángulo medial es la imagen de $ABC$ por $(G, -\tfrac12)$. Cada centro de $ABC$ va al centro correspondiente del medial.

## Ejemplo 2: tangentes interiores

**Problema.** Una circunferencia $\omega$ es tangente por dentro a $\Omega$ en $T$. Una cuerda $AB$ de $\Omega$ es tangente a $\omega$ en $P$. Prueba que $TP$ es bisectriz de $\angle ATB$.

[[M13-ej-tangente-interior]]

**Paso 1, la homotecia.** $T$ es centro de una homotecia con $k > 0$ que manda $\omega \mapsto \Omega$. Manda $P$ a un punto $M$ de $\Omega$ en la recta $TP$.

**Paso 2, la tangente.** La tangente a $\omega$ en $P$ (la recta $AB$) va a la tangente a $\Omega$ en $M$, que es **paralela** a $AB$.

**Paso 3, el punto medio del arco.** El radio a $M$ es perpendicular a esa tangente, así que también a $AB$; la perpendicular desde el centro a una cuerda la parte en dos y parte el arco en dos. Así $M$ es el punto medio del arco $AB$: arcos $AM$ y $MB$ iguales.

**Paso 4, ángulos inscritos.** $\angle ATM$ y $\angle MTB$ abarcan arcos iguales: son iguales. $\blacksquare$

> **Qué aprender:** "tangente paralela a una cuerda" = "punto medio del arco". La homotecia en el punto de tangencia lo hace aparecer.

## Ejemplo 3: la circunferencia de los nueve puntos

**Problema.** Prueba que los puntos medios de $AH$, $BH$, $CH$ están en una circunferencia de radio $\frac R2$ con centro en el punto medio de $OH$.

[[M13-ej-nueve]]

**Paso 1, la homotecia.** $(H, \frac12)$ manda cada punto al punto medio entre él y $H$: $A \mapsto$ punto medio de $HA$, igual con $B$ y $C$.

**Paso 2, la circunferencia.** $A$, $B$, $C$ están en la circunscrita (centro $O$, radio $R$). Su imagen es una circunferencia con centro la imagen de $O$ (el punto medio $N$ de $OH$) y radio $\frac R2$.

**Paso 3, conclusión.** Las imágenes de $A$, $B$, $C$ están en esa circunferencia. $\blacksquare$

> **Qué aprender:** esa misma circunferencia pasa por los puntos medios de los lados y por los pies de las alturas: es la de los nueve puntos.

## Ejemplo 4: el diámetro del incírculo

**Problema.** El incírculo de $ABC$ toca $BC$ en $D$, y $DD'$ es un diámetro del incírculo. La recta $AD'$ corta $BC$ en $E$. Prueba que $E$ es donde el excírculo opuesto a $A$ toca $BC$, y que $BE = CD$.

[[M13-ej-diametro]]

**Paso 1, la homotecia.** El incírculo y el excírculo de $A$ son tangentes a las rectas $AB$ y $AC$; su centro de homotecia exterior es $A$. Sea $h$ la homotecia de centro $A$ que manda incírculo $\mapsto$ excírculo.

**Paso 2, la tangente en $D'$.** Es paralela a $BC$ (la tangente en $D$ lo es, y $D'$ es el opuesto). Su imagen es una tangente al excírculo paralela a $BC$, en el punto $h(D')$.

**Paso 3, cuál de las dos.** El excírculo tiene dos tangentes paralelas a $BC$: la propia $BC$ y otra más lejos de $A$. La tangente en $D'$ es la del incírculo **más cercana** a $A$, y $h$ conserva ese orden: su imagen es la más cercana, $BC$. Así $h(D')$ es el punto de tangencia con $BC$.

**Paso 4, alineados.** $A$, $D'$ y $h(D')$ están en línea: $h(D') = AD' \cap BC = E$. Ahora usamos dos hechos de M12 (lección «Incentro y excentros»): el incírculo toca $BC$ con $CD = s - c$ (ejemplo 1) y la exinscrita opuesta a $A$ lo toca a distancia $BE = s - c$ de $B$ (ejemplo 4). Así $BE = s - c = CD$. $\blacksquare$

> **Qué aprender:** este lema aparece en muchísimos problemas con incírculo. Si ves un diámetro del incírculo, piensa en el excírculo.

## Ejemplo 5: el teorema de Monge

**Problema.** Tres circunferencias $\omega_1$, $\omega_2$, $\omega_3$ de radios distintos, ninguna dentro de otra. Prueba que los tres centros de homotecia exteriores $X_{12}$, $X_{23}$, $X_{13}$ están alineados.

[[M13-ej-monge]]

**Paso 1, componer.** Aplicar $h_{12}$ (manda $\omega_1 \mapsto \omega_2$) y después $h_{23}$ ($\omega_2 \mapsto \omega_3$) manda $\omega_1 \mapsto \omega_3$ con razón $\frac{r_2}{r_1} \cdot \frac{r_3}{r_2} = \frac{r_3}{r_1}$, positiva y distinta de $1$.

**Paso 2, es una homotecia.** Componer dos homotecias da otra homotecia (lo puedes comprobar con vectores). Con razón positiva y que manda $\omega_1 \mapsto \omega_3$, es $h_{13}$, de centro $X_{13}$.

**Paso 3, la recta fija.** La recta $\ell = X_{12}X_{23}$ pasa por el centro de $h_{12}$, así que $h_{12}$ la deja en sí misma; igual $h_{23}$. Entonces la composición deja $\ell$ en sí misma.

**Paso 4, el centro está en $\ell$.** Una homotecia que deja fija una recta tiene su centro en ella (si no, la mandaría a una paralela distinta). Así $X_{13} \in \ell$. $\blacksquare$

> **Qué aprender:** componer homotecias es una herramienta en sí misma. Con dos interiores y una exterior pasa lo mismo.

## Inténtalo tú

Dos circunferencias de radios $2$ y $6$ tienen sus centros a distancia $12$. ¿A qué distancia del centro de la pequeña está su centro de homotecia exterior?

[[M13-try-homotecia]]

<details><summary>Pista</summary>

Está en la recta de los centros, del lado de la pequeña. Si está a distancia $x$ de su centro, la razón de distancias es la de radios: $\frac{x}{x + 12} = \frac26$.

</details>

## Para profundizar

- Yufei Zhao, [Circles](https://yufeizhao.com/olympiad/imo2008/zhao-circles.pdf) (en inglés): homotecia y potencia.
- Evan Chen, [EGMO](https://web.evanchen.cc/geombook.html), capítulo 4 (en inglés).
