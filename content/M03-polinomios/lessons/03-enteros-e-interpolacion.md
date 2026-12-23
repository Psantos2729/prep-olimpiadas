# Polinomios con coeficientes enteros e interpolación

Cuando los coeficientes de un polinomio son enteros, sus valores en enteros guardan relaciones de divisibilidad muy fuertes. Y unos pocos valores bastan para conocer el polinomio entero. Esta lección explica las dos ideas.

## Las palabras que vamos a usar

- **Coeficientes enteros:** todos los $a_i$ de $P(x) = a_n x^n + \cdots + a_0$ son enteros. $2x^2 - 3x + 7$ los tiene; $\frac12 x^2$ no.
- **$a \mid b$:** $a$ divide a $b$.
- **Abscisa:** el valor de $x$ de un punto $(x, y)$. "Abscisas distintas" = los $x$ son todos diferentes.
- **Interpolar:** encontrar un polinomio que pase por puntos dados, es decir, con $P(x_i) = y_i$.
- **Diferencias finitas:** restar valores consecutivos $P(1), P(2), P(3), \dots$; luego restar esas restas, y así.

## El lema clave

Si $P$ tiene **coeficientes enteros** y $a, b$ son enteros, entonces
$$a - b \;\mid\; P(a) - P(b).$$
**Por qué.** $P(a) - P(b) = \sum a_k (a^k - b^k)$, y cada $a^k - b^k = (a - b)(a^{k-1} + a^{k-2}b + \cdots + b^{k-1})$ es múltiplo de $a - b$.

**Un ejemplo muy simple.** $P(x) = x^2 + 1$. $P(5) - P(2) = 26 - 5 = 21$, y $5 - 2 = 3$ divide a $21$. ✓

## Interpolación

Por $n + 1$ puntos con abscisas distintas pasa **exactamente un** polinomio de grado $\le n$. Existe (se puede construir, por ejemplo resolviendo un sistema) y es único (si hubiera dos, su resta tendría grado $\le n$ y $n + 1$ raíces, así que sería $0$).

**Un ejemplo muy simple.** Por $2$ puntos pasa una sola recta (grado $1$). Por $(0, 1)$ y $(1, 3)$: $P(x) = 2x + 1$, y no hay otra.

[[M03-interpolar]]

## Para qué sirve y cuál es el objetivo

- El **lema** sirve para descartar polinomios imposibles y para encontrar enteros desconocidos: convierte datos en divisibilidades.
- La **interpolación** dice que unos cuantos valores determinan todo el polinomio. El objetivo típico es armar un polinomio auxiliar que se anule en los puntos dados y factorizarlo.

## La receta

1. Con coeficientes enteros, escribe todas las divisibilidades $a - b \mid P(a) - P(b)$ que den los datos.
2. Resta múltiplos para que el lado derecho quede como un **número fijo**.
3. Lista los divisores de ese número y prueba candidatos.
4. Para interpolar: resta a $P$ lo que "parece ser", factoriza lo que queda usando sus raíces y halla la constante con un dato más.

## Cómo saber si lo hiciste bien

- ¿El problema dice "coeficientes enteros"? Sin eso, el lema no vale.
- ¿Revisaste divisores **negativos** también?
- ¿Comprobaste cada candidato con **todos** los datos?

## Ejemplo 1: un polinomio imposible

**Problema.** ¿Existe un polinomio con coeficientes enteros tal que $P(1) = 2$ y $P(3) = 5$?

**Paso 1, el lema.** Con $a = 3$, $b = 1$: $3 - 1 \mid P(3) - P(1)$, es decir $2 \mid 5 - 2 = 3$.

**Paso 2, revisar.** $2$ no divide a $3$. Contradicción.

**Paso 3, conclusión.** No existe. $\blacksquare$

> **Qué aprender:** antes de buscar el polinomio, revisa las divisibilidades.

## Ejemplo 2: interpolar a mano

**Problema.** Halla el polinomio de grado $\le 2$ con $P(0) = 1$, $P(1) = 3$ y $P(2) = 7$.

[[M03-ej-tres-puntos]]

**Paso 1, forma.** $P(x) = ax^2 + bx + c$: tres incógnitas, tres datos.

**Paso 2, $x = 0$.** $P(0) = c = 1$.

**Paso 3, $x = 1$ y $x = 2$.** $a + b + 1 = 3$ y $4a + 2b + 1 = 7$, o sea $a + b = 2$ y $2a + b = 3$.

**Paso 4, resolver.** Restando: $a = 1$, luego $b = 1$. $P(x) = x^2 + x + 1$. Comprueba: $P(2) = 4 + 2 + 1 = 7$. ✓ Por unicidad, es el único. $\blacksquare$

> **Qué aprender:** con pocos puntos basta un sistema.

## Ejemplo 3: restar lo que parece

**Problema.** $P$ tiene grado $3$ y $P(1) = 1$, $P(2) = 8$, $P(3) = 27$, $P(4) = 65$. Halla $P(5)$.

**Paso 1, qué parece.** $1, 8, 27$ son $1^3, 2^3, 3^3$. Pero $4^3 = 64 \ne 65$: casi.

**Paso 2, restar.** Sea $R(x) = P(x) - x^3$. Tiene grado $\le 3$ y $R(1) = R(2) = R(3) = 0$.

**Paso 3, factorizar.** Tres raíces y grado $\le 3$: $R(x) = c(x-1)(x-2)(x-3)$.

**Paso 4, hallar $c$.** $R(4) = 65 - 64 = 1$ y $R(4) = c \cdot 3 \cdot 2 \cdot 1 = 6c$, así que $c = \frac16$.

**Paso 5, evaluar.** $R(5) = \frac16 \cdot 4 \cdot 3 \cdot 2 = 4$, así que $P(5) = 125 + 4 = 129$. $\blacksquare$

> **Qué aprender:** resta lo que $P$ "parece ser" y factoriza lo que queda.

## Ejemplo 4: encontrar $N$ con divisibilidades

**Problema.** $P$ tiene coeficientes enteros, $P(21) = 17$, $P(32) = -247$ y $P(37) = 33$. Si $P(N) = N + 51$ para algún entero $N$, halla $N$.

**Paso 1, lema con $21$.** $N - 21 \mid P(N) - P(21) = (N + 51) - 17 = N + 34$.

**Paso 2, dejar un número fijo.** $N - 21$ también divide a sí mismo, así que divide a la resta: $(N + 34) - (N - 21) = 55$. Entonces $N - 21 \mid 55$.

**Paso 3, lema con $37$.** $N - 37 \mid (N + 51) - 33 = N + 18$, y restando $N - 37$: $N - 37 \mid 55$.

**Paso 4, candidatos.** Divisores de $55$: $\pm 1, \pm 5, \pm 11, \pm 55$. Necesitamos dos de ellos ($N - 21$ y $N - 37$) que se diferencien en $16$. Revisando: $5 - (-11) = 16$ da $N = 26$; $11 - (-5) = 16$ da $N = 32$. No hay más.

**Paso 5, descartar.** $N = 32$: $P(32)$ debería ser $83$, pero es $-247$. ✗.

**Paso 6, comprobar.** $N = 26$ con el dato de $32$: $26 - 32 = -6$ debe dividir a $77 - (-247) = 324 = 6 \cdot 54$. ✓ Respuesta: $N = 26$. $\blacksquare$

> **Qué aprender:** de "$a - b \mid P(a) - P(b)$" se pasa a "$a - b \mid$ un número fijo" restando un múltiplo de $a - b$.

## Ejemplo 5: el valor $2$ en cuatro puntos

**Problema.** $P$ tiene coeficientes enteros y $P(a) = P(b) = P(c) = P(d) = 2$ para cuatro enteros distintos. Prueba que $P(n) \ne 5$ para todo entero $n$.

**Paso 1, polinomio auxiliar.** $P(x) - 2$ tiene raíces $a, b, c, d$. Por el teorema del factor, $P(x) - 2 = (x-a)(x-b)(x-c)(x-d)\,Q(x)$, y $Q$ tiene coeficientes enteros (dividir entre $x - a$ con $a$ entero no crea fracciones).

**Paso 2, suponer lo contrario.** Si $P(n) = 5$ para un entero $n$: $(n-a)(n-b)(n-c)(n-d)\,Q(n) = 3$.

**Paso 3, divisores de $3$.** Los cuatro factores $n - a, \dots, n - d$ son enteros **distintos** (porque $a, b, c, d$ lo son) que dividen a $3$. Los divisores de $3$ son solo $1, -1, 3, -3$: tienen que ser exactamente esos cuatro.

**Paso 4, contradicción.** Su producto es $1 \cdot (-1) \cdot 3 \cdot (-3) = 9$, y $9$ no divide a $3$. Imposible. $\blacksquare$

> **Qué aprender:** $3$ tiene solo cuatro divisores; cuatro factores distintos los agotan.

## Inténtalo tú

$P$ tiene coeficientes enteros y $P(0)$ y $P(1)$ son impares. Prueba que $P$ no tiene raíces enteras.

<details><summary>Pista</summary>

Todo entero $n$ es par o impar. Usa el lema con $b = 0$ o $b = 1$ para ver la paridad de $P(n)$.

</details>

## Para profundizar

- Yufei Zhao, [Integer Polynomials](https://yufeizhao.com/olympiad/intpoly.pdf) (en inglés).
- Apunte de OMA Foros: [Lema útil de polinomios](https://omaforos.com.ar/viewtopic.php?t=321).
