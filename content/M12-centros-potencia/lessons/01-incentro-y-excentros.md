# Incentro y excentros

Todo triángulo tiene una circunferencia **dentro** que toca sus tres lados, y tres circunferencias **fuera** que tocan un lado y las prolongaciones de los otros dos. Sus centros y los puntos donde tocan dan muchísimas longitudes fáciles de calcular.

## Las palabras que vamos a usar

- **Notación de lados:** $a = BC$ (opuesto a $A$), $b = CA$, $c = AB$. **Semiperímetro:** $s = \frac{a + b + c}{2}$, la mitad del perímetro.
  [[M12-lados]]
- **Bisectriz interior** de $A$: parte el ángulo $A$ en dos mitades. **Bisectriz exterior:** parte en dos el ángulo de afuera (el que se forma al prolongar un lado). Interior y exterior son **perpendiculares**, porque las dos mitades suman $\frac{180^\circ}{2} = 90^\circ$.
  [[M12-bisectrices]]
- **Incentro** $I$: donde se cortan las tres bisectrices interiores. Está a la misma distancia $r$ de los tres lados, así que es el centro de la **circunferencia inscrita** (radio $r$), que toca los tres lados.
  [[M12-incentro]]
- **Excentro** $I_A$: donde se cortan la bisectriz interior de $A$ y las exteriores de $B$ y $C$. Es el centro de la **circunferencia exinscrita** opuesta a $A$ (radio $r_a$): toca el lado $BC$ y las prolongaciones de $AB$ y $AC$.
  [[M12-excentro]]
- **Área** de un triángulo: $\frac{\text{base} \times \text{altura}}{2}$.

**Un ejemplo muy simple.** El triángulo $3, 4, 5$ tiene $s = 6$ y área $\frac{3 \cdot 4}{2} = 6$ (los catetos sirven de base y altura).

## Dos hechos base

**Tangentes iguales.** Desde un punto $P$ fuera de una circunferencia salen dos tangentes, y los segmentos desde $P$ hasta los puntos de tangencia **miden lo mismo**. Por qué: si las tocan en $X$ e $Y$ con centro $O$, los triángulos $OXP$ y $OYP$ son rectángulos (la tangente es perpendicular al radio), con $OX = OY$ y la hipotenusa $OP$ común; por Pitágoras $PX = PY$.

[[M12-tangentes]]

**Un ejemplo muy simple.** Si $OP = 5$ y el radio es $3$, cada tangente mide $\sqrt{25 - 9} = 4$.

**Área con el radio inscrito.** Uniendo $I$ con $A$, $B$, $C$, el triángulo se parte en tres triángulos con bases $a$, $b$, $c$ y la misma altura $r$. Sumando: $\text{área} = \frac{ra + rb + rc}{2} = rs$.

[[M12-area-r]]

**Un ejemplo muy simple.** En el $3, 4, 5$: $6 = r \cdot 6$, así que $r = 1$.

## Fórmulas que salen de aquí

- Si la circunferencia inscrita toca $BC$, $CA$, $AB$ en $D$, $E$, $F$: $AE = AF = s - a$, $BD = BF = s - b$, $CD = CE = s - c$ (ejemplo 1).
- $\text{área} = rs = r_a(s - a)$ (ejemplo 2).
- **Lema del incentro-excentro:** si $M$ es el punto medio del arco $BC$ que **no** contiene a $A$, entonces $MB = MC = MI = MI_A$ (ejemplo 3).

## Para qué sirve y cuál es el objetivo

Calcular longitudes y radios sin coordenadas, y reconocer circunferencias escondidas (como la de centro $M$). El objetivo típico es expresar todo en $a$, $b$, $c$, $s$.

## La receta

1. Pon nombre a las tangentes iguales desde cada vértice ($x$, $y$, $z$).
2. Escribe cada lado como suma de dos de ellas y despeja.
3. Para radios, parte el área en triángulos con altura $r$ (o $r_a$).
4. Si aparece la bisectriz cortando la circunferencia circunscrita, piensa en el lema.

## Cómo saber si lo hiciste bien

- Prueba con el $3, 4, 5$ ($s = 6$, $r = 1$) o con el $13, 14, 15$.
- Las tres tangentes $x + y + z$ deben sumar $s$.

## Ejemplo 1: longitudes de tangentes

**Problema.** En el triángulo con $a = 14$, $b = 15$, $c = 13$, la circunferencia inscrita toca $CA$ en $E$. Calcula $AE$.

[[M12-ej-tangentes]]

**Paso 1, nombres.** Tangentes iguales: $AE = AF = x$, $BF = BD = y$, $CD = CE = z$.

**Paso 2, los lados.** $AB = x + y = 13$, $BC = y + z = 14$, $CA = z + x = 15$.

**Paso 3, sumar todo.** $2(x + y + z) = 42$, así que $x + y + z = 21 = s$.

**Paso 4, despejar.** $x = (x + y + z) - (y + z) = 21 - 14 = 7$. $\blacksquare$

**Comprobación.** $y = 21 - 15 = 6$, $z = 21 - 13 = 8$; $x + y = 13$ ✓, $y + z = 14$ ✓, $z + x = 15$ ✓.

> **Qué aprender:** cada tangente es $s$ menos el lado **opuesto** al vértice: $AE = s - a$.

## Ejemplo 2: el radio inscrito

**Problema.** Calcula $r$ para el triángulo de lados $13$, $14$, $15$.

[[M12-ej-radio-inscrito]]

**Paso 1, el área.** Traza la altura desde el vértice opuesto al lado $14$; parte ese lado en $5$ y $9$. Comprobación con Pitágoras: $5^2 + 12^2 = 13^2$ y $9^2 + 12^2 = 15^2$, así que la altura es $12$. Área $= \frac{14 \cdot 12}{2} = 84$.

**Paso 2, la fórmula.** $s = 21$ y $\text{área} = rs$: $84 = 21r$.

**Paso 3, despejar.** $r = 4$. $\blacksquare$

> **Qué aprender:** para el excentro, el mismo truco da $\text{área} = r_a(s - a)$: con $I_A$ los triángulos sobre $AB$ y $AC$ se **suman** y el de $BC$ se **resta**, $\frac{r_a(b + c - a)}{2} = r_a(s - a)$.

## Ejemplo 3: el lema del incentro-excentro

**Problema.** La bisectriz desde $A$ corta otra vez a la circunferencia circunscrita en $M$. Prueba que $MB = MI$.

[[M12-ej-lema]]

**Paso 1, la meta.** $MB = MI$ es un isósceles en el triángulo $MBI$: basta $\angle MBI = \angle MIB$.

**Paso 2, $\angle MBI$.** Se parte en $\angle MBC + \angle CBI$. Por un lado $\angle MBC = \angle MAC = \frac A2$ (abarcan el arco $MC$). Por otro, $\angle CBI = \frac B2$ (bisectriz). Total: $\frac A2 + \frac B2$.

**Paso 3, $\angle MIB$.** Es exterior al triángulo $ABI$ (prolongando $AI$ hasta $M$): $\angle MIB = \angle IAB + \angle IBA = \frac A2 + \frac B2$.

**Paso 4, conclusión.** Los dos ángulos son iguales: $MB = MI$. $\blacksquare$

> **Qué aprender:** $M$ es el centro de la circunferencia que pasa por $B$, $I$, $C$ e $I_A$. Este lema aparece en una cantidad enorme de problemas.

## Ejemplo 4: incírculo y excírculo en el mismo lado

**Problema.** La circunferencia inscrita toca $BC$ en $D$ y la exinscrita de $A$ toca $BC$ en $D'$. Prueba que $BD = CD'$.

[[M12-ej-incirculo-excirculo]]

**Paso 1, nombres.** La exinscrita toca las prolongaciones de $AB$ y $AC$ en $T$ y $T'$.

**Paso 2, tangentes iguales tres veces.** Desde $A$: $AT = AT'$. Desde $B$: $BT = BD'$. Desde $C$: $CT' = CD'$.

**Paso 3, sumar.** $AT + AT' = (c + BT) + (b + CT') = c + b + BD' + CD' = a + b + c$. Así $AT = s$.

**Paso 4, despejar.** $BD' = BT = s - c$ y $CD' = CT' = s - b$. Por el ejemplo 1, $BD = s - b$. Así $BD = CD'$. $\blacksquare$

> **Qué aprender:** $D$ y $D'$ son **simétricos** respecto al punto medio de $BC$.

## Ejemplo 5: el ángulo del excentro

**Problema.** Prueba que $\angle BI_AC = 90^\circ - \frac A2$.

[[M12-ej-angulo-excentro]]

**Paso 1, ángulos rectos.** $BI$ y $BI_A$ son bisectrices interior y exterior en $B$: perpendiculares, $\angle IBI_A = 90^\circ$. Igual $\angle ICI_A = 90^\circ$.

**Paso 2, un cíclico.** En $IBI_AC$, los ángulos opuestos en $B$ y $C$ suman $180^\circ$: es cíclico.

**Paso 3, ángulos opuestos.** $\angle BI_AC = 180^\circ - \angle BIC$, y por la lección 1 del módulo anterior $\angle BIC = 90^\circ + \frac A2$. Así $\angle BI_AC = 90^\circ - \frac A2$. $\blacksquare$

> **Qué aprender:** $I$, $B$, $I_A$, $C$ están en una circunferencia de diámetro $II_A$, cuyo centro es justamente $M$.

## Inténtalo tú

Calcula $r_a$, el radio de la circunferencia exinscrita opuesta a $A$, en el triángulo con $a = 14$, $b = 15$, $c = 13$.

<details><summary>Pista</summary>

Usa $\text{área} = r_a(s - a)$ con el área $84$ del ejemplo 2 y $s - a = 7$.

</details>

## Para profundizar

- Evan Chen, [Fact 5](https://web.evanchen.cc/handouts/Fact5/Fact5.pdf): el lema del incentro-excentro (en inglés).
- Yufei Zhao, [Three Geometry Lemmas](https://yufeizhao.com/olympiad/three_geometry_lemmas.pdf) (en inglés).
