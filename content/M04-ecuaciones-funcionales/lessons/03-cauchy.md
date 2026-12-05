# La ecuación de Cauchy y la regularidad

La ecuación de **Cauchy** es $f(x + y) = f(x) + f(y)$. Aparece escondida en muchísimos problemas, así que conviene saber exactamente qué se puede concluir de ella.

- **En los racionales**, siempre: $f(q) = q\,f(1)$ para todo $q \in \mathbb Q$.
- **En los reales**, solo con una hipótesis extra: si $f$ es **monótona**, **continua** o **acotada** en algún intervalo, entonces $f(x) = cx$.
- Sin hipótesis extra existen soluciones "monstruosas" que no son lineales. Por eso, en un problema sobre los reales, **no puedes** concluir $f(x) = cx$ solo de Cauchy: tienes que sacar la regularidad de la propia ecuación.

## Ejemplo 1: Cauchy en los racionales

**Problema.** Si $f: \mathbb Q \to \mathbb R$ cumple $f(x + y) = f(x) + f(y)$, prueba que $f(q) = q\,f(1)$.

**Solución.** $x = y = 0$ da $f(0) = 0$, y $y = -x$ da $f(-x) = -f(x)$. Por inducción $f(nx) = n\,f(x)$ para $n \ge 1$, y por la imparidad para todo entero $n$. Con $q = \frac mn$ ($n \ge 1$): $n\,f(q) = f(nq) = f(m) = m\,f(1)$, así que $f(q) = \frac mn f(1)$. $\blacksquare$

> **Qué aprender:** el orden es $\mathbb N \to \mathbb Z \to \mathbb Q$. Cada paso usa solo la ecuación.

## Ejemplo 2: monótona implica lineal

**Problema.** $f: \mathbb R \to \mathbb R$ es creciente y cumple Cauchy. Prueba que $f(x) = cx$ con $c = f(1)$.

**Solución.** Por el ejemplo 1, $f(q) = cq$ en los racionales, y $c = f(1) \ge f(0) = 0$. Sea $x$ real y $p < x < q$ racionales. Por ser creciente, $cp = f(p) \le f(x) \le f(q) = cq$. Tomando $p$ y $q$ tan cerca de $x$ como se quiera, $f(x) = cx$. $\blacksquare$

> **Qué aprender:** los racionales están **en todas partes**: cualquier hipótesis que permita "apretar" $f(x)$ entre valores racionales cierra el problema.

## Ejemplo 3: la ecuación de Jensen

**Problema.** Halla todas las $f: \mathbb R \to \mathbb R$ **continuas** con $f\!\left(\frac{x + y}{2}\right) = \frac{f(x) + f(y)}{2}$.

**Solución.** Sea $g(x) = f(x) - f(0)$, que también cumple la ecuación y $g(0) = 0$. Con $y = 0$: $g\!\left(\frac x2\right) = \frac{g(x)}{2}$. Entonces
$$g(x + y) = 2\,g\!\left(\frac{x + y}{2}\right) = g(x) + g(y).$$
Así $g$ cumple Cauchy y es continua, de modo que $g(x) = cx$ (la continuidad permite apretar como en el ejemplo 2). Respuesta: $f(x) = cx + d$, que cumple. $\blacksquare$

> **Qué aprender:** quitar $f(0)$ es el truco estándar para convertir ecuaciones "afines" en Cauchy.

## Ejemplo 4: Cauchy disfrazada

**Problema.** Halla todas las $f: \mathbb Q \to \mathbb Q$ con $f(x + y) = f(x) + f(y) + xy$.

**Solución.** Como $\frac{(x+y)^2}{2} = \frac{x^2}{2} + \frac{y^2}{2} + xy$, la función $g(x) = f(x) - \frac{x^2}{2}$ cumple Cauchy en $\mathbb Q$. Por el ejemplo 1, $g(x) = cx$, y $f(x) = \frac{x^2}{2} + cx$ con $c \in \mathbb Q$. Todas cumplen. $\blacksquare$

> **Qué aprender:** el término cruzado $xy$ "viene de" un cuadrado. Lo mismo con $x^2 y + xy^2$, que viene de un cubo.

## Ejemplo 5: sacar la regularidad de la ecuación

**Problema.** Halla todas las $f: \mathbb R \to \mathbb R$ con $f(x + y) = f(x) + f(y)$ y $f(x) \ge 0$ para todo $x \ge 0$.

**Solución.** Si $x \le y$, entonces $f(y) = f(x) + f(y - x) \ge f(x)$: $f$ es **creciente**. Por el ejemplo 2, $f(x) = cx$ con $c \ge 0$, y todas sirven. $\blacksquare$

> **Qué aprender:** positividad en $[0, \infty)$ más Cauchy da monotonía. Busca en el problema algo que diga "$f \ge 0$" (por ejemplo, un cuadrado).

## Inténtalo tú

$f: \mathbb R \to \mathbb R$ cumple Cauchy y $|f(x)| \le 1$ para $x \in [0, 1]$. Prueba que $f(x) = cx$.

<details><summary>Pista</summary>

Sea $c = f(1)$ y $h(x) = f(x) - cx$, que cumple Cauchy, vale $0$ en los racionales y está acotada en $[0, 1]$. Si $h(x_0) \ne 0$, $h(n x_0) = n\,h(x_0)$ crece sin límite; mueve $n x_0$ a $[0, 1]$ restando un racional.

</details>

## Para profundizar

- Evan Chen, [Monsters](https://web.evanchen.cc/handouts/Monsters/Monsters.pdf): por qué Cauchy sola no basta en los reales (en inglés).
- Evan Chen, [OTIS Excerpts](https://web.evanchen.cc/textbooks/OTIS-Excerpts.pdf), capítulo de ecuaciones funcionales (en inglés).
