# Incentro y excentros

El **incentro** $I$ es el corte de las bisectrices interiores y el centro de la circunferencia inscrita (radio $r$). El **excentro** $I_A$ es el corte de la bisectriz interior de $A$ con las exteriores de $B$ y $C$: es el centro de la circunferencia tangente a $BC$ y a las prolongaciones de $AB$ y $AC$ (radio $r_a$).

Notación: $a = BC$, $b = CA$, $c = AB$, $s = \frac{a + b + c}{2}$.

## Fórmulas que conviene saber

- **Tangentes:** si la circunferencia inscrita toca $BC$, $CA$, $AB$ en $D$, $E$, $F$, entonces $AE = AF = s - a$, $BD = BF = s - b$, $CD = CE = s - c$.
- **Radios:** $\text{área} = rs = r_a(s - a)$.
- **Lema del incentro-excentro:** si $M$ es el punto medio del arco $BC$ que **no** contiene a $A$, entonces $MB = MC = MI = MI_A$.

## Ejemplo 1: longitudes de tangentes

**Problema.** En el triángulo con $a = 14$, $b = 15$, $c = 13$, la circunferencia inscrita toca $CA$ en $E$. Calcula $AE$.

**Solución.** Las tangentes desde un punto son iguales: $AE = AF = x$, $BF = BD = y$, $CD = CE = z$. Entonces $x + y = c$, $y + z = a$, $z + x = b$, y sumando, $x + y + z = s = 21$. Así $x = s - a = 7$. $\blacksquare$

> **Qué aprender:** con tres incógnitas y sus sumas de a dos, cada una es $s$ menos el lado **opuesto**.

## Ejemplo 2: el radio inscrito

**Problema.** Calcula $r$ para el triángulo de lados $13$, $14$, $15$.

**Solución.** Uniendo $I$ con los vértices, el triángulo se parte en tres con alturas $r$: $\text{área} = \frac{r(a + b + c)}{2} = rs$. Por Herón el área es $84$, así que $r = \frac{84}{21} = 4$. $\blacksquare$

> **Qué aprender:** para el excentro, el mismo truco da $\text{área} = r_a(s - a)$, porque un triángulo se **resta** en vez de sumarse.

## Ejemplo 3: el lema del incentro-excentro

**Problema.** La bisectriz desde $A$ corta otra vez a la circunferencia circunscrita en $M$. Prueba que $MB = MI$.

**Solución.** $\angle MBI = \angle MBC + \angle CBI = \angle MAC + \frac B2 = \frac A2 + \frac B2$. Y $\angle MIB$ es exterior al triángulo $ABI$: $\angle MIB = \frac A2 + \frac B2$. Así el triángulo $MBI$ es isósceles y $MB = MI$. $\blacksquare$

> **Qué aprender:** $M$ es el centro de la circunferencia que pasa por $B$, $I$, $C$ e $I_A$. Este lema aparece en una cantidad enorme de problemas.

## Ejemplo 4: incírculo y excírculo en el mismo lado

**Problema.** La circunferencia inscrita toca $BC$ en $D$ y la exinscrita de $A$ toca $BC$ en $D'$. Prueba que $BD = CD'$.

**Solución.** Sean $T$ y $T'$ los puntos donde la exinscrita toca las prolongaciones de $AB$ y $AC$. Las tangentes desde $A$ son iguales: $AT = AT'$, y $AT + AT' = (c + BD') + (b + CD') = a + b + c$, así que $AT = s$. Entonces $BD' = s - c$ y $CD' = s - b = BD$. $\blacksquare$

> **Qué aprender:** $D$ y $D'$ son **simétricos** respecto al punto medio de $BC$.

## Ejemplo 5: el ángulo del excentro

**Problema.** Prueba que $\angle BI_AC = 90^\circ - \frac A2$.

**Solución.** Las bisectrices interior y exterior en $B$ son perpendiculares, así que $\angle IBI_A = 90^\circ$, e igual $\angle ICI_A = 90^\circ$. El cuadrilátero $IBI_AC$ tiene dos ángulos rectos opuestos, así que es cíclico y $\angle BI_AC = 180^\circ - \angle BIC = 180^\circ - (90^\circ + \frac A2) = 90^\circ - \frac A2$. $\blacksquare$

> **Qué aprender:** $I$, $B$, $I_A$, $C$ están en una circunferencia de diámetro $II_A$, cuyo centro es justamente $M$.

## Inténtalo tú

Calcula $r_a$, el radio de la circunferencia exinscrita opuesta a $A$, en el triángulo con $a = 14$, $b = 15$, $c = 13$.

<details><summary>Pista</summary>

$r_a = \frac{\text{área}}{s - a} = \frac{84}{7}$.

</details>

## Para profundizar

- Evan Chen, [Fact 5](https://web.evanchen.cc/handouts/Fact5/Fact5.pdf): el lema del incentro-excentro (en inglés).
- Yufei Zhao, [Three Geometry Lemmas](https://yufeizhao.com/olympiad/three_geometry_lemmas.pdf) (en inglés).
