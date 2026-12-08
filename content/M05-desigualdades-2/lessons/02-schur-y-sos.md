# Schur y sumas de cuadrados (SOS)

AM-GM, Cauchy y Jensen tienen la igualdad cuando **todas** las variables son iguales. Hay desigualdades que **también** tienen igualdad en otro punto, como $a = b$, $c = 0$. Para esas hacen falta otras herramientas.

## Las palabras que vamos a usar

- **Simétrica:** no cambia si intercambias **cualquier** par de variables. $a + b + c$, $abc$.
- **Cíclica:** no cambia si rotas $a \to b \to c \to a$, aunque quizá sí al intercambiar solo dos. $a^2 b + b^2 c + c^2 a$.
- **$\sum$** en tres variables: sumar el término y sus dos rotaciones. $\sum ab(a + b) = ab(a + b) + bc(b + c) + ca(c + a)$.
- **$p, q, r$:** $p = a + b + c$, $q = ab + bc + ca$, $r = abc$ (son los $e_1, e_2, e_3$ de Vieta).
- **SOS** (*sum of squares*): escribir "izquierda $-$ derecha" como $S_a (b - c)^2 + S_b (c - a)^2 + S_c (a - b)^2$. Si los coeficientes $S$ son $\ge 0$, la diferencia es $\ge 0$.
- **Igualdad en $(t, t, 0)$:** la desigualdad se vuelve igualdad con dos variables iguales y la tercera en cero.

## La desigualdad de Schur

Para $a, b, c \ge 0$:
$$a(a - b)(a - c) + b(b - a)(b - c) + c(c - a)(c - b) \ge 0.$$
Desarrollada: $\;a^3 + b^3 + c^3 + 3abc \ge ab(a + b) + bc(b + c) + ca(c + a)$. En la forma $p, q, r$: $\;p^3 - 4pq + 9r \ge 0$.

**Un ejemplo muy simple.** Con $a = 2$, $b = 1$, $c = 0$: $\;2 \cdot 1 \cdot 2 + 1 \cdot (-1) \cdot 1 + 0 = 4 - 1 = 3 \ge 0$. ✓ Con $a = b = 1$, $c = 0$: $\;0 + 0 + 0 = 0$, igualdad (es un punto $(t, t, 0)$).

## Para qué sirve y cuál es el objetivo

- **Schur** cierra desigualdades de grado $3$ cuya igualdad está en $a = b = c$ **y** en $(t, t, 0)$.
- **SOS** es un método general: si logras escribir la diferencia como suma de cuadrados con coeficientes $\ge 0$, terminaste.

El objetivo es reconocer cuál aplica y llevar la expresión a esa forma.

## La receta

1. Prueba valores: ¿hay igualdad en $(1, 1, 1)$? ¿Y en $(1, 1, 0)$? Si sí, piensa en Schur.
2. Pasa a $p, q, r$ o desarrolla y compara con la forma de Schur.
3. Si no es Schur, intenta escribir la diferencia como suma de cuadrados, por parejas si se puede.
4. Para probar algo cíclico, **ordena** las variables (sin pérdida de generalidad, $a \ge b \ge c$) y agrupa.

## Cómo saber si lo hiciste bien

- ¿Las variables son **no negativas**? Schur lo necesita.
- ¿Desarrollaste ambos lados para comprobar la identidad?
- ¿Al ordenar, el problema era simétrico (o justificaste el orden)?

## Ejemplo 1: la prueba de Schur

**Problema.** Prueba la desigualdad de Schur.

**Paso 1, ordenar.** La expresión no cambia si intercambias $a$, $b$, $c$, así que podemos suponer, sin pérdida de generalidad (M00, «Casos y paridad»), que $a \ge b \ge c \ge 0$.

**Paso 2, el tercer término.** $c(c - a)(c - b)$: $c \ge 0$, $c - a \le 0$, $c - b \le 0$. Dos negativos multiplicados dan positivo: el término es $\ge 0$.

**Paso 3, juntar los dos primeros.** $a(a - b)(a - c) + b(b - a)(b - c)$. Como $b - a = -(a - b)$, sacamos $(a - b)$ de factor común:
$$(a - b)\big[a(a - c) - b(b - c)\big].$$

**Paso 4, el corchete.** $a \ge b \ge 0$ y $a - c \ge b - c \ge 0$. Multiplicando (todo no negativo): $a(a - c) \ge b(b - c)$. El corchete es $\ge 0$, y $a - b \ge 0$.

**Paso 5, sumar.** Todo es $\ge 0$. $\blacksquare$

> **Qué aprender:** **ordenar** y agrupar los términos que comparten factor es la forma estándar para expresiones cíclicas.

## Ejemplo 2: Schur con la suma fija

**Problema.** Sean $a, b, c \ge 0$ con $a + b + c = 3$. Prueba que $4(ab + bc + ca) \le 9 + 3abc$.

**Paso 1, en $p, q, r$.** La desigualdad es $4q \le 9 + 3r$, con $p = 3$.

**Paso 2, Schur en $p, q, r$.** $p^3 - 4pq + 9r \ge 0$. Con $p = 3$: $27 - 12q + 9r \ge 0$.

**Paso 3, dividir entre $3$.** $9 - 4q + 3r \ge 0$, es decir $4q \le 9 + 3r$. $\blacksquare$

**Paso 4, igualdades.** $(1, 1, 1)$: $12 = 12$ ✓. $\left(\frac32, \frac32, 0\right)$: $4 \cdot \frac94 = 9$ ✓.

> **Qué aprender:** escribe todo en $p, q, r$.

## Ejemplo 3: la identidad de las tres potencias

**Problema.** Prueba que $a^3 + b^3 + c^3 - 3abc = \dfrac{a + b + c}{2}\left[(a - b)^2 + (b - c)^2 + (c - a)^2\right]$ y deduce que es $\ge 0$ si $a + b + c \ge 0$.

**Paso 1, factorizar.** Multiplicando se comprueba $(a + b + c)(a^2 + b^2 + c^2 - ab - bc - ca) = a^3 + b^3 + c^3 - 3abc$ (los términos como $a^2 b$ se cancelan de a dos).

**Paso 2, el segundo factor.** Es la identidad del ejemplo 1 de M02, lección «Reordenamiento y tácticas»: $a^2 + b^2 + c^2 - ab - bc - ca = \frac12\left[(a-b)^2 + (b-c)^2 + (c-a)^2\right]$ (desarrolla los tres cuadrados y divide entre $2$).

**Paso 3, signo.** Si $a + b + c \ge 0$, es un no negativo por una suma de cuadrados: $\ge 0$. $\blacksquare$

> **Qué aprender:** es el método SOS en su forma más pura.

## Ejemplo 4: el triángulo de Schur

**Problema.** Sean $a, b, c \ge 0$. Prueba que $(a + b - c)(b + c - a)(c + a - b) \le abc$.

**Paso 1, idea.** Igualdad en $(1, 1, 1)$: $1 = 1$. Y en $(1, 1, 0)$: $2 \cdot 0 \cdot 0 = 0$. ¡Igualdad en $(t, t, 0)$! Huele a Schur.

**Paso 2, desarrollar.** Desarrollando con paciencia: $(a + b - c)(b + c - a)(c + a - b) = \sum ab(a + b) - (a^3 + b^3 + c^3) - 2abc$.

**Paso 3, restar.** $abc - (\dots) = a^3 + b^3 + c^3 + 3abc - \sum ab(a + b)$. La forma desarrollada de Schur (arriba, en «La desigualdad») dice justo que $a^3 + b^3 + c^3 + 3abc \ge \sum ab(a + b)$, así que esto es $\ge 0$. $\blacksquare$

> **Qué aprender:** muchas desigualdades de grado $3$ son **Schur disfrazada**.

## Ejemplo 5: SOS por parejas

**Problema.** Sean $a, b, c \ge 0$. Prueba que $2(a^3 + b^3 + c^3) \ge ab(a + b) + bc(b + c) + ca(c + a)$.

**Paso 1, partir en parejas.** El lado izquierdo es $(a^3 + b^3) + (b^3 + c^3) + (c^3 + a^3)$. Basta probar $a^3 + b^3 \ge ab(a + b)$ para cada pareja.

**Paso 2, una pareja.** $a^3 + b^3 - a^2 b - ab^2 = a^2(a - b) - b^2(a - b) = (a - b)(a^2 - b^2) = (a - b)^2(a + b)$.

**Paso 3, signo.** $(a - b)^2 \ge 0$ y $a + b \ge 0$: el producto es $\ge 0$.

**Paso 4, sumar las tres parejas.** Sale lo pedido. $\blacksquare$

> **Qué aprender:** si la desigualdad es suma de desigualdades de **dos variables**, pruébalas por separado.

## Inténtalo tú

Prueba Schur con $t = 2$: para $a, b, c \ge 0$, $\;a^2(a - b)(a - c) + b^2(b - a)(b - c) + c^2(c - a)(c - b) \ge 0$.

<details><summary>Pista</summary>

La misma prueba del ejemplo 1: ordena $a \ge b \ge c$ y usa que $a^2(a - c) \ge b^2(b - c)$.

</details>

## Para profundizar

- Evan Chen, [SOS (Sum of Squares)](https://web.evanchen.cc/handouts/SOS-Dumbass/SOS-Dumbass.pdf) (en inglés).
- Apunte de OMA Foros: [Desigualdad de Schur](https://omaforos.com.ar/viewtopic.php?t=1012).
