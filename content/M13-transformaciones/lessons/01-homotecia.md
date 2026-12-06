# Homotecia

La **homotecia** de centro $O$ y razón $k \ne 0$ manda cada punto $X$ al punto $X'$ de la recta $OX$ con $\vec{OX'} = k\,\vec{OX}$. Si $k < 0$, $X'$ queda del otro lado de $O$.

## Lo que conserva

- Manda rectas en rectas **paralelas** y circunferencias en circunferencias (el radio se multiplica por $|k|$).
- Conserva ángulos y razones entre segmentos: es una semejanza.
- Un punto, su imagen y el centro están **alineados**. Esto es lo que más se usa: para probar que tres puntos están alineados, busca una homotecia que mande uno en otro con centro en el tercero.
- Dos circunferencias de radios distintos tienen dos centros de homotecia: uno **exterior** ($k > 0$) y uno **interior** ($k < 0$). Están sobre la recta de los centros y la dividen en razón $r_1 : r_2$.

## Ejemplo 1: la recta de Euler

**Problema.** Sean $O$, $G$, $H$ el circuncentro, el baricentro y el ortocentro de $ABC$. Prueba que están alineados y que $HG = 2\,GO$.

**Solución.** La homotecia de centro $G$ y razón $-\frac12$ manda $A$, $B$, $C$ a los puntos medios $M_a$, $M_b$, $M_c$ de los lados opuestos (porque $G$ divide cada mediana en razón $2 : 1$). Manda la altura desde $A$ a la recta paralela por $M_a$, que es perpendicular a $BC$: la mediatriz de $BC$. Así, el ortocentro de $ABC$ va al ortocentro de $M_aM_bM_c$, que es el corte de las mediatrices de $ABC$, o sea $O$. Por lo tanto $H$, $G$, $O$ están alineados y $GO = \frac12 GH$. $\blacksquare$

> **Qué aprender:** el triángulo medial es la imagen de $ABC$ por $(G, -\tfrac12)$. Cada centro de $ABC$ va al centro correspondiente del medial.

## Ejemplo 2: tangentes interiores

**Problema.** Una circunferencia $\omega$ es tangente por dentro a $\Omega$ en $T$. Una cuerda $AB$ de $\Omega$ es tangente a $\omega$ en $P$. Prueba que $TP$ es bisectriz de $\angle ATB$.

**Solución.** La homotecia de centro $T$ que manda $\omega$ a $\Omega$ manda $P$ a un punto $M$ de $\Omega$ sobre la recta $TP$. La tangente a $\omega$ en $P$ (la recta $AB$) va a la tangente a $\Omega$ en $M$, que es paralela a $AB$. Una tangente paralela a la cuerda $AB$ toca a $\Omega$ en el punto medio de un arco $AB$, así que $MA = MB$ y los ángulos inscritos $\angle ATM$ y $\angle MTB$ son iguales. $\blacksquare$

> **Qué aprender:** "tangente paralela a una cuerda" = "punto medio del arco". La homotecia en el punto de tangencia lo hace aparecer.

## Ejemplo 3: la circunferencia de los nueve puntos

**Problema.** Prueba que los puntos medios de $AH$, $BH$, $CH$ están en una circunferencia de radio $\frac R2$, y que su centro es el punto medio de $OH$.

**Solución.** La homotecia de centro $H$ y razón $\frac12$ manda $A$, $B$, $C$ a los puntos medios de $HA$, $HB$, $HC$, y manda la circunferencia circunscrita (centro $O$, radio $R$) a una circunferencia de centro el punto medio $N$ de $OH$ y radio $\frac R2$. Esos tres puntos medios están en ella. $\blacksquare$

> **Qué aprender:** esa misma circunferencia pasa por los puntos medios de los lados y por los pies de las alturas: es la circunferencia de los nueve puntos.

## Ejemplo 4: el diámetro del incírculo

**Problema.** El incírculo de $ABC$ toca $BC$ en $D$ y $DD'$ es un diámetro del incírculo. La recta $AD'$ corta $BC$ en $E$. Prueba que $E$ es el punto donde el excírculo opuesto a $A$ toca $BC$, y que $BE = CD$.

**Solución.** La homotecia de centro $A$ que manda el incírculo al excírculo de $A$ (los dos son tangentes a las rectas $AB$ y $AC$) manda $D'$ a un punto del excírculo donde la tangente es paralela a la tangente en $D'$, o sea paralela a $BC$. El excírculo tiene dos tangentes paralelas a $BC$; la imagen de $D'$ está en la más cercana a $A$, que es $BC$ misma. Así la imagen es el punto de tangencia con $BC$, y está en la recta $AD'$: es $E$. Por las longitudes de tangentes, $BE = s - c = CD$. $\blacksquare$

> **Qué aprender:** este lema aparece en muchísimos problemas con incírculo. Si ves un diámetro del incírculo, piensa en el excírculo.

## Ejemplo 5: el teorema de Monge

**Problema.** Tres circunferencias de radios distintos, ninguna dentro de otra. Prueba que los tres centros de homotecia exteriores (uno por cada par) están alineados.

**Solución.** Sea $h_{12}$ la homotecia exterior que manda $\omega_1$ a $\omega_2$, y $h_{23}$ la que manda $\omega_2$ a $\omega_3$. La composición $h_{23} \circ h_{12}$ manda $\omega_1$ a $\omega_3$ con razón $\frac{r_2}{r_1} \cdot \frac{r_3}{r_2} = \frac{r_3}{r_1} \ne 1$, así que es la homotecia exterior $h_{13}$. El centro de una composición de dos homotecias está en la recta de sus centros (la recta que une $X_{12}$ y $X_{23}$ queda fija por ambas). Así $X_{13}$ está en la recta $X_{12}X_{23}$. $\blacksquare$

> **Qué aprender:** componer homotecias es una herramienta en sí misma. Con dos interiores y una exterior pasa lo mismo.

## Inténtalo tú

Dos circunferencias de radios $2$ y $6$ tienen sus centros a distancia $12$. ¿A qué distancia del centro de la pequeña está su centro de homotecia exterior?

<details><summary>Pista</summary>

Si está a distancia $x$ del centro pequeño, entonces $\frac{x}{x + 12} = \frac26$. Sale $x = 6$.

</details>

## Para profundizar

- Yufei Zhao, [Circles](https://yufeizhao.com/olympiad/imo2008/zhao-circles.pdf) (en inglés): homotecia y potencia.
- Evan Chen, [EGMO](https://web.evanchen.cc/geombook.html), capítulo 4 (en inglés).
