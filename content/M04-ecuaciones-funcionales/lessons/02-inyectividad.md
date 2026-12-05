# Inyectividad y sobreyectividad

Muchas ecuaciones no se resuelven solo con sustituciones: hace falta saber algo **estructural** de $f$.

- $f$ es **inyectiva** si $f(a) = f(b) \Rightarrow a = b$. Permite **cancelar** la $f$: de $f(\text{algo}) = f(\text{otra cosa})$ se pasa a $\text{algo} = \text{otra cosa}$.
- $f$ es **sobreyectiva** si toma todos los valores. Permite **elegir** un $a$ con $f(a) = 0$ (o con $f(a)$ igual a lo que convenga).
- $f$ es **biyectiva** si es las dos cosas.

## Cómo se prueban

- **Inyectiva:** supón $f(a) = f(b)$ y mete $a$ y $b$ en la ecuación en un lugar donde aparezca $f(\cdot)$; si el otro lado depende de $a$ "sin $f$", sale $a = b$.
- **Sobreyectiva:** busca una sustitución donde un lado sea $f(\text{algo})$ y el otro recorra todos los reales (por ejemplo $y + c$ o $2x + c$).

## Ejemplo 1: la $f$ se cancela

**Problema.** $f: \mathbb R \to \mathbb R$ cumple $f(f(x)) = 2x - 1$ para todo $x$. Prueba que $f$ es biyectiva.

**Solución.** *Inyectiva:* si $f(a) = f(b)$, aplicando $f$: $f(f(a)) = f(f(b))$, o sea $2a - 1 = 2b - 1$, y $a = b$. *Sobreyectiva:* dado $t$, toma $x = \frac{t+1}{2}$; entonces $f(f(x)) = t$, así que $t$ es un valor de $f$ (el de $f(x)$). $\blacksquare$

> **Qué aprender:** si $f \circ f$ es biyectiva, $f$ también lo es. Es lo primero que se mira cuando aparece $f(f(x))$.

## Ejemplo 2: encontrar el cero

**Problema.** Halla todas las $f: \mathbb R \to \mathbb R$ con $f(x + f(y)) = f(x) + y$ que además sean **crecientes**.

**Solución.** Con $x = 0$: $f(f(y)) = f(0) + y$. El lado derecho recorre todos los reales, así que $f$ es sobreyectiva, y por el ejemplo 1 (la misma idea) es inyectiva. Sea $a$ con $f(a) = 0$. Con $y = a$: $f(x) = f(x) + a$, así que $a = 0$ y $f(0) = 0$. Entonces $f(f(y)) = y$ y
$$f(x + y) = f(x + f(f(y))) = f(x) + f(y).$$
Una $f$ creciente con $f(x + y) = f(x) + f(y)$ es $f(x) = cx$ (lo veremos en la próxima lección), y $f(f(x)) = c^2 x = x$ con $c > 0$ da $c = 1$. Respuesta: $f(x) = x$, que cumple. $\blacksquare$

> **Qué aprender:** con sobreyectividad, **elige el $a$ con $f(a) = 0$** y sustitúyelo: suele dar $f(0)$ o una simetría.

## Ejemplo 3: sobreyectividad que sale de la nada

**Problema.** Halla todas las $f: \mathbb R \to \mathbb R$ con $f(f(x) + y) = 2x + f(f(y) - x)$ para todo $x, y$.

**Solución.** *Sobreyectiva:* con $y = -f(x)$: $f(0) = 2x + f(f(-f(x)) - x)$, o sea $f(\text{algo}) = f(0) - 2x$, que recorre todos los reales. Sea $a$ con $f(a) = 0$. Con $x = a$:
$$f(y) = 2a + f(f(y) - a).$$
Como $f(y)$ toma cualquier valor, llamando $z = f(y) - a$ (cualquier real): $z + a = 2a + f(z)$, es decir $f(z) = z - a$. Así $f(x) = x + c$.

**Verificación.** Izquierda: $x + y + 2c$. Derecha: $2x + (y + c - x) + c = x + y + 2c$. ✓ Todas las $f(x) = x + c$. $\blacksquare$

> **Qué aprender:** el truco $y = -f(x)$ deja $f(0)$ de un lado y un término **lineal en $x$** del otro: eso prueba sobreyectividad.

## Ejemplo 4: en los naturales, con cuidado

**Problema.** Halla todas las $f: \mathbb N_0 \to \mathbb N_0$ con $f(f(n)) = n + 2$ para todo $n \ge 0$.

**Solución.** Aplicando $f$: $f(n + 2) = f(f(f(n))) = f(n) + 2$. Así $f$ queda determinada por $a = f(0)$ y $b = f(1)$: $f(2m) = a + 2m$ y $f(2m+1) = b + 2m$.

- Si $a = 2k$ es par: $f(a) = a + 2k = 4k$ debe ser $f(f(0)) = 2$. Imposible.
- Si $a = 2k + 1$: $f(a) = b + 2k = 2$, así que $k = 0, b = 2$ o $k = 1, b = 0$.

Esto da $f(n) = n + 1$, y también $f(2m) = 2m + 3$, $f(2m+1) = 2m$. Las dos se verifican: en la segunda, $f(f(2m)) = f(2m+3) = 2m + 2$ y $f(f(2m+1)) = f(2m) = 2m + 3$. ✓ $\blacksquare$

> **Qué aprender:** en los enteros la respuesta puede ser **por paridad o por residuos**. No supongas que es lineal: la segunda solución es fácil de perder.

## Errores típicos

- Cancelar $f$ sin haber probado inyectividad.
- Usar "existe $a$ con $f(a) = 0$" sin haber probado sobreyectividad (o algo más débil que lo garantice).
- Probar inyectividad con un argumento circular que ya usa la respuesta.

## Inténtalo tú

$f: \mathbb R \to \mathbb R$ cumple $f(f(x)) = x + 1$ para todo $x$. Prueba que $f(x + 1) = f(x) + 1$ y calcula $f(0) + f(1)$ sabiendo que $f(0) = \frac12$.

<details><summary>Pista</summary>

Calcula $f(f(f(x)))$ de dos formas. Luego $f(1) = f(0) + 1$.

</details>

## Para profundizar

- Evan Chen, [Introduction to Functional Equations](https://web.evanchen.cc/handouts/FuncEq-Intro/FuncEq-Intro.pdf), secciones sobre inyectividad (en inglés).
- Evan Chen, [Monsters](https://web.evanchen.cc/handouts/Monsters/Monsters.pdf): qué pasa sin hipótesis de regularidad (en inglés).
