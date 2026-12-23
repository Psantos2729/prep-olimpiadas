# La ecuación de Cauchy y la regularidad

La ecuación de **Cauchy** es $f(x + y) = f(x) + f(y)$. Aparece escondida en muchísimos problemas, así que conviene saber exactamente qué se puede concluir de ella y qué no.

## Las palabras que vamos a usar

- **Ecuación de Cauchy:** $f(x + y) = f(x) + f(y)$ para todo $x, y$. En palabras: "la $f$ de una suma es la suma de las $f$".
- **Lineal:** $f(x) = cx$ para una constante $c$. Toda función lineal cumple Cauchy: $c(x + y) = cx + cy$.
- **Racional** ($\mathbb Q$): fracción de enteros, $\frac mn$. **Real** ($\mathbb R$): cualquier número de la recta, incluidos $\sqrt2$ y $\pi$.
- **Monótona:** siempre creciente o siempre decreciente.
- **Continua:** su gráfica se dibuja sin levantar el lápiz (sin saltos).
- **Acotada en un intervalo:** en ese tramo, sus valores no pasan de cierto número.
- **Regularidad:** cualquier propiedad de este tipo (monótona, continua, acotada).
- **Impar:** $f(-x) = -f(x)$.

## Qué se puede concluir

- **En los racionales, siempre:** $f(q) = q \cdot f(1)$ para todo racional $q$.
- **En los reales, solo con regularidad:** si además $f$ es monótona, continua o acotada en algún intervalo, entonces $f(x) = cx$.
- **Sin regularidad** existen soluciones "monstruosas" que no son lineales. Por eso, en los reales, **no puedes** concluir $f(x) = cx$ solo con Cauchy: tienes que sacar la regularidad del propio problema.

**Un ejemplo muy simple.** Si $f$ cumple Cauchy y $f(1) = 5$, ¿cuánto vale $f(3)$? $f(2) = f(1 + 1) = 5 + 5 = 10$, y $f(3) = f(2 + 1) = 10 + 5 = 15$. En general $f(n) = 5n$ para enteros positivos: así empieza la prueba del ejemplo 1.

## Para qué sirve y cuál es el objetivo

Muchas ecuaciones, después de restar algo (como $x^2$ o $f(0)$), se convierten en Cauchy. El objetivo es: (1) llegar a Cauchy, (2) encontrar en el problema alguna regularidad, y (3) concluir que es lineal.

## La receta

1. Si la ecuación tiene un término "molesto" ($xy$, una constante), réstalo para obtener Cauchy.
2. Saca $f(0) = 0$ y $f(-x) = -f(x)$.
3. Busca regularidad: ¿el problema dice "continua", "creciente", "$f(x) \ge 0$"?
4. Concluye $f(x) = cx$ y vuelve a la función original. Verifica.

## Cómo saber si lo hiciste bien

- En los **reales**, ¿usaste alguna regularidad? Si no, la conclusión $f(x) = cx$ es un error.
- En los **racionales** no hace falta regularidad.
- ¿Verificaste la respuesta en la ecuación original?

## Ejemplo 1: Cauchy en los racionales

**Problema.** Si $f: \mathbb Q \to \mathbb R$ cumple $f(x + y) = f(x) + f(y)$, prueba que $f(q) = q\,f(1)$.

**Paso 1, el cero.** $x = y = 0$: $f(0) = 2f(0)$, así que $f(0) = 0$.

**Paso 2, impar.** $y = -x$: $f(0) = f(x) + f(-x)$, así que $f(-x) = -f(x)$.

**Paso 3, múltiplos enteros.** Por inducción, $f(nx) = n\,f(x)$ para $n \ge 1$: vale para $n = 1$, y $f((n+1)x) = f(nx) + f(x) = (n + 1)f(x)$. Por el paso 2, también para $n$ negativo.

**Paso 4, fracciones.** Sea $q = \frac mn$ con $n \ge 1$. Por el paso 3 con $x = q$: $n\,f(q) = f(nq) = f(m) = m\,f(1)$. Dividiendo entre $n$: $f(q) = \frac mn f(1) = q\,f(1)$. $\blacksquare$

> **Qué aprender:** el orden es naturales $\to$ enteros $\to$ racionales. Cada paso usa solo la ecuación.

## Ejemplo 2: monótona implica lineal

**Problema.** $f: \mathbb R \to \mathbb R$ es creciente y cumple Cauchy. Prueba que $f(x) = cx$ con $c = f(1)$.

**Paso 1, en los racionales ya sabemos.** El ejemplo 1 probó que una $f$ que cumple Cauchy vale $f(q) = q\,f(1) = cq$ para todo racional $q$ (solo usó la ecuación, así que sirve aquí). Además $c = f(1) \ge f(0) = 0$ (creciente).

**Paso 2, apretar.** Sea $x$ real cualquiera y $p < x < q$ dos racionales. Por ser creciente: $f(p) \le f(x) \le f(q)$, o sea $cp \le f(x) \le cq$.

**Paso 3, acercar.** Hay racionales tan cerca de $x$ como quieras (por ejemplo, las aproximaciones decimales de $x$). Si $p$ y $q$ se acercan a $x$, $cp$ y $cq$ se acercan a $cx$, y $f(x)$ queda atrapado en medio. Así $f(x) = cx$. $\blacksquare$

> **Qué aprender:** los racionales están **en todas partes**: cualquier propiedad que permita "apretar" $f(x)$ entre valores racionales cierra el problema.

## Ejemplo 3: la ecuación de Jensen

**Problema.** Halla todas las $f: \mathbb R \to \mathbb R$ **continuas** con $f\!\left(\frac{x + y}{2}\right) = \frac{f(x) + f(y)}{2}$.

[[M04-ej-media]]

**Paso 1, quitar la constante.** Sea $g(x) = f(x) - f(0)$. Restando $f(0)$ en ambos lados, $g$ cumple la misma ecuación, y $g(0) = 0$.

**Paso 2, $y = 0$.** $g\!\left(\frac x2\right) = \frac{g(x) + 0}{2}$, es decir $g\!\left(\frac x2\right) = \frac{g(x)}{2}$.

**Paso 3, aparece Cauchy.** $g(x + y) = 2\,g\!\left(\frac{x + y}{2}\right)$ (paso 2 con $x + y$) $= 2 \cdot \frac{g(x) + g(y)}{2} = g(x) + g(y)$.

**Paso 4, regularidad.** $g$ cumple Cauchy y es continua (porque $f$ lo es). Por el ejemplo 1, $g(q) = cq$ en los racionales, con $c = g(1)$. Para un real $x$, toma racionales $q$ cada vez más cerca de $x$: $g(q) = cq$ se acerca a $cx$ y, por ser continua, $g(q)$ se acerca a $g(x)$. Así $g(x) = cx$ (es el mismo "apretar" del ejemplo 2, con continuidad en lugar de monotonía).

**Paso 5, respuesta.** $f(x) = cx + d$. Verificación: $c\frac{x + y}{2} + d = \frac{(cx + d) + (cy + d)}{2}$. ✓ $\blacksquare$

> **Qué aprender:** quitar $f(0)$ es el truco estándar para convertir ecuaciones "afines" en Cauchy.

## Ejemplo 4: Cauchy disfrazada

**Problema.** Halla todas las $f: \mathbb Q \to \mathbb Q$ con $f(x + y) = f(x) + f(y) + xy$.

**Paso 1, el estorbo.** $xy$ viene de un cuadrado: $\frac{(x+y)^2}{2} = \frac{x^2}{2} + \frac{y^2}{2} + xy$.

**Paso 2, restar.** $g(x) = f(x) - \frac{x^2}{2}$. Entonces $g(x + y) = f(x) + f(y) + xy - \frac{x^2}{2} - \frac{y^2}{2} - xy = g(x) + g(y)$.

**Paso 3, racionales.** $g$ cumple Cauchy en los racionales, y el ejemplo 1 dice que entonces $g(x) = x\,g(1)$; llama $c = g(1)$. (En $\mathbb Q$ no hace falta regularidad.) Así $g(x) = cx$.

**Paso 4, respuesta.** $f(x) = \frac{x^2}{2} + cx$ con $c$ racional. Todas cumplen (rehaz el paso 2 al revés). $\blacksquare$

> **Qué aprender:** el término cruzado $xy$ "viene de" un cuadrado.

## Ejemplo 5: sacar la regularidad de la ecuación

**Problema.** Halla todas las $f: \mathbb R \to \mathbb R$ con $f(x + y) = f(x) + f(y)$ y $f(x) \ge 0$ para todo $x \ge 0$.

**Paso 1, buscar monotonía.** Sean $x \le y$. Escribe $y = x + (y - x)$ con $y - x \ge 0$.

**Paso 2, usar Cauchy.** $f(y) = f(x) + f(y - x)$.

**Paso 3, usar la condición.** $f(y - x) \ge 0$, así que $f(y) \ge f(x)$: $f$ es **creciente**.

**Paso 4, concluir.** El ejemplo 2 probó que una $f$ creciente que cumple Cauchy es $f(x) = cx$ con $c = f(1)$. Aquí $c = f(1) \ge 0$ por la condición. Todas estas cumplen. $\blacksquare$

> **Qué aprender:** "$f \ge 0$ en los positivos" más Cauchy da monotonía.

## Inténtalo tú

$f: \mathbb R \to \mathbb R$ cumple Cauchy y $|f(x)| \le 1$ para $x \in [0, 1]$. Prueba que $f(x) = cx$.

<details><summary>Pista</summary>

Sea $c = f(1)$ y $h(x) = f(x) - cx$, que cumple Cauchy, vale $0$ en los racionales y está acotada en $[0, 1]$. Si $h(x_0) \ne 0$, $h(n x_0) = n\,h(x_0)$ crece sin límite; mueve $n x_0$ a $[0, 1]$ restando un racional.

</details>

## Para profundizar

- Evan Chen, [Monsters](https://web.evanchen.cc/handouts/Monsters/Monsters.pdf): por qué Cauchy sola no basta en los reales (en inglés).
- Evan Chen, [OTIS Excerpts](https://web.evanchen.cc/textbooks/OTIS-Excerpts.pdf), capítulo de ecuaciones funcionales (en inglés).
