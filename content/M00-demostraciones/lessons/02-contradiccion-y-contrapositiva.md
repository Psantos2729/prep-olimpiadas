# Contradicción y contrapositiva

Hay enunciados que no se dejan probar de frente. Dos herramientas los rodean.

## Contrapositiva

"Si $P$, entonces $Q$" es **equivalente** a "si no $Q$, entonces no $P$". Probar una es probar la otra.

Cuidado: "si $Q$, entonces $P$" (la **recíproca**) **no** es equivalente. "Si llueve, el suelo se moja" es cierto; "si el suelo está mojado, llovió" no tiene por qué serlo.

## Reducción al absurdo

Supones que la conclusión es **falsa** y deduces algo imposible. Entonces la conclusión era verdadera. Al redactar, dilo desde la primera línea: "Supongamos, por contradicción, que…".

## Ejemplo 1: negar un "o"

**Problema.** Sean $a, b$ enteros con $a + b \ge 15$. Prueba que $a \ge 8$ o $b \ge 8$.

**Solución (contrapositiva).** La negación de "$a \ge 8$ o $b \ge 8$" es "$a \le 7$ **y** $b \le 7$". En ese caso $a + b \le 14$, que es la negación de la hipótesis. $\blacksquare$

> **Qué aprender:** al negar, "o" se vuelve "y" (y al revés). La contrapositiva convirtió un "alguno de los dos" incómodo en dos datos concretos.

## Ejemplo 2: la recíproca del contraejemplo

**Problema.** Prueba que si $2^n - 1$ es primo, entonces $n$ es primo.

**Solución (contrapositiva).** Supón que $n$ no es primo: $n = ab$ con $1 < a, b < n$. Con $x = 2^a$,
$$2^n - 1 = x^b - 1 = (x - 1)(x^{b-1} + x^{b-2} + \cdots + x + 1).$$
El primer factor es $2^a - 1$, que cumple $1 < 2^a - 1 < 2^n - 1$. Así $2^n - 1$ tiene un divisor propio y no es primo. $\blacksquare$

> **Qué aprender:** en la lección 1 viste que "si $p$ es primo, $2^p-1$ es primo" es **falso**. Su recíproca, en cambio, es **cierta**. Nunca confundas una con otra.

## Ejemplo 3: $\sqrt{2}$ es irracional

**Solución.** Supón que no: $\sqrt{2} = \frac{a}{b}$ con $a, b$ enteros positivos y $\gcd(a,b)=1$. Entonces $a^2 = 2b^2$, así que $a^2$ es par y $a$ es par (si $a$ fuera impar, $a^2$ sería impar): $a = 2c$. Sustituyendo, $4c^2 = 2b^2$, o sea $b^2 = 2c^2$, y $b$ también es par. Pero entonces $2$ divide a $a$ y a $b$, contra $\gcd(a,b)=1$. $\blacksquare$

> **Qué aprender:** la contradicción viene de exigir la fracción **simplificada** al inicio. Elegir bien qué suponer es parte del truco.

## Ejemplo 4: hay infinitos primos (Euclides)

**Solución.** Supón que solo hay finitos: $p_1, p_2, \dots, p_k$. Sea $N = p_1 p_2 \cdots p_k + 1$. Al dividir $N$ entre cualquier $p_i$ sobra $1$, así que ningún $p_i$ divide a $N$. Pero $N > 1$ tiene algún factor primo, que no está en la lista. Contradicción. $\blacksquare$

> **Qué aprender:** el absurdo sirve para "hay infinitos" o "no existe". La lista finita te deja **construir** un número nuevo que la rompe. Esta idea, con otro $N$, resuelve uno de los retos del módulo.

## Ejemplo 5: una ecuación sin soluciones

**Problema.** Prueba que no existen enteros $a, b$ con $a^2 - 4b = 2$.

**Solución.** Supón que sí. Entonces $a^2 = 4b + 2$ es par, luego $a$ es par: $a = 2c$. Sustituyendo, $4c^2 = 4b + 2$, es decir $2c^2 - 2b = 1$: un número par igual a $1$. Absurdo. $\blacksquare$

> **Qué aprender:** para "no hay soluciones", supón una y exprímela hasta que un lado sea par y el otro impar (o algo así de imposible).

## Ejemplo 6: un logaritmo irracional

**Problema.** Prueba que $\log_2 3$ es irracional.

**Solución.** Como $2 < 3 < 4$, $\log_2 3$ está entre $1$ y $2$, así que es positivo. Supón que $\log_2 3 = \frac{p}{q}$ con $p, q$ enteros positivos. Entonces $2^{p/q} = 3$ y elevando a la $q$, $2^p = 3^q$. El lado izquierdo es par y el derecho impar. Absurdo. $\blacksquare$

> **Qué aprender:** traducir la suposición a una igualdad **entre enteros** suele destrabar todo. Aquí bastó la paridad.

## Cuándo usar cada una

- La **contrapositiva** sirve cuando "no $Q$" te da algo concreto con qué trabajar (como $n = ab$ o $a \le 7$).
- El **absurdo** sirve cuando la conclusión dice que algo **no existe** o **no pasa** ("es irracional", "no hay solución", "no se puede").

## Inténtalo tú

Prueba que no existen enteros positivos $x, y$ con $x^2 - y^2 = 2026$.

<details><summary>Pista</summary>

Factoriza $x^2 - y^2 = (x-y)(x+y)$. Los dos factores tienen la misma paridad (su diferencia es $2y$). ¿Qué residuos al dividir entre $4$ puede dejar su producto?

</details>

## Para profundizar

- Evan Chen, [Intro to Proofs for the Morbidly Curious](https://web.evanchen.cc/handouts/NaturalProof/NaturalProof.pdf).
