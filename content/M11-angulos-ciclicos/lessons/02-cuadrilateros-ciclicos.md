# Cuadriláteros cíclicos

Un cuadrilátero es **cíclico** si sus cuatro vértices están en una circunferencia. Saber detectarlos es la mitad de la geometría olímpica.

## Criterios

El cuadrilátero convexo $ABCD$ es cíclico si y solo si se cumple cualquiera de estas:

- Ángulos opuestos suplementarios: $\angle A + \angle C = 180^\circ$.
- Un lado se ve con el mismo ángulo desde los otros dos vértices: $\angle ABD = \angle ACD$.
- Un ángulo exterior es igual al interior opuesto.

**Ángulos dirigidos.** El dibujo puede engañar: según la figura, dos ángulos son iguales o suplementarios. Para evitar casos se usa $\measuredangle(\ell, m)$, el ángulo **orientado** de la recta $\ell$ a la recta $m$, **módulo $180^\circ$**. Con él, $A, B, C, D$ son concíclicos si y solo si $\measuredangle ABC = \measuredangle ADC$, sin importar el orden de los puntos.

## Ejemplo 1: el ortocentro

**Problema.** En el triángulo acutángulo $ABC$, $E$ y $F$ son los pies de las alturas desde $B$ y $C$, y $H$ es el ortocentro. Prueba que $AFHE$ es cíclico y que $\angle AEF = \angle ABC$.

**Solución.** $\angle AFH + \angle AEH = 90^\circ + 90^\circ = 180^\circ$: es cíclico (de diámetro $AH$). Además $BCEF$ es cíclico (ejemplo 4 de la lección anterior), así que el ángulo exterior $\angle AEF$ es igual al interior opuesto $\angle FBC = \angle ABC$. $\blacksquare$

> **Qué aprender:** $EF$ es **antiparalela** a $BC$: forma con $AC$ el ángulo $B$ y con $AB$ el ángulo $C$. El triángulo $AEF$ es semejante a $ABC$.

## Ejemplo 2: el punto de Miquel

**Problema.** Sobre los lados $BC$, $CA$, $AB$ del triángulo $ABC$ se toman puntos $D$, $E$, $F$. Prueba que las circunferencias $AEF$, $BFD$ y $CDE$ pasan por un punto común.

**Solución.** Sea $M$ el segundo punto de corte de las circunferencias $AEF$ y $BFD$ (supón $M$ dentro del triángulo). Entonces $\angle FMD = 180^\circ - \angle B$ y $\angle FME = 180^\circ - \angle A$, así que
$$\angle DME = 360^\circ - \angle FMD - \angle FME = \angle A + \angle B = 180^\circ - \angle C.$$
Por eso $CDME$ es cíclico y $M$ está en la tercera circunferencia. $\blacksquare$

> **Qué aprender:** para probar que tres circunferencias concurren, **corta dos** y prueba que el punto está en la tercera.

## Ejemplo 3: reflejar el ortocentro

**Problema.** Sea $H$ el ortocentro de $ABC$ (acutángulo) y $H'$ su reflejo sobre $BC$. Prueba que $H'$ está en la circunferencia circunscrita.

**Solución.** Por simetría, $\angle BH'C = \angle BHC = 180^\circ - \angle A$ (el "Inténtalo" de la lección anterior). Así $\angle BH'C + \angle BAC = 180^\circ$, y como $A$ y $H'$ están en lados opuestos de $BC$, $ABH'C$ es cíclico. $\blacksquare$

> **Qué aprender:** reflejar puntos notables sobre los lados suele **caer en la circunferencia circunscrita**.

## Ejemplo 4: diagonales perpendiculares

**Problema.** $ABCD$ es cíclico y sus diagonales son perpendiculares y se cortan en $P$. La recta por $P$ perpendicular a $AB$ corta a $CD$ en $M$. Prueba que $M$ es el punto medio de $CD$ (Brahmagupta).

**Solución.** Sea $X$ el pie de la perpendicular desde $P$ a $AB$. Entonces $\angle MPC = \angle APX = 90^\circ - \angle PAB = 90^\circ - \angle CAB = 90^\circ - \angle CDB = \angle PCD$, usando que $\angle CPD = 90^\circ$. Así $MP = MC$. Igual $MP = MD$, y $M$ es el punto medio. $\blacksquare$

> **Qué aprender:** para probar que un punto es un punto medio en un triángulo rectángulo, prueba que **equidista** de los tres vértices (la mediana a la hipotenusa mide la mitad).

## Inténtalo tú

Sea $M$ el punto medio de $BC$ y $H$ el ortocentro. Prueba que el reflejo de $H$ sobre $M$ es el punto diametralmente opuesto a $A$ en la circunferencia circunscrita.

<details><summary>Pista</summary>

Sea $A'$ el antípoda de $A$. Prueba que $BHCA'$ es un paralelogramo: $A'B \perp AB$ y $CH \perp AB$.

</details>

## Para profundizar

- Yufei Zhao, [Cyclic Quadrilaterals: The Big Picture](https://yufeizhao.com/olympiad/cyclic_quad.pdf) (en inglés).
- Evan Chen, [Directed Angles](https://web.evanchen.cc/handouts/Directed-Angles/Directed-Angles.pdf) (en inglés).
- Apunte de OMA Foros: [Ángulos dirigidos](https://omaforos.com.ar/viewtopic.php?t=10313).
