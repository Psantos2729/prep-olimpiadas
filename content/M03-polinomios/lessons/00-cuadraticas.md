# La ecuación cuadrática y el discriminante

Antes de los polinomios de cualquier grado conviene dominar los de grado $2$. Tienen una fórmula para sus raíces, un número que dice cuántas raíces reales hay (el discriminante) y una forma, completar el cuadrado, que sirve también para hallar valores mínimos.

## Las palabras que vamos a usar

- **Cuadrática:** una expresión $ax^2 + bx + c$ con $a \ne 0$. La **ecuación cuadrática** es $ax^2 + bx + c = 0$.
- **Raíz** (o solución): un número que, puesto en lugar de $x$, da $0$.
- **Completar el cuadrado:** reescribir $x^2 + bx$ como $\left(x + \frac{b}{2}\right)^2 - \frac{b^2}{4}$. Se comprueba desarrollando.
- **Discriminante:** $\Delta = b^2 - 4ac$.
- **Raíz doble:** cuando las dos raíces coinciden.

## La fórmula

Las raíces de $ax^2 + bx + c = 0$ son
$$x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}.$$

- Si $\Delta > 0$: dos raíces reales distintas.
- Si $\Delta = 0$: una raíz doble, $x = -\frac{b}{2a}$.
- Si $\Delta < 0$: ninguna raíz real (hay dos complejas).
  [[M03-discriminante]]

**De dónde sale.** Divide entre $a$: $x^2 + \frac{b}{a}x = -\frac{c}{a}$. Completa el cuadrado: $\left(x + \frac{b}{2a}\right)^2 = \frac{b^2}{4a^2} - \frac{c}{a} = \frac{b^2 - 4ac}{4a^2}$. Saca raíz de los dos lados y despeja $x$.

**Un ejemplo muy simple.** $x^2 - 5x + 6 = 0$: $\Delta = 25 - 24 = 1$, así que $x = \frac{5 \pm 1}{2}$, es decir $3$ o $2$. Comprobación: $9 - 15 + 6 = 0$. ✓

## Para qué sirve y cuál es el objetivo

Muchos problemas se reducen a una cuadrática después de un cambio de variable. El discriminante, además, contesta preguntas de "¿para qué valores del parámetro hay solución?" y da desigualdades: si una cuadrática nunca es negativa, su discriminante es $\le 0$.

## La receta

1. Lleva todo a la forma $ax^2 + bx + c = 0$.
2. Si factoriza a la vista, factoriza. Si no, usa la fórmula.
3. Si la pregunta es **cuántas** soluciones o **para qué parámetro**, mira solo el signo de $\Delta$.
4. Si la pregunta es un **mínimo o máximo**, completa el cuadrado: un cuadrado nunca es negativo.

## Cómo saber si lo hiciste bien

- Sustituye cada raíz en la ecuación original.
- Las dos raíces suman $-\frac{b}{a}$ y multiplican $\frac{c}{a}$ (lo verás en la lección de Vieta). Úsalo para comprobar.
- Si hiciste un cambio de variable, vuelve a la variable original y descarta lo que no sirva.

## Ejemplo 1: usar la fórmula

**Problema.** Resuelve $2x^2 + 3x - 2 = 0$.

**Paso 1, los coeficientes.** $a = 2$, $b = 3$, $c = -2$.

**Paso 2, discriminante.** $\Delta = 9 - 4 \cdot 2 \cdot (-2) = 9 + 16 = 25$.

**Paso 3, fórmula.** $x = \frac{-3 \pm 5}{4}$: $x = \frac{1}{2}$ o $x = -2$.

**Paso 4, comprobar.** $2 \cdot \frac14 + \frac32 - 2 = 0$. ✓ $8 - 6 - 2 = 0$. ✓

> **Qué aprender:** cuidado con los signos: $-4ac$ con $c$ negativo se vuelve suma.

## Ejemplo 2: un parámetro

**Problema.** ¿Para qué valores de $k$ la ecuación $x^2 + kx + 9 = 0$ tiene una raíz doble?

**Paso 1, la condición.** Raíz doble significa $\Delta = 0$.

**Paso 2, calcular.** $\Delta = k^2 - 36 = 0$, así que $k = 6$ o $k = -6$.

**Paso 3, comprobar.** Con $k = 6$: $x^2 + 6x + 9 = (x + 3)^2$. ✓

> **Qué aprender:** las preguntas de "cuántas raíces" se contestan con el signo del discriminante, sin resolver.

## Ejemplo 3: el mínimo completando el cuadrado

**Problema.** Halla el menor valor de $x^2 - 6x + 13$ para $x$ real.

[[M03-ej-minimo]]

**Paso 1, completar.** $x^2 - 6x = (x - 3)^2 - 9$. Así $x^2 - 6x + 13 = (x - 3)^2 + 4$.

**Paso 2, el cuadrado.** $(x - 3)^2 \ge 0$, y vale $0$ solo con $x = 3$.

**Paso 3, conclusión.** El mínimo es $4$, en $x = 3$.

> **Qué aprender:** completar el cuadrado muestra el mínimo y dónde se alcanza.

## Ejemplo 4: un cambio de variable

**Problema.** Resuelve $x^4 - 13x^2 + 36 = 0$.

**Paso 1, ver la cuadrática.** Llama $y = x^2$: queda $y^2 - 13y + 36 = 0$.

**Paso 2, resolver en $y$.** Factoriza: $(y - 4)(y - 9) = 0$, así que $y = 4$ o $y = 9$.

**Paso 3, volver a $x$.** $x^2 = 4$ da $x = \pm 2$; $x^2 = 9$ da $x = \pm 3$. Cuatro soluciones.

> **Qué aprender:** si la ecuación solo tiene $x^4$ y $x^2$, es una cuadrática disfrazada.

## Ejemplo 5: el discriminante como desigualdad

**Problema.** Los reales $x$, $y$ cumplen $x + y = 4$. Prueba que $xy \le 4$.

[[M03-ej-producto]]

**Paso 1, una cuadrática con esas raíces.** $x$ e $y$ son las raíces de $t^2 - 4t + xy = 0$, porque $(t - x)(t - y) = t^2 - (x + y)t + xy$.

**Paso 2, raíces reales.** $x$ e $y$ son reales, así que el discriminante no es negativo: $16 - 4xy \ge 0$.

**Paso 3, despejar.** $xy \le 4$, con igualdad cuando $\Delta = 0$, o sea $x = y = 2$.

> **Qué aprender:** si sabes que una cuadrática tiene raíces reales, $\Delta \ge 0$ es una desigualdad gratis.

## Inténtalo tú

¿Para qué valores de $m$ la ecuación $x^2 - 2mx + m + 6 = 0$ no tiene raíces reales?

<details><summary>Pista</summary>

Pide $\Delta < 0$: $4m^2 - 4(m + 6) < 0$, es decir $m^2 - m - 6 < 0$. Factoriza.

</details>

## Para profundizar

- Apunte de OMA Foros: [Apunte de álgebra OMA](https://omaforos.com.ar/viewtopic.php?t=542).
