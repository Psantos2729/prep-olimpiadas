# Cuadriláteros cíclicos

Un cuadrilátero es **cíclico** si sus cuatro vértices están en una circunferencia. Saber detectarlos es la mitad de la geometría olímpica: en cuanto encuentras uno, todos los hechos de ángulos inscritos de la lección anterior se pueden usar.

## Las palabras que vamos a usar

- **Cuadrilátero convexo** $ABCD$: cuatro vértices en ese orden, sin que los lados se crucen y sin "entradas" hacia dentro. Sus ángulos suman $360^\circ$.
- **Cíclico** (o **concíclicos**, si hablamos de los puntos): los cuatro vértices están en una misma circunferencia.
- **Suplementarios:** dos ángulos que suman $180^\circ$.
- **Ángulo exterior** del cuadrilátero en $C$: el que se forma al prolongar el lado $BC$ más allá de $C$. Es suplementario del interior $\angle C$.
- **Ortocentro** $H$: el punto donde se cortan las tres alturas. **Reflejar** un punto $P$ sobre una recta $\ell$: tomar el punto $P'$ al otro lado, a la misma distancia, con $PP' \perp \ell$.
  [[M11-ortocentro]] [[M11-reflejar]]

## Los criterios

Para un cuadrilátero convexo $ABCD$, estas tres cosas son equivalentes a que sea cíclico (basta comprobar **una**):

1. **Ángulos opuestos suplementarios:** $\angle A + \angle C = 180^\circ$.
   [[M11-ciclico]]
2. **Un lado se ve igual desde los otros dos vértices:** $\angle ABD = \angle ACD$ (los dos "miran" el lado $AD$).
   [[M11-criterio-lado]]
3. **Ángulo exterior igual al interior opuesto:** el exterior en $C$ es igual a $\angle A$.
   [[M11-criterio-exterior]]

**Por qué vale el 1 en una dirección.** Si es cíclico, $\angle A$ abarca el arco $BCD$ y $\angle C$ abarca el arco $DAB$. Esos dos arcos juntos son la vuelta entera, $360^\circ$; las mitades suman $180^\circ$.

[[M11-no-ciclico]]

**Un ejemplo muy simple.** Un cuadrilátero tiene ángulos $\angle A = 70^\circ$, $\angle B = 95^\circ$, $\angle C = 110^\circ$, $\angle D = 85^\circ$. Como $70^\circ + 110^\circ = 180^\circ$, es cíclico. Comprobación: $95^\circ + 85^\circ = 180^\circ$ también. ✓ Un rombo con ángulos $60^\circ$ y $120^\circ$ **no** es cíclico: los opuestos suman $120^\circ$ o $240^\circ$.

## Para qué sirve y cuál es el objetivo

Dos usos. **Detectar:** con un criterio pruebas que cuatro puntos son concíclicos. **Usar:** una vez que sabes que lo son, los ángulos inscritos te regalan igualdades nuevas. El objetivo típico es encadenar: "esto es cíclico, entonces estos ángulos son iguales, entonces aquello es cíclico…".

## La receta

1. Marca todos los ángulos rectos y ángulos iguales que te den.
2. Busca cuatro puntos con dos ángulos rectos sobre el mismo segmento o con ángulos opuestos que sumen $180^\circ$.
3. Declara el cíclico y escribe qué ángulos iguales te da.
4. Repite hasta llegar a lo pedido.

## Cómo saber si lo hiciste bien

- Dibuja con compás la circunferencia por tres de los puntos: el cuarto debe caer encima.
- Revisa que los ángulos que igualas **miren el mismo lado** desde el mismo lado.

## Ángulos dirigidos: para no depender del dibujo

Según cómo caigan los puntos, dos ángulos pueden salir **iguales** en un dibujo y **suplementarios** en otro. Para no hacer casos se usa $\measuredangle(\ell, m)$: cuánto hay que girar la recta $\ell$ **en sentido antihorario** para que quede encima de $m$, contado **módulo $180^\circ$** (girar $180^\circ$ deja la recta igual, así que $200^\circ$ cuenta como $20^\circ$). Con esta notación, $A$, $B$, $C$, $D$ son concíclicos si y solo si $\measuredangle ABC = \measuredangle ADC$, sin importar el orden de los puntos.

[[M11-dirigido]]

**Un ejemplo muy simple.** En el cíclico convexo $ABCD$ con $\angle ABC = 80^\circ$, el ángulo normal $\angle ADC$ es $100^\circ$ (suplementario). Pero $D$ gira en el **otro sentido** que $B$, así que dirigido vale $-100^\circ \equiv 80^\circ$: el mismo número que $\measuredangle ABC$. Una sola fórmula cubre los dos dibujos.

## Ejemplo 1: el ortocentro

**Problema.** En el triángulo acutángulo $ABC$, $E$ y $F$ son los pies de las alturas desde $B$ y $C$, y $H$ es el ortocentro. Prueba que $AFHE$ es cíclico y que $\angle AEF = \angle ABC$.

[[M11-ej-ortocentro]]

**Paso 1, el primer cíclico.** En $AFHE$, $\angle AFH = 90^\circ$ y $\angle AEH = 90^\circ$ son opuestos y suman $180^\circ$. Criterio 1: es cíclico (de diámetro $AH$).

**Paso 2, otro cíclico.** Como $BE \perp AC$ y $CF \perp AB$, $\angle BEC = \angle BFC = 90^\circ$: $E$ y $F$ ven el segmento $BC$ en ángulo recto, así que están en la circunferencia de diámetro $BC$ (es el ejemplo 4 de «Ángulos inscritos»). Entonces $BCEF$ es cíclico.

**Paso 3, criterio 3.** En $BCEF$, el ángulo exterior en $E$ es $\angle AEF$ (prolongando $CE$ hasta $A$). Es igual al interior opuesto, el de $B$: $\angle FBC = \angle ABC$. $\blacksquare$

> **Qué aprender:** $EF$ forma con $AC$ el ángulo $B$ y con $AB$ el ángulo $C$: es **antiparalela** a $BC$. El triángulo $AEF$ tiene los mismos ángulos que $ABC$.

## Ejemplo 2: el punto de Miquel

**Problema.** Sobre los lados $BC$, $CA$, $AB$ del triángulo $ABC$ se toman puntos $D$, $E$, $F$. Prueba que las circunferencias por $AEF$, por $BFD$ y por $CDE$ pasan por un punto común.

[[M11-ej-miquel]]

**Paso 1, la idea.** Probar que tres circunferencias tienen un punto común es difícil de frente. Mejor: corta **dos** y prueba que el punto está en la **tercera**.

**Paso 2, el punto.** Sea $M$ el segundo punto donde se cortan las circunferencias $AEF$ y $BFD$ (supón $M$ dentro del triángulo).

**Paso 3, dos cíclicos.** $AFME$ es cíclico: $\angle FME = 180^\circ - \angle A$. $BDMF$ es cíclico: $\angle FMD = 180^\circ - \angle B$.

**Paso 4, el ángulo que falta.** Alrededor de $M$ hay $360^\circ$:
$$\angle DME = 360^\circ - (180^\circ - \angle A) - (180^\circ - \angle B) = \angle A + \angle B = 180^\circ - \angle C.$$

**Paso 5, cerrar.** En $CDME$, $\angle DME + \angle C = 180^\circ$: es cíclico, así que $M$ está en la tercera circunferencia. $\blacksquare$

> **Qué aprender:** para probar que tres circunferencias concurren, **corta dos** y prueba que el punto está en la tercera.

## Ejemplo 3: reflejar el ortocentro

**Problema.** Sea $H$ el ortocentro de $ABC$ (acutángulo) y $H'$ su reflejo sobre $BC$. Prueba que $H'$ está en la circunferencia circunscrita.

[[M11-ej-reflejo-h]]

**Paso 1, lo que ya sabes.** Por el "Inténtalo tú" de la lección anterior, $\angle BHC = 180^\circ - \angle A$.

**Paso 2, el reflejo conserva ángulos.** Reflejar sobre $BC$ deja fijos $B$ y $C$, así que $\angle BH'C = \angle BHC = 180^\circ - \angle A$.

**Paso 3, criterio 1.** En $ABH'C$ ($A$ y $H'$ en lados opuestos de $BC$), los ángulos opuestos en $A$ y $H'$ suman $\angle A + 180^\circ - \angle A = 180^\circ$. Es cíclico. $\blacksquare$

> **Qué aprender:** reflejar puntos notables sobre los lados suele **caer en la circunferencia circunscrita**.

## Ejemplo 4: diagonales perpendiculares (Brahmagupta)

**Problema.** $ABCD$ es cíclico, sus diagonales son perpendiculares y se cortan en $P$. La recta por $P$ perpendicular a $AB$ corta a $CD$ en $M$. Prueba que $M$ es el punto medio de $CD$.

[[M11-ej-brahmagupta]]

**Paso 1, la meta en otras palabras.** Si $MP = MC$ y $MP = MD$, entonces $MC = MD$ y $M$ es el punto medio. Y $MP = MC$ se prueba con un isósceles: basta $\angle MPC = \angle MCP$.

**Paso 2, nombres.** Sea $X$ el pie de la perpendicular desde $P$ a $AB$, así $X$, $P$, $M$ están en línea. $\angle MPC = \angle APX$ (opuestos por el vértice).

**Paso 3, en el rectángulo $APX$.** $\angle APX = 90^\circ - \angle PAX = 90^\circ - \angle CAB$.

**Paso 4, mismo arco.** $\angle CAB = \angle CDB$ (abarcan el arco $CB$). Y en el triángulo rectángulo $PCD$ (ángulo recto en $P$), $90^\circ - \angle CDP = \angle PCD$.

**Paso 5, juntar.** $\angle MPC = 90^\circ - \angle CDB = \angle PCD = \angle MCP$. Isósceles: $MP = MC$. Igual se prueba $MP = MD$. $\blacksquare$

> **Qué aprender:** para probar que un punto es el punto medio en un triángulo rectángulo, prueba que **equidista** de los vértices.

## Inténtalo tú

Sea $M$ el punto medio de $BC$ y $H$ el ortocentro de $ABC$ acutángulo. Sea $A'$ el punto diametralmente opuesto a $A$ en la circunferencia circunscrita. Prueba que el reflejo de $H$ sobre $M$ es $A'$.

[[M11-try-antipoda]]

<details><summary>Pista</summary>

Por Tales, $\angle ABA' = 90^\circ$, así que $A'B \perp AB$; también $CH \perp AB$. Entonces $A'B \parallel CH$. Igual $A'C \parallel BH$. Así $BHCA'$ es un paralelogramo, y sus diagonales se cortan en su punto medio $M$.

</details>

## Para profundizar

- Yufei Zhao, [Cyclic Quadrilaterals: The Big Picture](https://yufeizhao.com/olympiad/cyclic_quad.pdf) (en inglés).
- Evan Chen, [Directed Angles](https://web.evanchen.cc/handouts/Directed-Angles/Directed-Angles.pdf) (en inglés).
- Apunte de OMA Foros: [Ángulos dirigidos](https://omaforos.com.ar/viewtopic.php?t=10313).
