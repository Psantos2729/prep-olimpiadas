# Contradicción y contrapositiva

Hay afirmaciones que no se dejan probar "de frente": empiezas por la hipótesis y no sabes qué hacer. Esta lección enseña dos maneras de **rodearlas**. Primero, las palabras.

## Las palabras que vamos a usar

- **Implicación** "si $P$, entonces $Q$" (se escribe $P \Rightarrow Q$): cada vez que $P$ es cierta, $Q$ también. $P$ es la hipótesis, $Q$ la conclusión.
- **Negación** de una afirmación ("no $P$"): la afirmación que es cierta justo cuando $P$ es falsa. La negación de "$n$ es par" es "$n$ es impar"; la de "$x > 3$" es "$x \le 3$".
- **Negar "o" e "y":** la negación de "$A$ **o** $B$" es "no $A$ **y** no $B$"; la de "$A$ **y** $B$" es "no $A$ **o** no $B$".
- **Negar "para todo" y "existe":** "no todos cumplen" = "existe uno que no cumple", y "no existe ninguno" = "todos fallan".
- **Contrapositiva** de "si $P$, entonces $Q$": "si no $Q$, entonces no $P$". **Dicen lo mismo**: probar una es probar la otra.
- **Recíproca** de "si $P$, entonces $Q$": "si $Q$, entonces $P$". **No** dice lo mismo. "Si llueve, el suelo se moja" es cierta; "si el suelo está mojado, llovió" puede ser falsa (alguien regó).
- **Contradicción (absurdo):** llegar a algo imposible, como $1 = 0$ o "un número par es igual a uno impar".
- **Reducción al absurdo:** suponer que la conclusión es **falsa** y deducir una contradicción. Como lo que supusimos lleva a algo imposible, lo supuesto era falso, y la conclusión es verdadera.
- **$\gcd(a, b)$**: el máximo común divisor de $a$ y $b$. "$\gcd(a,b) = 1$" significa que la fracción $\frac ab$ ya está simplificada.

## Para qué sirve y cuál es el objetivo

Ambas técnicas te dan **algo con qué trabajar** cuando la hipótesis sola no alcanza.

- Con la **contrapositiva**, tu nuevo punto de partida es "no $Q$" y tu meta es "no $P$". Úsala cuando "no $Q$" sea concreto (por ejemplo, "$n$ no es primo" te da $n = ab$).
- Con el **absurdo**, tienes **las dos cosas** a la vez: la hipótesis $P$ y la suposición "no $Q$". Tu meta es **cualquier** contradicción. Úsalo cuando la conclusión diga que algo **no existe** o **no puede pasar**.

**Un ejemplo muy simple de contrapositiva.** "Si $n^2$ es par, entonces $n$ es par." De frente es incómodo (¿cómo saco $n$ de $n^2$?). La contrapositiva es "si $n$ es impar, entonces $n^2$ es impar", y esa ya la sabes: $n = 2k+1$ da $n^2 = 2(2k^2+2k)+1$. Probaste una; quedó probada la otra.

**Un ejemplo muy simple de absurdo.** "No existe un entero mayor que todos los demás." Supongamos que sí, y llamémoslo $M$. Pero $M + 1$ también es entero y es mayor que $M$. Eso contradice que $M$ era el mayor. Así que no existe.

## La receta

1. Escribe $P$ y $Q$ por separado.
2. Escribe la **negación** de $Q$ con cuidado (revisa los "o", "y", "para todo", "existe").
3. **Contrapositiva:** parte de "no $Q$" y llega a "no $P$". **Absurdo:** escribe "Supongamos, por contradicción, que no $Q$" y busca algo imposible.
4. Termina diciendo qué contradice qué, y la conclusión original.

## Cómo saber si lo hiciste bien

- ¿Negaste bien? Prueba con un caso: la afirmación y su negación nunca pueden ser ciertas a la vez.
- ¿No confundiste contrapositiva con recíproca?
- En el absurdo, ¿la contradicción final es **realmente** imposible, y señalaste contra qué choca?
- ¿Usaste la suposición en algún paso? Si no, quizá era una prueba directa.

## Ejemplo 1: negar un "o"

**Problema.** Sean $a, b$ enteros con $a + b \ge 15$. Prueba que $a \ge 8$ o $b \ge 8$.

**Paso 1, separar.** $P$: "$a + b \ge 15$". $Q$: "$a \ge 8$ o $b \ge 8$". Probar $Q$ directo es incómodo: ¿cuál de los dos?

**Paso 2, negar $Q$.** "No ($a \ge 8$ o $b \ge 8$)" = "$a < 8$ **y** $b < 8$". Como son enteros, eso es $a \le 7$ y $b \le 7$.

**Paso 3, contrapositiva.** Partimos de $a \le 7$ y $b \le 7$. Sumando: $a + b \le 14$. Eso es "no $P$" (porque $P$ decía $\ge 15$).

**Paso 4, cerrar.** Probamos "si no $Q$, entonces no $P$", que equivale a lo pedido. $\blacksquare$

> **Qué aprender:** la negación cambió un "alguno de los dos" incómodo por dos datos concretos.

## Ejemplo 2: una recíproca que sí es cierta

**Problema.** Prueba que si $2^n - 1$ es primo, entonces $n$ es primo.

**Paso 1, elegir método.** "$n$ es primo" es difícil de usar. Pero "$n$ **no** es primo" da $n = ab$ con $1 < a, b < n$: algo concreto. Usamos contrapositiva: si $n$ no es primo, entonces $2^n - 1$ no es primo.

**Paso 2, sustituir.** Con $n = ab$ y llamando $x = 2^a$: $\;2^n - 1 = 2^{ab} - 1 = (2^a)^b - 1 = x^b - 1$.

**Paso 3, factorizar.** Para cualquier $x$ y $b \ge 2$: $\;x^b - 1 = (x - 1)(x^{b-1} + x^{b-2} + \cdots + x + 1)$. (Compruébalo con $b = 2$: $x^2 - 1 = (x-1)(x+1)$.)

**Paso 4, el factor sirve.** El primer factor es $2^a - 1$. Como $a > 1$, vale al menos $3$; como $a < n$, es menor que $2^n - 1$. Así que $2^n - 1$ tiene un divisor que no es $1$ ni él mismo: no es primo. $\blacksquare$

> **Qué aprender:** en la lección 1 viste que "si $p$ es primo, $2^p - 1$ es primo" es **falsa**. Su recíproca es **cierta**. Nunca las confundas.

## Ejemplo 3: $\sqrt{2}$ es irracional

**Paso 1, qué significa.** "Irracional" = **no** se puede escribir como fracción. Es un "no existe", ideal para el absurdo.

**Paso 2, suponer lo contrario.** Supongamos que $\sqrt2 = \frac ab$ con $a, b$ enteros positivos. Toda fracción se puede simplificar, así que pedimos además $\gcd(a, b) = 1$.

**Paso 3, quitar la raíz.** Elevando al cuadrado: $2 = \frac{a^2}{b^2}$, o sea $a^2 = 2b^2$. Entonces $a^2$ es par.

**Paso 4, $a$ es par.** Si $a$ fuera impar, $a^2$ sería impar: es lo que probamos arriba en «Un ejemplo muy simple de contrapositiva» ($a = 2k+1$ da $a^2 = 2(2k^2+2k)+1$). Pero $a^2$ es par, así que $a$ es par: $a = 2c$ para algún entero $c$.

**Paso 5, $b$ es par.** Sustituyendo, $4c^2 = 2b^2$, es decir $b^2 = 2c^2$. Ahora $b^2$ es par, y repitiendo el razonamiento del paso 4 (si $b$ fuera impar, $b^2$ sería impar), $b$ es par.

**Paso 6, contradicción.** $a$ y $b$ son pares, así que $2$ divide a los dos, pero habíamos pedido $\gcd(a,b) = 1$. Imposible. Entonces $\sqrt2$ es irracional. $\blacksquare$

> **Qué aprender:** la contradicción salió de pedir la fracción **simplificada** al inicio. Elegir bien qué suponer es parte del truco.

## Ejemplo 4: hay infinitos primos (Euclides)

**Paso 1, suponer lo contrario.** Supongamos que hay **finitos** primos y que la lista completa es $p_1, p_2, \dots, p_k$.

**Paso 2, construir un número.** Sea $N = p_1 p_2 \cdots p_k + 1$ (el producto de todos, más uno).

**Paso 3, ningún $p_i$ divide a $N$.** $p_1 p_2 \cdots p_k$ es múltiplo de cada $p_i$; al sumar $1$, dividir $N$ entre $p_i$ deja residuo $1$, no $0$.

**Paso 4, contradicción.** $N > 1$, así que tiene algún factor primo. Ese primo no puede ser ningún $p_i$ (paso 3), pero la lista tenía **todos** los primos. Imposible. $\blacksquare$

> **Qué aprender:** con una lista finita puedes **construir** un número nuevo que la rompe.

## Ejemplo 5: una ecuación sin soluciones

**Problema.** Prueba que no existen enteros $a, b$ con $a^2 - 4b = 2$.

**Paso 1, suponer lo contrario.** Supongamos que sí existen enteros $a, b$ con $a^2 - 4b = 2$.

**Paso 2, paridad de $a$.** Despejando, $a^2 = 4b + 2 = 2(2b + 1)$, que es par. Igual que en el paso 4 del ejemplo 3: si $a$ fuera impar, $a^2$ sería impar; como $a^2$ es par, $a$ es par: $a = 2c$.

**Paso 3, sustituir.** $4c^2 = 4b + 2$. Dividiendo entre $2$: $2c^2 = 2b + 1$.

**Paso 4, contradicción.** El lado izquierdo es par y el derecho impar. Un número no puede ser las dos cosas. $\blacksquare$

> **Qué aprender:** para "no hay soluciones", supón una y exprímela hasta que choquen par e impar (o algo igual de imposible).

## Ejemplo 6: un logaritmo irracional

**Problema.** Prueba que $\log_2 3$ es irracional.

**Paso 1, qué es $\log_2 3$.** Es el número $y$ tal que $2^y = 3$. Como $2^1 = 2 < 3 < 4 = 2^2$, está entre $1$ y $2$; en particular es positivo.

**Paso 2, suponer lo contrario.** $\log_2 3 = \frac pq$ con $p, q$ enteros positivos. Entonces $2^{p/q} = 3$.

**Paso 3, pasar a enteros.** Elevando ambos lados a la $q$: $2^p = 3^q$.

**Paso 4, contradicción.** $2^p$ (con $p \ge 1$) es par y $3^q$ es impar. No pueden ser iguales. $\blacksquare$

> **Qué aprender:** traducir la suposición a una igualdad **entre enteros** destraba todo.

## Inténtalo tú

Prueba que no existen enteros positivos $x, y$ con $x^2 - y^2 = 2026$.

<details><summary>Pista</summary>

Factoriza $x^2 - y^2 = (x-y)(x+y)$. Los dos factores tienen la misma paridad (su diferencia es $2y$). ¿Qué residuos al dividir entre $4$ puede dejar su producto?

</details>

## Para profundizar

- Evan Chen, [Intro to Proofs for the Morbidly Curious](https://web.evanchen.cc/handouts/NaturalProof/NaturalProof.pdf).
