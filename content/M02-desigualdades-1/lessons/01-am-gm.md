# La desigualdad de las medias (AM-GM)

Para números reales **no negativos** $a_1, \dots, a_n$,
$$\frac{a_1 + a_2 + \cdots + a_n}{n} \ge \sqrt[n]{a_1 a_2 \cdots a_n},$$
con igualdad si y solo si **todos son iguales**. Con dos números es $\frac{a+b}{2} \ge \sqrt{ab}$, que sale de $(\sqrt a - \sqrt b)^2 \ge 0$.

## Cómo pensar AM-GM

- Sirve para pasar de una **suma** a un **producto** (o al revés). Si conoces el producto, acota la suma por abajo; si conoces la suma, acota el producto por arriba.
- **Primero adivina dónde está la igualdad** (casi siempre con todas las variables iguales o en un valor "redondo"). Luego parte los términos para que en ese punto sean iguales.
- Revisa que todo sea **no negativo** antes de usarla.

## Ejemplo 1: el clásico $x + \frac1x$

**Problema.** Prueba que $x + \frac1x \ge 2$ para todo $x > 0$. ¿Cuándo hay igualdad?

**Solución.** Por AM-GM con $x$ y $\frac1x$: $\;\frac{x + 1/x}{2} \ge \sqrt{x \cdot \frac1x} = 1$. Hay igualdad cuando $x = \frac1x$, o sea $x = 1$. $\blacksquare$

> **Qué aprender:** el producto $x \cdot \frac1x = 1$ es **constante**: por eso AM-GM da una cota que no depende de $x$.

## Ejemplo 2: partir un término

**Problema.** Halla el mínimo de $2x + \dfrac{8}{x^2}$ para $x > 0$.

**Idea.** Con dos términos, el producto $2x \cdot \frac{8}{x^2} = \frac{16}{x}$ no es constante. Parte $2x = x + x$: ahora $x \cdot x \cdot \frac{8}{x^2} = 8$ sí lo es.

**Solución.** Por AM-GM con tres términos,
$$x + x + \frac{8}{x^2} \ge 3\sqrt[3]{x \cdot x \cdot \frac{8}{x^2}} = 3 \cdot 2 = 6,$$
con igualdad si $x = \frac{8}{x^2}$, o sea $x = 2$, donde vale $4 + 2 = 6$. El mínimo es $6$. $\blacksquare$

> **Qué aprender:** parte los términos para que **las variables se cancelen** en el producto. Y siempre muestra un valor que alcanza la cota: sin eso, $6$ es solo una cota, no el mínimo.

## Ejemplo 3: tres factores a la vez

**Problema.** Prueba que $(a+b)(b+c)(c+a) \ge 8abc$ para $a, b, c > 0$.

**Solución.** Por AM-GM, $a + b \ge 2\sqrt{ab}$, $b + c \ge 2\sqrt{bc}$ y $c + a \ge 2\sqrt{ca}$. Los tres lados son positivos, así que se pueden multiplicar:
$$(a+b)(b+c)(c+a) \ge 8\sqrt{ab \cdot bc \cdot ca} = 8abc. \;\blacksquare$$

> **Qué aprender:** multiplicar desigualdades está permitido **solo si todo es positivo**. La igualdad de cada factor ($a = b$, $b = c$, $c = a$) es compatible: $a = b = c$.

## Ejemplo 4: el máximo de un producto

**Problema.** Halla el máximo de $x(1-x)^2$ para $0 < x < 1$.

**Idea.** Queremos que la **suma** de los factores sea constante. $x + (1-x) + (1-x) = 2 - x$ no lo es, pero $2x + (1-x) + (1-x) = 2$ sí.

**Solución.**
$$x(1-x)^2 = \frac12 \cdot 2x \cdot (1-x)(1-x) \le \frac12 \left(\frac{2x + (1-x) + (1-x)}{3}\right)^3 = \frac12 \cdot \frac{8}{27} = \frac{4}{27},$$
con igualdad si $2x = 1 - x$, es decir $x = \frac13$. El máximo es $\frac{4}{27}$. $\blacksquare$

> **Qué aprender:** para acotar un producto por arriba, **multiplica y divide** por constantes hasta que la suma de los factores no dependa de la variable.

## Ejemplo 5: con la condición $abc = 1$

**Problema.** Sean $a, b, c > 0$ con $abc = 1$. Prueba que $(1 + a)(1 + b)(1 + c) \ge 8$.

**Solución.** $1 + a \ge 2\sqrt a$, y lo mismo con $b$ y $c$. Multiplicando, $(1+a)(1+b)(1+c) \ge 8\sqrt{abc} = 8$. Igualdad con $a = b = c = 1$. $\blacksquare$

> **Qué aprender:** la condición $abc = 1$ es una invitación a AM-GM: buscas productos que se conviertan en $abc$.

## Ejemplo 6: cuidado con la igualdad

**Problema.** Halla el mínimo de $x^2 + \dfrac1x$ para $x > 0$.

**Intento malo.** $x^2 + \frac1x \ge 2\sqrt{x}$: la cota depende de $x$, no sirve.

**Solución.** Parte $\frac1x = \frac{1}{2x} + \frac{1}{2x}$:
$$x^2 + \frac{1}{2x} + \frac{1}{2x} \ge 3\sqrt[3]{x^2 \cdot \frac{1}{4x^2}} = \frac{3}{\sqrt[3]{4}},$$
con igualdad si $x^2 = \frac{1}{2x}$, es decir $x = \frac{1}{\sqrt[3]2}$. El mínimo es $\frac{3}{\sqrt[3]4}$. $\blacksquare$

> **Qué aprender:** si la igualdad no cae en un número "bonito", resuelve primero "los términos son iguales" para saber cómo partir.

## Inténtalo tú

Sean $a, b, c > 0$. Prueba que $\dfrac{a}{b} + \dfrac{b}{c} + \dfrac{c}{a} \ge 3$ y que $\dfrac{a^2}{b} + \dfrac{b^2}{c} + \dfrac{c^2}{a} \ge a + b + c$.

<details><summary>Pista</summary>

Para la segunda, aplica AM-GM a $\frac{a^2}{b} + b \ge 2a$ y suma las tres.

</details>

## Para profundizar

- Apuntes de OMA Foros: [Desigualdad de medias](https://omaforos.com.ar/viewtopic.php?t=93) y [Demostración de AM-GM](https://omaforos.com.ar/viewtopic.php?t=933).
- Evan Chen, [A Brief Introduction to Olympiad Inequalities](https://web.evanchen.cc/handouts/Ineq/en.pdf) (en inglés).
