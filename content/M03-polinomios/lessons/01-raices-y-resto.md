# Raíces, factor y teorema del resto

Los polinomios aparecen en todas las olimpiadas. Esta lección define las palabras básicas y tres hechos que sostienen casi todo lo demás.

## Las palabras que vamos a usar

- **Polinomio:** una expresión $P(x) = a_n x^n + \cdots + a_1 x + a_0$, con números $a_i$ fijos (los **coeficientes**) y potencias enteras no negativas de $x$.
- **Grado** ($\deg P$): el mayor exponente con coeficiente distinto de $0$. $\deg(3x^4 - x + 2) = 4$.
- **Coeficiente principal:** el que acompaña a la potencia más alta ($3$ en el ejemplo). **Término independiente:** el que no lleva $x$ ($2$).
- **Raíz** de $P$: un número $r$ con $P(r) = 0$.
- **Evaluar** $P$ en $r$: sustituir $x$ por $r$ y calcular.
- **Dividir** $P$ entre $D$: encontrar el **cociente** $Q$ y el **resto** $R$ con $P(x) = D(x)\,Q(x) + R(x)$ y $\deg R < \deg D$. Es como $17 = 5 \cdot 3 + 2$, pero con polinomios.
- **$D$ divide a $P$:** el resto es $0$.
- **Número complejo:** un número $a + bi$ con $i^2 = -1$. Lo necesitarás para raíces que no son reales.

## Los tres hechos

1. **División:** para cualquier $D(x)$ no nulo, existen $Q$ y $R$ con $P(x) = D(x)\,Q(x) + R(x)$ y $\deg R < \deg D$.
2. **Teorema del factor / del resto:** el resto de dividir $P(x)$ entre $(x - r)$ es el número $P(r)$. En particular, $r$ es raíz si y solo si $(x - r)$ divide a $P(x)$.
3. **Pocas raíces:** un polinomio no nulo de grado $n$ tiene **a lo más $n$** raíces. Consecuencia: **si dos polinomios de grado $\le n$ coinciden en $n + 1$ puntos, son iguales.**

**Por qué vale el hecho 2.** Dividiendo entre $x - r$ (grado $1$), el resto tiene grado $0$: es un número $c$. Así $P(x) = (x - r)Q(x) + c$. Evaluando en $x = r$: $P(r) = 0 \cdot Q(r) + c = c$.

**Un ejemplo muy simple.** ¿Qué resto deja $P(x) = x^2 + 3x + 5$ al dividirlo entre $x - 1$? Sin dividir: $P(1) = 1 + 3 + 5 = 9$. Comprobación con la división: $x^2 + 3x + 5 = (x - 1)(x + 4) + 9$. ✓ Y como $9 \ne 0$, $1$ no es raíz.

## Para qué sirve y cuál es el objetivo

Casi nunca hay que hacer la división larga. El objetivo es **elegir buenos puntos** donde evaluar para que desaparezca lo que no conoces (el cociente) y quede solo lo que buscas.

## La receta

1. Escribe la forma general del resto: si $\deg D = 2$, el resto es $ax + b$ (dos incógnitas).
2. Escribe $P(x) = D(x)Q(x) + \text{resto}$.
3. **Evalúa en las raíces de $D$**: ahí $D(x) = 0$ y el cociente desaparece.
4. Resuelve el sistema para las incógnitas del resto.

## Cómo saber si lo hiciste bien

- ¿El resto tiene grado **menor** que el divisor?
- ¿Tienes tantas ecuaciones como incógnitas?
- Comprueba con un valor sencillo (por ejemplo $x = 0$) si puedes calcular $P$ ahí.

## Ejemplo 1: el resto sin dividir

**Problema.** Halla el resto de dividir $x^{100}$ entre $x^2 - 1$.

**Paso 1, forma del resto.** El divisor tiene grado $2$, así que el resto tiene grado $\le 1$: $ax + b$. Entonces $x^{100} = (x^2 - 1)Q(x) + ax + b$.

**Paso 2, raíces del divisor.** $x^2 - 1 = 0$ en $x = 1$ y $x = -1$.

**Paso 3, evaluar en $x = 1$.** $1^{100} = 0 \cdot Q(1) + a + b$, o sea $a + b = 1$.

**Paso 4, evaluar en $x = -1$.** $(-1)^{100} = 1$ (exponente par), así que $-a + b = 1$.

**Paso 5, resolver.** Sumando: $2b = 2$, $b = 1$; luego $a = 0$. El resto es $1$. $\blacksquare$

> **Qué aprender:** **evalúa en las raíces del divisor**: el término $D(x)Q(x)$ desaparece.

## Ejemplo 2: dos datos, dos incógnitas

**Problema.** Un polinomio deja resto $3$ al dividirlo entre $x - 1$ y resto $5$ al dividirlo entre $x - 2$. ¿Qué resto deja al dividirlo entre $(x-1)(x-2)$?

**Paso 1, traducir los datos.** Por el teorema del resto: $P(1) = 3$ y $P(2) = 5$.

**Paso 2, forma.** $(x-1)(x-2)$ tiene grado $2$: $P(x) = (x-1)(x-2)Q(x) + ax + b$.

**Paso 3, evaluar.** En $x = 1$: $3 = a + b$. En $x = 2$: $5 = 2a + b$.

**Paso 4, resolver.** Restando, $a = 2$; luego $b = 1$. El resto es $2x + 1$. $\blacksquare$

> **Qué aprender:** el resto entre un producto se arma con los restos entre cada factor.

## Ejemplo 3: raíces cúbicas de la unidad

**Problema.** Halla el resto de dividir $x^{2026} + x^{2} + 1$ entre $x^2 + x + 1$.

**Paso 1, raíces del divisor.** $x^2 + x + 1$ no tiene raíces reales. Llamemos $\omega$ a una raíz compleja. Truco: $x^3 - 1 = (x - 1)(x^2 + x + 1)$, así que $\omega^3 - 1 = 0$: **$\omega^3 = 1$**. La otra raíz, $\overline\omega$ (su conjugada), también cumple eso.

**Paso 2, reducir exponentes.** Como $\omega^3 = 1$, los exponentes se pueden reducir de $3$ en $3$: $2026 = 3 \cdot 675 + 1$, así que $\omega^{2026} = (\omega^3)^{675} \cdot \omega = \omega$.

**Paso 3, evaluar.** Resto $ax + b$. En $x = \omega$: $a\omega + b = \omega^{2026} + \omega^2 + 1 = \omega + \omega^2 + 1 = 0$ (porque $\omega$ es raíz de $x^2 + x + 1$). Igual con $\overline\omega$.

**Paso 4, concluir.** $ax + b$ tiene grado $\le 1$ y **dos** raíces distintas ($\omega$ y $\overline\omega$). El hecho 3 dice que un polinomio no nulo de grado $\le 1$ tiene a lo más $1$ raíz; como este tiene dos, es el polinomio $0$: $a = b = 0$. Así que $x^2 + x + 1$ divide a $x^{2026} + x^2 + 1$. $\blacksquare$

> **Qué aprender:** con $x^2 + x + 1$, la clave es $\omega^3 = 1$: los exponentes se reducen módulo $3$.

## Ejemplo 4: un polinomio que casi es $\frac{x}{x+1}$

**Problema.** $P$ tiene grado $n$ y cumple $P(k) = \frac{k}{k+1}$ para $k = 0, 1, \dots, n$. Halla $P(n+1)$.

**Paso 1, quitar la fracción.** Si $P(k) = \frac{k}{k+1}$, entonces $(k+1)P(k) - k = 0$. Define $Q(x) = (x + 1)P(x) - x$. Es un polinomio de grado $n + 1$.

**Paso 2, sus raíces.** $Q(k) = 0$ para $k = 0, 1, \dots, n$: son $n + 1$ raíces, tantas como su grado. Por el teorema del factor, $Q(x) = c\,x(x-1)(x-2)\cdots(x-n)$ para alguna constante $c$.

**Paso 3, hallar $c$.** Elige un $x$ donde conozcas $Q$ **sin** conocer $P$: en $x = -1$, $Q(-1) = 0 \cdot P(-1) + 1 = 1$. Por la fórmula: $Q(-1) = c\,(-1)(-2)\cdots(-(n+1)) = c\,(-1)^{n+1}(n+1)!$. Igualando: $c = \frac{(-1)^{n+1}}{(n+1)!}$.

**Paso 4, evaluar en $n + 1$.** $Q(n+1) = c\,(n+1)(n)\cdots(1) = c\,(n+1)! = (-1)^{n+1}$.

**Paso 5, despejar $P$.** De $Q(n+1) = (n+2)P(n+1) - (n+1)$:
$$P(n+1) = \frac{n + 1 + (-1)^{n+1}}{n+2}.$$
Comprobación con $n = 0$: $P$ constante con $P(0) = 0$, así que $P(1) = 0$; la fórmula da $\frac{1 - 1}{2} = 0$. ✓ $\blacksquare$

> **Qué aprender:** si $P$ "casi" es una función conocida en muchos puntos, arma un polinomio auxiliar que **se anule** ahí y factorízalo.

## Ejemplo 5: raíces racionales

**Problema.** Prueba que $x^3 - 3x + 1$ no tiene raíces racionales.

**Paso 1, el teorema.** Si $\frac pq$ (fracción simplificada) es raíz de un polinomio con coeficientes enteros, entonces $p$ divide al término independiente y $q$ al coeficiente principal.

**Paso 2, por qué es cierto (idea).** Sustituye y multiplica por $q^3$: $p^3 - 3pq^2 + q^3 = 0$. Todos los términos menos $q^3$ tienen $p$, así que $p \mid q^3$; como $p$ y $q$ no comparten factores, $p = \pm 1$. Igual, $q \mid p^3$ da $q = \pm 1$.

**Paso 3, candidatos.** Solo $\pm 1$.

**Paso 4, probarlos.** $P(1) = 1 - 3 + 1 = -1 \ne 0$. $P(-1) = -1 + 3 + 1 = 3 \ne 0$. Ninguno es raíz. $\blacksquare$

> **Qué aprender:** el teorema de la raíz racional reduce el problema a pocos candidatos.

## Inténtalo tú

Halla el resto de dividir $x^{2026} + x + 1$ entre $x^2 + x + 1$.

<details><summary>Pista</summary>

Igual que en el paso 2 del ejemplo 3: $\omega^3 = 1$ y $2026 = 3 \cdot 675 + 1$, así que $\omega^{2026} = \omega$. Ahora el resto $ax + b$ cumple $a\omega + b = \omega^{2026} + \omega + 1 = 2\omega + 1$, y lo mismo con $\overline\omega$. Dos raíces distintas para $(a - 2)x + (b - 1)$: ¿qué dice el hecho 3?

</details>

## Para profundizar

- Apuntes de OMA Foros: [Teorema del resto](https://omaforos.com.ar/viewtopic.php?t=736) y [Lema útil de polinomios](https://omaforos.com.ar/viewtopic.php?t=321).
- Yufei Zhao, [Polynomials](https://yufeizhao.com/olympiad/imo2008/zhao-polynomials.pdf) (en inglés).
