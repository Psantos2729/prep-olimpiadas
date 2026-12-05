# Ángulos inscritos

En geometría de olimpiada, la mayoría de los problemas empiezan **persiguiendo ángulos** ("angle chasing"): poner nombre a algunos ángulos y deducir los demás. La herramienta principal es la circunferencia.

## Los hechos que se usan siempre

- **Ángulo inscrito:** un ángulo con vértice en la circunferencia mide la **mitad del arco** que abarca. Si $O$ es el centro, $\angle BAC = \frac12 \angle BOC$.
- Ángulos inscritos que abarcan el **mismo arco** son iguales.
- Un ángulo inscrito en una **semicircunferencia** es recto (Tales). Y al revés: si $\angle APB = 90^\circ$, $P$ está en la circunferencia de diámetro $AB$.
- **Tangente y cuerda:** el ángulo entre la tangente en $A$ y la cuerda $AB$ es igual al ángulo inscrito que abarca el arco $AB$.
- **Cuerdas que se cortan** dentro: el ángulo es la semisuma de los arcos. **Secantes desde fuera:** la semidiferencia.
- **Ley de senos:** $\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C} = 2R$, con $R$ el radio de la circunferencia circunscrita.

## Ejemplo 1: el ángulo central

**Problema.** En el triángulo $ABC$ con circuncentro $O$, $\angle BAC = 50^\circ$ (agudo). Calcula $\angle BOC$ y $\angle OBC$.

**Solución.** $\angle BOC = 2\angle BAC = 100^\circ$. El triángulo $OBC$ es isósceles ($OB = OC = R$), así que $\angle OBC = \frac{180^\circ - 100^\circ}{2} = 40^\circ$. $\blacksquare$

> **Qué aprender:** en general $\angle OBC = 90^\circ - \angle A$. Los radios forman **triángulos isósceles**: búscalos siempre.

## Ejemplo 2: tangente y cuerda

**Problema.** La tangente en $A$ a la circunferencia circunscrita de $ABC$ corta a la recta $BC$ en $T$. Prueba que los triángulos $TAB$ y $TCA$ son semejantes.

**Solución.** Por el ángulo semiinscrito, $\angle TAB = \angle ACB = \angle TCA$. Además comparten el ángulo en $T$. Por ángulo-ángulo son semejantes. $\blacksquare$

> **Qué aprender:** la tangente "**copia**" un ángulo inscrito. De la semejanza saldrá $TA^2 = TB \cdot TC$ (potencia de un punto).

## Ejemplo 3: cuerdas que se cortan

**Problema.** Las cuerdas $AB$ y $CD$ se cortan en $P$ dentro de la circunferencia. El arco $AC$ (el que no contiene a $B$ ni a $D$) mide $80^\circ$ y el arco $BD$ mide $40^\circ$. Calcula $\angle APC$.

**Solución.** $\angle APC$ es un ángulo exterior del triángulo $PBC$: $\angle APC = \angle PBC + \angle PCB = \angle ABC + \angle DCB = \frac{80^\circ}{2} + \frac{40^\circ}{2} = 60^\circ$. $\blacksquare$

> **Qué aprender:** la fórmula de la semisuma sale de un **ángulo exterior**. Si no la recuerdas, reconstrúyela así.

## Ejemplo 4: pies de las alturas

**Problema.** En el triángulo $ABC$, sean $E$ y $F$ los pies de las alturas desde $B$ y $C$. Prueba que $B, C, E, F$ están en una circunferencia.

**Solución.** $\angle BEC = \angle BFC = 90^\circ$, así que $E$ y $F$ están en la circunferencia de diámetro $BC$. $\blacksquare$

> **Qué aprender:** **dos ángulos rectos** sobre el mismo segmento dan una circunferencia gratis. Con alturas aparecen por todos lados.

## Ejemplo 5: el ángulo del incentro

**Problema.** Sea $I$ el incentro de $ABC$. Prueba que $\angle BIC = 90^\circ + \frac{\angle A}{2}$.

**Solución.** En el triángulo $BIC$, $\angle IBC = \frac B2$ e $\angle ICB = \frac C2$. Así $\angle BIC = 180^\circ - \frac{B + C}{2} = 180^\circ - \frac{180^\circ - A}{2} = 90^\circ + \frac A2$. $\blacksquare$

> **Qué aprender:** con bisectrices, trabaja con **mitades** de los ángulos y usa $A + B + C = 180^\circ$ al final.

## Inténtalo tú

Sea $H$ el ortocentro de un triángulo acutángulo $ABC$. Prueba que $\angle BHC = 180^\circ - \angle A$.

<details><summary>Pista</summary>

Con $E$, $F$ pies de las alturas desde $B$ y $C$, el cuadrilátero $AFHE$ tiene dos ángulos rectos.

</details>

## Para profundizar

- Evan Chen, [Euclidean Geometry in Mathematical Olympiads](https://web.evanchen.cc/geombook.html), capítulo 1 (el capítulo es de libre acceso, en inglés).
- Apunte de OMA Foros: [Cuadriláteros cíclicos](https://omaforos.com.ar/viewtopic.php?t=7979).
