# Antes de empezar: divisores, primos y factorizar

Esta lección no tiene nada de olimpiada todavía. Junta las herramientas de aritmética y álgebra que **todas** las lecciones siguientes dan por sabidas. Si ya las dominas, léela rápido; si alguna te suena nueva, quédate aquí hasta que te salga sin pensar.

## Divisores y múltiplos

- **$a$ divide a $b$** (se escribe $a \mid b$) si $b = a \cdot k$ para algún entero $k$. Se dice también que $b$ es **múltiplo** de $a$, o que $a$ es **divisor** de $b$.
  - *Ejemplo:* $3 \mid 12$ porque $12 = 3 \cdot 4$. Pero $5 \nmid 12$ (no divide): $12 / 5 = 2{,}4$ no es entero.
- **Sumas y restas de múltiplos:** si $d \mid A$ y $d \mid B$, entonces $d \mid A + B$ y $d \mid A - B$. Razón: si $A = d\,a$ y $B = d\,b$, entonces $A \pm B = d\,(a \pm b)$. También $d \mid c \cdot A$ para cualquier entero $c$.
  - *Ejemplo:* $7 \mid 21$ y $7 \mid 35$, así que $7 \mid 35 - 21 = 14$.
- **División con resto:** al dividir $n$ entre $m$ siempre se puede escribir $n = m \cdot q + r$ con $0 \le r < m$. $q$ es el **cociente** y $r$ el **resto** (o **residuo**).
  - *Ejemplo:* $23 = 5 \cdot 4 + 3$: al dividir $23$ entre $5$ el cociente es $4$ y el resto $3$.
  - $m \mid n$ es lo mismo que "el resto es $0$".
- **Par:** múltiplo de $2$, se escribe $2k$. **Impar:** resto $1$ al dividir entre $2$, se escribe $2k + 1$.

## Primos y compuestos

- Un **primo** es un entero mayor que $1$ cuyos únicos divisores positivos son $1$ y él mismo: $2, 3, 5, 7, 11, 13, 17, 19, 23, \dots$
- Un **compuesto** es un entero mayor que $1$ que **no** es primo: se puede escribir como producto de dos números más chicos. $12 = 3 \cdot 4$.
- El $1$ no es ni primo ni compuesto.
- **Cómo saber si $n$ es primo:** prueba a dividir entre los primos $2, 3, 5, 7, \dots$ hasta llegar a $\sqrt n$. Si ninguno divide, es primo. (Si $n = a \cdot b$, uno de los dos es $\le \sqrt n$.)
  - *Ejemplo:* ¿$91$ es primo? $\sqrt{91} \approx 9{,}5$. Probamos $2$ (no), $3$ (no), $5$ (no), $7$: $91 = 7 \cdot 13$. Es compuesto.

## Factorizar en primos

**Todo entero mayor que $1$ se escribe como producto de primos, y de una sola manera** (sin contar el orden). Esa escritura se llama su **factorización en primos**.

**Cómo se hace:** divide entre el primo más chico que puedas, una y otra vez.

- $360 \div 2 = 180$, $\;180 \div 2 = 90$, $\;90 \div 2 = 45$, $\;45 \div 3 = 15$, $\;15 \div 3 = 5$, $\;5 \div 5 = 1$.
- Así $360 = 2 \cdot 2 \cdot 2 \cdot 3 \cdot 3 \cdot 5 = 2^3 \cdot 3^2 \cdot 5$.

**Para qué sirve:** con la factorización puedes ver de un vistazo los divisores. Los divisores de $360$ son los productos $2^a 3^b 5^c$ con $a \le 3$, $b \le 2$, $c \le 1$.

**Máximo común divisor** $\gcd(a, b)$: el mayor número que divide a los dos. Se toman los primos comunes con el exponente **menor**. $\gcd(360, 84)$: $84 = 2^2 \cdot 3 \cdot 7$, así que $\gcd = 2^2 \cdot 3 = 12$. Si $\gcd(a, b) = 1$, se dice que $a$ y $b$ son **primos entre sí** (o coprimos).

**Un hecho que se usa todo el tiempo:** si un primo $p$ divide a un producto $a \cdot b$, entonces $p$ divide a $a$ o divide a $b$. (Con números compuestos falla: $6 \mid 4 \cdot 9$ pero $6 \nmid 4$ y $6 \nmid 9$.)

## Potencias

- $a^n$ es $a$ multiplicado por sí mismo $n$ veces. $2^5 = 32$.
- Reglas: $a^m \cdot a^n = a^{m+n}$, $\;(a^m)^n = a^{mn}$, $\;a^0 = 1$, $\;(ab)^n = a^n b^n$.
  - *Ejemplo:* $4^3 = (2^2)^3 = 2^6 = 64$.
- **Cuadrado perfecto:** un número que es un entero al cuadrado: $0, 1, 4, 9, 16, 25, \dots$
- **Parte entera** $\lfloor x \rfloor$ ("piso de $x$"): el mayor entero que no pasa de $x$. $\lfloor 3{,}7 \rfloor = 3$, $\lfloor 5 \rfloor = 5$. Sirve para contar múltiplos: entre $1$ y $N$ hay $\lfloor N/m \rfloor$ múltiplos de $m$. Por ejemplo, entre $1$ y $20$ hay $\lfloor 20/6 \rfloor = 3$ múltiplos de $6$ ($6, 12, 18$).

## Factorizar expresiones

"Factorizar" también se usa con expresiones con letras: escribir una suma como un producto.

- **Factor común:** $6x + 9 = 3(2x + 3)$; $\;n^2 + n = n(n + 1)$.
- **Diferencia de cuadrados:** $a^2 - b^2 = (a - b)(a + b)$. Ejemplo: $x^2 - 9 = (x - 3)(x + 3)$.
- **Binomio al cuadrado:** $(a + b)^2 = a^2 + 2ab + b^2$ y $(a - b)^2 = a^2 - 2ab + b^2$.
- **Para comprobar** una factorización, multiplica y mira si vuelves al inicio.

## Ejemplo 1: factorizar y contar divisores

**Problema.** Factoriza $84$ en primos y lista todos sus divisores positivos.

**Paso 1, dividir.** $84 \div 2 = 42$, $\;42 \div 2 = 21$, $\;21 \div 3 = 7$, y $7$ es primo. Así $84 = 2^2 \cdot 3 \cdot 7$.

**Paso 2, armar divisores.** Cada divisor es $2^a \cdot 3^b \cdot 7^c$ con $a \in \{0, 1, 2\}$, $b \in \{0, 1\}$, $c \in \{0, 1\}$.

**Paso 3, contar.** $3 \cdot 2 \cdot 2 = 12$ divisores: $1, 2, 4, 3, 6, 12, 7, 14, 28, 21, 42, 84$.

> **Qué aprender:** el número de divisores sale de sumar $1$ a cada exponente y multiplicar.

## Ejemplo 2: divisibilidad con letras

**Problema.** Prueba que si $n$ es impar, entonces $n^2 - 1$ es múltiplo de $4$.

**Paso 1, traducir.** $n$ impar: $n = 2k + 1$.

**Paso 2, factorizar.** $n^2 - 1 = (n - 1)(n + 1)$ (diferencia de cuadrados) $= (2k)(2k + 2) = 2k \cdot 2(k + 1) = 4k(k + 1)$.

**Paso 3, concluir.** $4k(k + 1) = 4 \cdot (\text{entero})$: múltiplo de $4$. $\blacksquare$

> **Qué aprender:** traducir "impar" a $2k + 1$ y factorizar son los dos movimientos más comunes.

## Ejemplo 3: el máximo común divisor

**Problema.** Calcula $\gcd(120, 168)$ y di si $35$ y $48$ son primos entre sí.

**Paso 1, factorizar.** $120 = 2^3 \cdot 3 \cdot 5$ y $168 = 2^3 \cdot 3 \cdot 7$.

**Paso 2, primos comunes con el menor exponente.** $2^3$ y $3$: $\gcd = 8 \cdot 3 = 24$.

**Paso 3, el otro par.** $35 = 5 \cdot 7$ y $48 = 2^4 \cdot 3$: no comparten ningún primo, así que $\gcd(35, 48) = 1$. Son primos entre sí.

> **Qué aprender:** "primos entre sí" no significa que cada uno sea primo; significa que no comparten factores.

## Ejemplo 4: usar "un primo que divide un producto"

**Problema.** Si $7 \mid 3n$, prueba que $7 \mid n$.

**Paso 1, el hecho.** $7$ es primo y divide al producto $3 \cdot n$, así que divide a $3$ o a $n$.

**Paso 2, descartar.** $7$ no divide a $3$.

**Paso 3, concluir.** $7 \mid n$. $\blacksquare$

> **Qué aprender:** este razonamiento aparece en muchas pruebas (por ejemplo, "si $p \mid a^2$ entonces $p \mid a$", tomando $a \cdot a$).

## Ejemplo 5: comprobar una factorización

**Problema.** Comprueba que $x^3 - 1 = (x - 1)(x^2 + x + 1)$ y úsalo para factorizar $999$.

**Paso 1, multiplicar.** $(x - 1)(x^2 + x + 1) = x^3 + x^2 + x - x^2 - x - 1 = x^3 - 1$. ✓

**Paso 2, aplicar con $x = 10$.** $999 = 10^3 - 1 = 9 \cdot 111$.

**Paso 3, seguir en primos.** $9 = 3^2$ y $111 = 3 \cdot 37$, así que $999 = 3^3 \cdot 37$.

> **Qué aprender:** una identidad algebraica es una "máquina" para factorizar números grandes.

## Inténtalo tú

Factoriza $2^6 - 1 = 63$ de dos formas: dividiendo entre primos, y usando la diferencia de cuadrados $2^6 - 1 = (2^3)^2 - 1^2$.

<details><summary>Pista</summary>

$(2^3 - 1)(2^3 + 1) = 7 \cdot 9$, y $9 = 3^2$. Las dos formas dan $3^2 \cdot 7$.

</details>

## Para profundizar

- Apunte de OMA Foros: [Divisibilidad](https://omaforos.com.ar/viewtopic.php?t=811).
