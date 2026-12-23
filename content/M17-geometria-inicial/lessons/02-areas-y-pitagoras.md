# Áreas y el teorema de Pitágoras

El área mide cuánto espacio ocupa una figura. En olimpiada casi nunca se mide con regla: se calcula partiendo la figura, comparando triángulos o usando el teorema de Pitágoras. Esta lección junta las fórmulas básicas y las ideas para usarlas con astucia.

## Las palabras que vamos a usar

- **Área:** cuántos cuadrados de $1 \times 1$ caben en la figura. Un rectángulo de $3 \times 4$ tiene área $12$.
  [[M17-area]]
- **Base y altura** de un triángulo: la base es cualquier lado; la altura es la distancia del vértice opuesto a la recta de esa base, medida en **perpendicular** (formando $90^\circ$).
  [[M17-altura]] [[M17-altura-fuera]]
- **Triángulo rectángulo:** tiene un ángulo de $90^\circ$. Los dos lados que forman ese ángulo son los **catetos**; el lado opuesto, el más largo, es la **hipotenusa**.
  [[M17-rectangulo]]
- **Raíz cuadrada:** $\sqrt{25} = 5$ porque $5 \cdot 5 = 25$.
- **Semiperímetro:** la mitad del perímetro, $s = \frac{a + b + c}{2}$.

## Las fórmulas

| Figura | Área |
| --- | --- |
| Rectángulo | base $\times$ altura |
| Triángulo | $\dfrac{\text{base} \times \text{altura}}{2}$ |
| Paralelogramo | base $\times$ altura |
| Trapecio | $\dfrac{(\text{base mayor} + \text{base menor}) \times \text{altura}}{2}$ |
| Triángulo con lados $a, b, c$ (Herón) | $\sqrt{s(s-a)(s-b)(s-c)}$ |

[[M17-paralelogramo-area]] [[M17-trapecio-area]]

**Teorema de Pitágoras.** En un triángulo rectángulo con catetos $a, b$ e hipotenusa $c$: $a^2 + b^2 = c^2$.

[[M17-pitagoras]]

**Un ejemplo muy simple.** Catetos $3$ y $4$: $9 + 16 = 25 = c^2$, así que la hipotenusa mide $5$. El área es $\frac{3 \cdot 4}{2} = 6$. Con Herón: $s = 6$ y $\sqrt{6 \cdot 3 \cdot 2 \cdot 1} = \sqrt{36} = 6$. ✓

## Para qué sirve y cuál es el objetivo

Las áreas sirven para medir, pero sobre todo para **comparar**: dos triángulos con la misma altura tienen áreas en la misma proporción que sus bases. Pitágoras sirve para hallar distancias que no te dan. El objetivo es elegir la fórmula que use los datos que tienes.

## La receta

1. Si la figura es rara, **pártela** en triángulos y rectángulos, o **réstala** de una figura grande.
2. Si dos triángulos comparten altura, compara sus bases.
3. Si aparece un ángulo recto, busca un Pitágoras. Si no aparece, traza una altura y crea uno.
4. Si te dan los tres lados y nada más, usa Herón.

## Cómo saber si lo hiciste bien

- Las unidades: un área sale en unidades al cuadrado.
- Calcula el área de dos formas distintas (por ejemplo, con dos bases diferentes) y compara.
- La hipotenusa siempre es el lado más largo.

## Ejemplo 1: por qué funciona Pitágoras

**Problema.** Explica con áreas por qué $a^2 + b^2 = c^2$.

**Paso 1, armar un cuadrado.** Toma un cuadrado de lado $a + b$. En cada esquina pon una copia del triángulo rectángulo de catetos $a$ y $b$, de modo que las hipotenusas formen un cuadrado inclinado en el centro, de lado $c$.

[[M17-pitagoras-prueba]]

**Paso 2, contar el área de dos formas.** El cuadrado grande tiene área $(a + b)^2 = a^2 + 2ab + b^2$. También es: cuatro triángulos más el cuadrado del centro, $4 \cdot \frac{ab}{2} + c^2 = 2ab + c^2$.

**Paso 3, igualar.** $a^2 + 2ab + b^2 = 2ab + c^2$. Quitando $2ab$ de los dos lados: $a^2 + b^2 = c^2$.

> **Qué aprender:** contar la misma área de dos formas da una ecuación. Es una de las ideas más poderosas de la geometría.

## Ejemplo 2: misma altura, áreas proporcionales

**Problema.** En el triángulo $ABC$ de área $30$, el punto $D$ está sobre $BC$ con $BD = 2$ y $DC = 3$. ¿Cuál es el área del triángulo $ABD$?

[[M17-misma-altura]]

**Paso 1, la altura común.** $ABD$ y $ADC$ tienen el mismo vértice $A$ y sus bases están sobre la misma recta $BC$: tienen la misma altura $h$.

**Paso 2, proporción.** Área de $ABD$ $= \frac{2h}{2}$ y de $ADC$ $= \frac{3h}{2}$. Están en razón $2 : 3$.

**Paso 3, repartir.** Las dos suman $30$. Partes $2 + 3 = 5$; cada parte vale $6$. Área de $ABD = 12$.

> **Qué aprender:** con la misma altura, las áreas se reparten como las bases. No hace falta saber $h$.

## Ejemplo 3: una altura que no te dan

**Problema.** Un triángulo isósceles tiene lados $10$, $10$ y $12$. Halla su área.

**Paso 1, trazar la altura.** Desde el vértice entre los dos lados de $10$ baja la altura a la base $12$. En un isósceles cae en el **punto medio**: parte la base en $6$ y $6$.

[[M17-ej-altura]]

**Paso 2, Pitágoras.** Queda un triángulo rectángulo con hipotenusa $10$ y cateto $6$. El otro cateto $h$ cumple $h^2 + 36 = 100$, $h^2 = 64$, $h = 8$.

**Paso 3, área.** $\frac{12 \cdot 8}{2} = 48$. Con Herón: $s = 16$, $\sqrt{16 \cdot 6 \cdot 6 \cdot 4} = \sqrt{2304} = 48$. ✓

> **Qué aprender:** si te falta una altura, trázala: crea un triángulo rectángulo y Pitágoras hace el resto.

## Ejemplo 4: restar a una figura grande

**Problema.** El cuadrado $ABCD$ tiene lado $6$. $M$ es el punto medio de $BC$ y $N$ el de $CD$. Halla el área del triángulo $AMN$.

[[M17-ej-restar]]

**Paso 1, el plan.** $AMN$ está inclinado. Mejor: área del cuadrado menos los tres triángulos rectángulos que sobran.

**Paso 2, los sobrantes.** $ABM$: catetos $6$ y $3$, área $9$. $MCN$: catetos $3$ y $3$, área $4{,}5$. $ADN$: catetos $6$ y $3$, área $9$.

**Paso 3, restar.** $36 - 9 - 4{,}5 - 9 = 13{,}5$.

> **Qué aprender:** un triángulo inclinado dentro de un rectángulo se calcula restando los triángulos rectángulos de las esquinas.

## Ejemplo 5: Herón cuando no hay ángulo recto

**Problema.** Halla el área del triángulo de lados $13$, $14$ y $15$ y la altura sobre el lado $14$.

[[M17-ej-heron]]

**Paso 1, semiperímetro.** $s = \frac{13 + 14 + 15}{2} = 21$.

**Paso 2, Herón.** $\sqrt{21 \cdot 8 \cdot 7 \cdot 6}$. Factoriza: $21 \cdot 8 \cdot 7 \cdot 6 = (3 \cdot 7)(2^3)(7)(2 \cdot 3) = 2^4 \cdot 3^2 \cdot 7^2$. Su raíz es $2^2 \cdot 3 \cdot 7 = 84$.

**Paso 3, la altura.** $84 = \frac{14 \cdot h}{2}$, así que $h = 12$.

> **Qué aprender:** para sacar la raíz en Herón, factoriza en primos: la raíz parte cada exponente a la mitad.

## Inténtalo tú

Un rectángulo tiene diagonal $13$ y un lado $5$. Halla su área.

[[M17-try2]]

<details><summary>Pista</summary>

La diagonal parte al rectángulo en dos triángulos rectángulos con hipotenusa $13$.

</details>

## Para profundizar

- Apuntes de geometría en [OMA Foros](https://omaforos.com.ar/viewforum.php?f=6).
