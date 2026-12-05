# Ortocentro, recta de Euler y circunferencia de nueve puntos

En todo triángulo, el circuncentro $O$, el baricentro $G$ y el ortocentro $H$ están alineados (**recta de Euler**), con $HG = 2\,GO$. Y hay una circunferencia, la de los **nueve puntos**, que pasa por los puntos medios de los lados, los pies de las alturas y los puntos medios de $AH$, $BH$, $CH$. Su centro es el punto medio de $OH$ y su radio es $\frac R2$.

## Ejemplo 1: $AH = 2\,OM$

**Problema.** Sea $M$ el punto medio de $BC$. Prueba que $AH = 2\,OM$.

**Solución.** Sea $A'$ el punto diametralmente opuesto a $A$. Como $AA'$ es diámetro, $A'B \perp AB$ y $A'C \perp AC$. También $CH \perp AB$ y $BH \perp AC$. Así $A'B \parallel CH$ y $A'C \parallel BH$: $BHCA'$ es un paralelogramo y $M$ es el punto medio de $HA'$. En el triángulo $AHA'$, $OM$ une los puntos medios de $AA'$ y $HA'$, así que $OM = \frac{AH}2$. $\blacksquare$

> **Qué aprender:** el **antípoda** de $A$ y el paralelogramo $BHCA'$ son la llave de casi todo lo que relaciona $H$ con $O$.

## Ejemplo 2: la recta de Euler

**Problema.** Prueba que $O$, $G$, $H$ están alineados y que $HG = 2\,GO$.

**Solución.** Por el ejemplo 1, $AH = 2\,OM$, y además $AH \parallel OM$ (las dos son perpendiculares a $BC$). Sea $G' = AM \cap OH$. Los triángulos $G'AH$ y $G'MO$ son semejantes con razón $2$, así que $AG' = 2\,G'M$. El único punto de la mediana $AM$ con esa razón es el baricentro: $G' = G$. Entonces $G$ está en $OH$ y $HG = 2\,GO$. $\blacksquare$

> **Qué aprender:** la homotecia de centro $G$ y razón $-\frac12$ manda $A \mapsto M$ y $H \mapsto O$.

## Ejemplo 3: con vectores

**Problema.** Pon el origen en $O$. Prueba que $\vec H = \vec A + \vec B + \vec C$.

**Solución.** Sea $P = \vec A + \vec B + \vec C$. Entonces $(P - \vec A) \cdot (\vec B - \vec C) = (\vec B + \vec C)\cdot(\vec B - \vec C) = |\vec B|^2 - |\vec C|^2 = R^2 - R^2 = 0$, así que $AP \perp BC$. Igual con los otros dos lados: $P$ está en las tres alturas, así que $P = H$. $\blacksquare$

> **Qué aprender:** con el circuncentro de origen, todos los vértices tienen **la misma norma**, y eso simplifica productos escalares.

## Ejemplo 4: los nueve puntos

**Problema.** Prueba que los puntos medios $M_a$, $M_b$, $M_c$ de los lados y el pie $D$ de la altura desde $A$ están en una circunferencia.

**Solución.** $M_bM_c \parallel BC$, así que $M_bM_cDM_a$ es un trapecio (o un triángulo degenerado si $D = M_a$). Además $M_cD = \frac{AB}2$, porque $M_c$ es el punto medio de la hipotenusa del triángulo rectángulo $ABD$, y $M_aM_b = \frac{AB}2$ por base media. Un trapecio con los lados no paralelos iguales es **isósceles**, y todo trapecio isósceles es cíclico. $\blacksquare$

> **Qué aprender:** la mediana a la hipotenusa mide la mitad de la hipotenusa. Con eso aparecen **trapecios isósceles**.

## Ejemplo 5: la distancia $OH$

**Problema.** Prueba que $OH^2 = 9R^2 - (a^2 + b^2 + c^2)$.

**Solución.** Con el origen en $O$, $OH^2 = |\vec A + \vec B + \vec C|^2 = 3R^2 + 2(\vec A \cdot \vec B + \vec B \cdot \vec C + \vec C \cdot \vec A)$. Como $c^2 = |\vec A - \vec B|^2 = 2R^2 - 2\vec A\cdot\vec B$, se tiene $2\vec A\cdot\vec B = 2R^2 - c^2$, y lo mismo con los otros. Sumando: $OH^2 = 3R^2 + 6R^2 - (a^2 + b^2 + c^2)$. $\blacksquare$

> **Qué aprender:** con vectores, las **distancias al cuadrado** se vuelven productos escalares y salen fórmulas sin dibujar nada.

## Inténtalo tú

Prueba que el punto medio $N$ del segmento $OH$ está a la misma distancia de $M_a$ y del punto medio de $AH$.

<details><summary>Pista</summary>

El punto medio de $AH$ y $M_a$ son extremos opuestos de un diámetro de la circunferencia de nueve puntos. O con vectores: $\vec N = \frac{\vec A + \vec B + \vec C}{2}$.

</details>

## Para profundizar

- Yufei Zhao, [Lemmas in Olympiad Geometry](https://yufeizhao.com/olympiad/geolemmas.pdf) (en inglés).
- Apunte de OMA Foros: [AH = 2OM](https://omaforos.com.ar/viewtopic.php?t=1842) y [Circunferencia de los nueve puntos](https://omaforos.com.ar/viewtopic.php?t=1626).
