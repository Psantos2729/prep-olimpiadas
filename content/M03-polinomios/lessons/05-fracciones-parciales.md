# Fracciones parciales y sumas telescópicas

Una fracción como $\frac{1}{k(k+1)}$ parece difícil de sumar muchas veces. Pero se parte en $\frac1k - \frac{1}{k+1}$, y al sumar casi todo se cancela. Esta lección enseña a partir fracciones con polinomios (fracciones parciales) y a usarlas para sumas que "se pliegan" como un telescopio.

## Las palabras que vamos a usar

- **Fracción de polinomios:** $\frac{P(x)}{Q(x)}$ con $P$ y $Q$ polinomios.
- **Fracciones parciales:** escribir $\frac{P(x)}{Q(x)}$ como suma de fracciones más simples, una por cada factor de $Q$. Por ejemplo $\frac{1}{x(x+1)} = \frac{1}{x} - \frac{1}{x+1}$.
- **Suma telescópica:** una suma $\sum (a_k - a_{k+1})$ en la que cada término cancela parte del siguiente, y solo sobreviven los extremos: $a_1 - a_{n+1}$.
- **$\sum_{k=1}^{n}$:** se lee "suma desde $k = 1$ hasta $n$". $\sum_{k=1}^{3} k^2 = 1 + 4 + 9$.

## El método

Si $Q(x) = (x - r_1)(x - r_2)\cdots(x - r_m)$ con $r_i$ distintos y $\deg P < m$, existen números $A_1, \dots, A_m$ con
$$\frac{P(x)}{Q(x)} = \frac{A_1}{x - r_1} + \cdots + \frac{A_m}{x - r_m}.$$

**Cómo hallar $A_1$ (truco de tapar).** Multiplica todo por $(x - r_1)$ y pon $x = r_1$: los demás términos se anulan y queda $A_1 = \frac{P(r_1)}{\text{(los otros factores de } Q \text{ evaluados en } r_1)}$.

**Un ejemplo muy simple.** $\frac{1}{x(x+2)} = \frac{A}{x} + \frac{B}{x + 2}$. Tapa $x$ y pon $x = 0$: $A = \frac{1}{0 + 2} = \frac12$. Tapa $x + 2$ y pon $x = -2$: $B = \frac{1}{-2} = -\frac12$. Así $\frac{1}{x(x+2)} = \frac12\left(\frac1x - \frac{1}{x+2}\right)$. Comprobación con $x = 1$: $\frac13 = \frac12\left(1 - \frac13\right)$. ✓

## Para qué sirve y cuál es el objetivo

Sumas como $\sum \frac{1}{k(k+2)}$ o $\sum \frac{1}{k^2 + 3k + 2}$ aparecen en todas las olimpiadas. El objetivo es convertir cada término en una **resta** $a_k - a_{k+j}$ para que la suma se cancele.

## La receta

1. Factoriza el denominador.
2. Parte en fracciones parciales con el truco de tapar.
3. Escribe los primeros términos y los últimos de la suma, uno debajo de otro, y mira qué se cancela.
4. Suma solo lo que sobrevive.

## Cómo saber si lo hiciste bien

- Comprueba la descomposición en un valor de $x$ cualquiera.
- Calcula la suma con $n = 1$ y $n = 2$ a mano y compárala con tu fórmula.
- Si los saltos son de $2$ (como $\frac1k - \frac1{k+2}$), sobreviven **dos** términos al inicio y dos al final.

## Ejemplo 1: el telescopio básico

**Problema.** Calcula $\sum_{k=1}^{99} \frac{1}{k(k+1)}$.

**Paso 1, partir.** $\frac{1}{k(k+1)} = \frac1k - \frac{1}{k+1}$.

**Paso 2, escribir.** $\left(1 - \frac12\right) + \left(\frac12 - \frac13\right) + \cdots + \left(\frac{1}{99} - \frac{1}{100}\right)$.

**Paso 3, cancelar.** Queda $1 - \frac{1}{100} = \frac{99}{100}$.

> **Qué aprender:** con saltos de $1$ sobrevive el primero y el último.

## Ejemplo 2: saltos de dos

**Problema.** Calcula $\sum_{k=1}^{n} \frac{1}{k(k+2)}$.

**Paso 1, partir.** Del ejemplo muy simple, $\frac{1}{k(k+2)} = \frac12\left(\frac1k - \frac1{k+2}\right)$.

**Paso 2, qué se cancela.** El $-\frac13$ de $k = 1$ se cancela con el $+\frac13$ de $k = 3$, y así. Sobreviven los positivos $\frac11, \frac12$ (que nadie cancela) y los negativos $-\frac{1}{n+1}, -\frac{1}{n+2}$.

**Paso 3, sumar.** $\frac12\left(1 + \frac12 - \frac{1}{n+1} - \frac{1}{n+2}\right)$.

**Paso 4, comprobar con $n = 1$.** Fórmula: $\frac12\left(\frac32 - \frac12 - \frac13\right) = \frac13$. Directo: $\frac{1}{3}$. ✓

> **Qué aprender:** con saltos de $2$ sobreviven dos términos de cada lado.

## Ejemplo 3: factorizar primero

**Problema.** Calcula $\sum_{k=1}^{48} \frac{1}{k^2 + 3k + 2}$.

**Paso 1, factorizar.** $k^2 + 3k + 2 = (k + 1)(k + 2)$.

**Paso 2, partir.** $\frac{1}{k+1} - \frac{1}{k+2}$.

**Paso 3, telescopio.** Sobreviven $\frac12 - \frac{1}{50} = \frac{24}{50} = \frac{12}{25}$.

> **Qué aprender:** un denominador cuadrático casi siempre factoriza en dos consecutivos o cercanos.

## Ejemplo 4: tres factores

**Problema.** Calcula $\sum_{k=1}^{n} \frac{1}{k(k+1)(k+2)}$.

**Paso 1, la idea.** $\frac{1}{k(k+1)} - \frac{1}{(k+1)(k+2)} = \frac{(k+2) - k}{k(k+1)(k+2)} = \frac{2}{k(k+1)(k+2)}$.

**Paso 2, reescribir.** Cada término es $\frac12\left(\frac{1}{k(k+1)} - \frac{1}{(k+1)(k+2)}\right)$, una resta de $a_k$ y $a_{k+1}$ con $a_k = \frac{1}{k(k+1)}$.

**Paso 3, telescopio.** $\frac12\left(\frac12 - \frac{1}{(n+1)(n+2)}\right)$.

**Paso 4, comprobar con $n = 1$.** $\frac12\left(\frac12 - \frac16\right) = \frac16$. ✓

> **Qué aprender:** no siempre hay que partir hasta fracciones de un solo factor: busca la resta $a_k - a_{k+1}$ que funcione.

## Ejemplo 5: raíces que se pliegan

**Problema.** Calcula $\sum_{k=1}^{99} \frac{1}{\sqrt{k} + \sqrt{k+1}}$.

**Paso 1, racionalizar.** Multiplica arriba y abajo por $\sqrt{k+1} - \sqrt{k}$: el denominador queda $(k + 1) - k = 1$. Cada término es $\sqrt{k+1} - \sqrt{k}$.

**Paso 2, telescopio.** Sobreviven $\sqrt{100} - \sqrt{1} = 9$.

> **Qué aprender:** la idea del telescopio no es solo para fracciones: cualquier término que se escriba como $a_{k+1} - a_k$ se suma igual.

## Inténtalo tú

Calcula $\sum_{k=1}^{10} \frac{2}{(2k - 1)(2k + 1)}$.

<details><summary>Pista</summary>

$\frac{2}{(2k-1)(2k+1)} = \frac{1}{2k-1} - \frac{1}{2k+1}$.

</details>

## Para profundizar

- Evan Chen, [Summation](https://web.evanchen.cc/handouts/Summation/Summation.pdf) (en inglés).
