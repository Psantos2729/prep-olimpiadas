# Ángulos inscritos

En geometría de olimpiada, la mayoría de los problemas empiezan **persiguiendo ángulos** ("angle chasing"): poner nombre a algunos ángulos y deducir los demás, uno por uno, hasta llegar al que piden. La herramienta principal es la circunferencia.

## Las palabras que vamos a usar

- **Circunferencia:** todos los puntos a la misma distancia de un punto fijo, el **centro** (casi siempre $O$). Esa distancia es el **radio** $R$.
- **Cuerda:** un segmento entre dos puntos de la circunferencia. **Diámetro:** una cuerda que pasa por el centro (mide $2R$).
  [[M17-circulo]]
- **Arco:** un pedazo de circunferencia entre dos puntos. Dos puntos $B$, $C$ la parten en dos arcos; se mide en grados, y la vuelta completa es $360^\circ$.
- **Ángulo central:** su vértice es el centro, como $\angle BOC$. Por definición, **mide lo mismo que el arco** $BC$ que encierra.
- **Ángulo inscrito:** su vértice está **en** la circunferencia y sus lados son cuerdas, como $\angle BAC$ con $A$, $B$, $C$ en la circunferencia. **Abarca** el arco $BC$ que no contiene a $A$.
- **Tangente:** una recta que toca la circunferencia en **un solo punto**. Siempre es **perpendicular** (forma $90^\circ$) al radio que va a ese punto.
- **Triángulo isósceles:** tiene dos lados iguales; entonces los dos ángulos de la base son iguales.
- **Ángulo exterior** de un triángulo: el que se forma al prolongar un lado. Mide la **suma de los dos ángulos interiores no vecinos** (porque los tres interiores suman $180^\circ$).
- **Circunferencia circunscrita** de un triángulo: la que pasa por sus tres vértices. Su centro es el **circuncentro** $O$.
  [[M11-circunscrita]]

**Un ejemplo muy simple.** En un triángulo con ángulos $50^\circ$ y $60^\circ$, el tercero es $180^\circ - 110^\circ = 70^\circ$, y el ángulo exterior junto a él mide $110^\circ = 50^\circ + 60^\circ$. ✓

## El hecho principal: el inscrito es la mitad del central

> Un ángulo inscrito mide la **mitad del arco** que abarca: $\angle BAC = \frac12 \angle BOC$.

**Por qué es cierto (un caso).** Supón que el centro $O$ está sobre el lado $AC$. El triángulo $OAB$ es isósceles ($OA = OB = R$), así que $\angle OAB = \angle OBA = x$. El ángulo $\angle BOC$ es exterior a ese triángulo: $\angle BOC = x + x = 2x = 2\angle BAC$. Los demás casos se reducen a este trazando el diámetro por $A$.

**Un ejemplo muy simple.** Si el arco $BC$ mide $100^\circ$, cualquier ángulo inscrito que lo abarque mide $50^\circ$.

## Consecuencias que se usan siempre

- **Mismo arco, mismo ángulo:** dos ángulos inscritos que abarcan el mismo arco son iguales (ambos son la mitad de él). *Ejemplo:* si $A$ y $D$ están del mismo lado de $BC$ en la circunferencia, $\angle BAC = \angle BDC$.
  [[M11-mismo-arco]]
- **Semicircunferencia (Tales):** si $BC$ es diámetro, el arco mide $180^\circ$ y el inscrito mide $90^\circ$. Al revés: si $\angle BPC = 90^\circ$, $P$ está en la circunferencia de diámetro $BC$. *Ejemplo:* en un rectángulo, las cuatro esquinas están en la circunferencia cuyo diámetro es una diagonal.
- **Tangente y cuerda:** el ángulo entre la tangente en $A$ y la cuerda $AB$ mide la mitad del arco $AB$ que encierra, igual que un inscrito que abarca ese arco. *Ejemplo:* si el arco $AB$ mide $80^\circ$, ese ángulo mide $40^\circ$.
  [[M11-tangente-cuerda]]
- **Cuerdas que se cortan dentro:** el ángulo es la **semisuma** de los dos arcos que encierran él y su opuesto. **Secantes desde fuera:** la **semidiferencia**. (Las dos salen de un ángulo exterior; lo verás en el ejemplo 3.)
  [[M11-cuerdas-dentro]] [[M11-secantes-fuera]]

## Para qué sirve y cuál es el objetivo

Convertir datos de ángulos en otros ángulos. El objetivo es llegar al ángulo pedido o a una igualdad que diga algo (dos ángulos iguales, un ángulo recto, una suma de $180^\circ$).

## La receta

1. **Dibuja grande y con regla**, con un triángulo que no sea especial (ni isósceles ni rectángulo).
2. Llama $A$, $B$, $C$ (o $\alpha$, $\beta$, $\gamma$) a los ángulos del triángulo y escribe cada ángulo nuevo en función de ellos.
3. Busca: radios iguales (isósceles), ángulos que abarcan el mismo arco, ángulos rectos.
4. Al final usa $A + B + C = 180^\circ$.

## Cómo saber si lo hiciste bien

- Mide con transportador en tu dibujo: el número debe coincidir.
- Prueba un caso concreto, por ejemplo el triángulo equilátero ($60^\circ$ cada ángulo).

## Ejemplo 1: el ángulo central

**Problema.** En el triángulo $ABC$ con circuncentro $O$, $\angle BAC = 50^\circ$. Calcula $\angle BOC$ y $\angle OBC$.

[[M11-ej-central]]

**Paso 1, el arco.** $\angle BAC$ es inscrito y abarca el arco $BC$; $\angle BOC$ es el central del mismo arco.

**Paso 2, el doble.** $\angle BOC = 2 \cdot 50^\circ = 100^\circ$.

**Paso 3, el isósceles.** En el triángulo $OBC$, $OB = OC = R$, así que $\angle OBC = \angle OCB$. Los tres suman $180^\circ$: $\angle OBC = \frac{180^\circ - 100^\circ}{2} = 40^\circ$. $\blacksquare$

> **Qué aprender:** en general $\angle OBC = 90^\circ - \angle A$. Los radios forman **triángulos isósceles**: búscalos siempre.

## Ejemplo 2: tangente y cuerda

**Problema.** En el triángulo $ABC$, $\angle ACB = 35^\circ$. La tangente en $A$ a la circunferencia circunscrita corta a la recta $BC$ en $T$ (del lado de $B$). Calcula $\angle TAB$.

[[M11-ej-tangente]]

**Paso 1, qué arco.** El ángulo entre la tangente $TA$ y la cuerda $AB$ encierra el arco $AB$ que no contiene a $C$.

**Paso 2, quién más abarca ese arco.** El ángulo inscrito $\angle ACB$, con vértice $C$, abarca justo ese arco.

**Paso 3, igualar.** Los dos son la mitad del mismo arco: $\angle TAB = \angle ACB = 35^\circ$. $\blacksquare$

> **Qué aprender:** la tangente "**copia**" un ángulo inscrito. En la lección de semejanza esto dará $TA^2 = TB \cdot TC$.

## Ejemplo 3: cuerdas que se cortan

**Problema.** Las cuerdas $AB$ y $CD$ se cortan en $P$ dentro de la circunferencia. El arco $AC$ (sin $B$ ni $D$) mide $80^\circ$ y el arco $BD$ mide $40^\circ$. Calcula $\angle APC$.

[[M11-ej-cuerdas]]

**Paso 1, un triángulo.** Mira el triángulo $PBC$. El ángulo $\angle APC$ es **exterior** a él (está en $P$, al prolongar $BP$ hasta $A$).

**Paso 2, el exterior.** $\angle APC = \angle PBC + \angle PCB$.

**Paso 3, cada uno es inscrito.** $\angle PBC = \angle ABC$ abarca el arco $AC$: mide $40^\circ$. $\angle PCB = \angle DCB$ abarca el arco $BD$: mide $20^\circ$.

**Paso 4, sumar.** $\angle APC = 40^\circ + 20^\circ = 60^\circ$, la semisuma de $80^\circ$ y $40^\circ$. $\blacksquare$

> **Qué aprender:** la fórmula de la semisuma sale de un **ángulo exterior**. Si no la recuerdas, reconstrúyela así.

## Ejemplo 4: pies de las alturas

**Problema.** Una **altura** es el segmento desde un vértice perpendicular al lado opuesto; donde llega se llama **pie**. Sean $E$ y $F$ los pies de las alturas desde $B$ y $C$ en el triángulo $ABC$. Prueba que $B$, $C$, $E$, $F$ están en una circunferencia.

[[M11-altura]] [[M11-ej-pies]]

**Paso 1, ángulos rectos.** $BE \perp AC$, así que $\angle BEC = 90^\circ$. Igual $\angle BFC = 90^\circ$.

**Paso 2, Tales al revés.** Un punto que ve $BC$ con $90^\circ$ está en la circunferencia de diámetro $BC$. Lo cumplen $E$ y $F$.

**Paso 3, conclusión.** $B$, $C$, $E$, $F$ están en la circunferencia de diámetro $BC$. $\blacksquare$

> **Qué aprender:** **dos ángulos rectos** sobre el mismo segmento dan una circunferencia gratis. Con alturas aparecen por todos lados.

## Ejemplo 5: el ángulo del incentro

**Problema.** La **bisectriz** de un ángulo lo parte en dos mitades iguales. Las tres bisectrices de un triángulo se cortan en el **incentro** $I$. Prueba que $\angle BIC = 90^\circ + \frac{\angle A}{2}$.

[[M11-incentro]]

**Paso 1, nombres.** Llama $A$, $B$, $C$ a los ángulos del triángulo. Como $BI$ y $CI$ son bisectrices, $\angle IBC = \frac B2$ e $\angle ICB = \frac C2$.

**Paso 2, el triángulo $BIC$.** Sus ángulos suman $180^\circ$: $\angle BIC = 180^\circ - \frac{B + C}{2}$.

**Paso 3, usar la suma.** $B + C = 180^\circ - A$, así que $\angle BIC = 180^\circ - 90^\circ + \frac A2 = 90^\circ + \frac A2$. $\blacksquare$

**Comprobación.** En el equilátero, $\angle BIC = 90^\circ + 30^\circ = 120^\circ$, y en efecto $180^\circ - 30^\circ - 30^\circ = 120^\circ$. ✓

> **Qué aprender:** con bisectrices, trabaja con **mitades** de los ángulos y usa $A + B + C = 180^\circ$ al final.

## Un hecho más: la ley de senos

En un triángulo rectángulo, el **seno** de un ángulo agudo es $\frac{\text{cateto opuesto}}{\text{hipotenusa}}$. Para cualquier triángulo, con lados $a = BC$, $b = CA$, $c = AB$:
$$\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C} = 2R.$$

[[M11-senos]]

**Un ejemplo muy simple.** En el rectángulo con catetos $3$, $4$ e hipotenusa $5$ (ángulo recto en $C$): por Tales la hipotenusa es diámetro, $2R = 5$. Y $\sin A = \frac35$, así que $\frac{a}{\sin A} = \frac{3}{3/5} = 5$. ✓

## Inténtalo tú

El **ortocentro** $H$ es donde se cortan las tres alturas. En un triángulo acutángulo $ABC$, prueba que $\angle BHC = 180^\circ - \angle A$.

[[M11-ortocentro]]

<details><summary>Pista</summary>

Con $E$, $F$ pies de las alturas desde $B$ y $C$, el cuadrilátero $AFHE$ tiene dos ángulos rectos. Sus cuatro ángulos suman $360^\circ$, y $\angle FHE = \angle BHC$ (opuestos por el vértice).

</details>

## Para profundizar

- Evan Chen, [Euclidean Geometry in Mathematical Olympiads](https://web.evanchen.cc/geombook.html), capítulo 1 (el capítulo es de libre acceso, en inglés).
- Apunte de OMA Foros: [Cuadriláteros cíclicos](https://omaforos.com.ar/viewtopic.php?t=7979).
