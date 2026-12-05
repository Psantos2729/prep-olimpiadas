# Raíces, factor y teorema del resto

Un polinomio es $P(x) = a_n x^n + \cdots + a_1 x + a_0$. Tres hechos sostienen casi todo lo demás:

1. **División:** para cualquier $D(x)$ no nulo, $P(x) = D(x)\,Q(x) + R(x)$ con $\deg R < \deg D$.
2. **Teorema del factor:** $P(r) = 0$ si y solo si $(x - r)$ divide a $P(x)$. En particular, el resto de dividir $P(x)$ entre $(x - r)$ es $P(r)$.
3. **Pocas raíces:** un polinomio no nulo de grado $n$ tiene a lo más $n$ raíces. Por eso, **si dos polinomios de grado $\le n$ coinciden en $n+1$ puntos, son iguales**.

## Ejemplo 1: el resto sin dividir

**Problema.** Halla el resto de dividir $x^{100}$ entre $x^2 - 1$.

**Solución.** El resto tiene grado menor que $2$: $x^{100} = (x^2 - 1)Q(x) + ax + b$. Evaluando en las raíces del divisor, $x = 1$ da $1 = a + b$ y $x = -1$ da $1 = -a + b$. Así $a = 0$, $b = 1$: el resto es $1$. $\blacksquare$

> **Qué aprender:** **evalúa en las raíces del divisor**: el término $D(x)Q(x)$ desaparece y solo queda el resto.

## Ejemplo 2: dos datos, dos incógnitas

**Problema.** Un polinomio deja resto $3$ al dividirlo entre $x - 1$ y resto $5$ al dividirlo entre $x - 2$. ¿Qué resto deja al dividirlo entre $(x-1)(x-2)$?

**Solución.** Por el teorema del resto, $P(1) = 3$ y $P(2) = 5$. Escribe $P(x) = (x-1)(x-2)Q(x) + ax + b$. Entonces $a + b = 3$ y $2a + b = 5$, de donde $a = 2$, $b = 1$. El resto es $2x + 1$. $\blacksquare$

> **Qué aprender:** el resto entre un producto se arma con los restos entre cada factor. Es la versión polinomial del teorema chino del resto.

## Ejemplo 3: raíces cúbicas de la unidad

**Problema.** Halla el resto de dividir $x^{2026} + x^{2} + 1$ entre $x^2 + x + 1$.

**Solución.** Las raíces de $x^2 + x + 1$ son $\omega$ y $\overline{\omega}$, con $\omega^3 = 1$ (porque $x^3 - 1 = (x-1)(x^2+x+1)$). Como $2026 = 3 \cdot 675 + 1$, $\omega^{2026} = \omega$. El resto $ax + b$ cumple $a\omega + b = \omega + \omega^2 + 1 = 0$, y lo mismo con $\overline\omega$. Un polinomio de grado $\le 1$ con dos raíces es $0$: el resto es $0$, o sea, $x^2+x+1$ **divide** a $x^{2026}+x^2+1$. $\blacksquare$

> **Qué aprender:** si el divisor tiene raíces complejas, úsalas igual. Con $x^2 + x + 1$, la clave es $\omega^3 = 1$: los exponentes se reducen módulo $3$.

## Ejemplo 4: un polinomio que casi es $\frac{x}{x+1}$

**Problema.** $P$ tiene grado $n$ y cumple $P(k) = \frac{k}{k+1}$ para $k = 0, 1, \dots, n$. Halla $P(n+1)$.

**Solución.** Sea $Q(x) = (x+1)P(x) - x$. Tiene grado $n + 1$ y se anula en $0, 1, \dots, n$, así que $Q(x) = c\,x(x-1)\cdots(x-n)$. Para hallar $c$, evalúa en $x = -1$: $Q(-1) = 1$ y también $Q(-1) = c\,(-1)(-2)\cdots(-n-1) = c\,(-1)^{n+1}(n+1)!$. Así $c = \frac{(-1)^{n+1}}{(n+1)!}$ y $Q(n+1) = c\,(n+1)! = (-1)^{n+1}$. Finalmente
$$P(n+1) = \frac{Q(n+1) + n + 1}{n + 2} = \frac{n + 1 + (-1)^{n+1}}{n+2}. \;\blacksquare$$

> **Qué aprender:** cuando $P$ "casi" es una función conocida en muchos puntos, arma un polinomio auxiliar que **se anule** en esos puntos y factorízalo.

## Ejemplo 5: raíces racionales

**Problema.** Prueba que $x^3 - 3x + 1$ no tiene raíces racionales.

**Solución.** Si $\frac pq$ (simplificada) es raíz de un polinomio con coeficientes enteros, $p$ divide al término independiente y $q$ al coeficiente principal. Aquí los únicos candidatos son $\pm 1$, y $1 - 3 + 1 = -1$, $-1 + 3 + 1 = 3$: ninguno es raíz. $\blacksquare$

> **Qué aprender:** el **teorema de la raíz racional** reduce el problema a probar pocos candidatos. Para demostrarlo: multiplica $P(p/q) = 0$ por $q^n$ y mira divisibilidades.

## Inténtalo tú

Halla el resto de dividir $x^{2026} + x + 1$ entre $x^2 + x + 1$.

<details><summary>Pista</summary>

Como en el ejemplo 3, $\omega^{2026} = \omega$. Ahora el resto $ax + b$ cumple $a\omega + b = 2\omega + 1$.

</details>

## Para profundizar

- Apuntes de OMA Foros: [Teorema del resto](https://omaforos.com.ar/viewtopic.php?t=736) y [Lema útil de polinomios](https://omaforos.com.ar/viewtopic.php?t=321).
- Yufei Zhao, [Polynomials](https://yufeizhao.com/olympiad/imo2008/zhao-polynomials.pdf) (en inglés).
