# La desigualdad de las medias (AM-GM)

Esta es la desigualdad más usada en olimpiada. Antes de enunciarla, aclaremos qué significa cada símbolo y para qué la vamos a usar.

## Las palabras que vamos a usar

- **Real no negativo:** un número real $\ge 0$ (puede tener decimales, puede ser $0$, no puede ser negativo).
- **Media aritmética (AM):** el promedio de siempre: $\frac{a_1 + a_2 + \cdots + a_n}{n}$. Para $4$ y $9$: $\frac{4 + 9}{2} = 6{,}5$.
- **Media geométrica (GM):** $\sqrt[n]{a_1 a_2 \cdots a_n}$, la raíz $n$-ésima del producto. Para $4$ y $9$: $\sqrt{36} = 6$.
- **$\sqrt[n]{x}$** es el número que elevado a la $n$ da $x$: $\sqrt[3]{8} = 2$.
- **Cota:** un número que la expresión nunca cruza. "$E \ge 6$" dice que $6$ es una **cota inferior** de $E$.
- **Mínimo:** una cota inferior que **sí se alcanza** para algún valor. Para decir "el mínimo es $6$" debes probar **dos** cosas: $E \ge 6$ siempre, y $E = 6$ en algún caso.
- **Caso de igualdad:** los valores para los que la desigualdad se vuelve igualdad ($\ge$ se convierte en $=$).

## El enunciado

Para reales no negativos $a_1, \dots, a_n$:
$$\frac{a_1 + a_2 + \cdots + a_n}{n} \ge \sqrt[n]{a_1 a_2 \cdots a_n},$$
con igualdad **si y solo si todos son iguales**. En palabras: el promedio siempre es al menos la media geométrica.

**Por qué es cierta con dos números.** $(\sqrt a - \sqrt b)^2 \ge 0$ porque un cuadrado nunca es negativo. Desarrollando: $a - 2\sqrt{ab} + b \ge 0$, o sea $\frac{a + b}{2} \ge \sqrt{ab}$. Hay igualdad cuando $\sqrt a - \sqrt b = 0$, es decir $a = b$.

[[M02-am-gm]]

## Para qué sirve y cuál es el objetivo

AM-GM convierte una **suma** en un **producto** (o al revés):

- Si el **producto** de los términos es constante, AM-GM da una cota **inferior** para la **suma**.
- Si la **suma** es constante, AM-GM da una cota **superior** para el **producto**.

El objetivo es **acomodar** los términos para que el producto (o la suma) **no dependa de la variable**.

## La receta

1. Verifica que todos los términos sean $\ge 0$.
2. **Adivina dónde está la igualdad** (prueba valores; casi siempre todas las variables iguales o un número "redondo").
3. Parte o multiplica los términos para que, en ese punto, **todos sean iguales** y el producto (o la suma) sea constante.
4. Aplica AM-GM y simplifica.
5. Si te piden un mínimo o máximo, **muestra un valor** donde se alcanza.

## Cómo saber si lo hiciste bien

- ¿La cota final es un número fijo, sin variables?
- ¿Los términos que usaste pueden ser **iguales a la vez**? Si no, la cota no se alcanza y no es el mínimo.
- ¿Comprobaste el valor de igualdad sustituyéndolo en la expresión original?

## Ejemplo 1: el clásico $x + \frac1x$

**Problema.** Prueba que $x + \frac1x \ge 2$ para todo $x > 0$. ¿Cuándo hay igualdad?

[[M02-ej-suma-inverso]]

**Paso 1, no negativos.** $x > 0$, así que $x$ y $\frac1x$ son positivos. ✓

**Paso 2, el producto.** $x \cdot \frac1x = 1$: **constante**. Es la señal de que AM-GM funciona directo.

**Paso 3, aplicar.** $\frac{x + \frac1x}{2} \ge \sqrt{x \cdot \frac1x} = \sqrt1 = 1$. Multiplicando por $2$: $x + \frac1x \ge 2$.

**Paso 4, igualdad.** Cuando los dos términos son iguales: $x = \frac1x$, o sea $x^2 = 1$, $x = 1$ (es positivo). Comprobación: $1 + 1 = 2$. ✓ $\blacksquare$

> **Qué aprender:** que el producto sea constante es lo que hace que la cota no dependa de $x$.

## Ejemplo 2: partir un término

**Problema.** Halla el mínimo de $2x + \dfrac{8}{x^2}$ para $x > 0$.

**Paso 1, intento directo.** Con los dos términos, el producto es $2x \cdot \frac{8}{x^2} = \frac{16}{x}$: depende de $x$. No sirve.

**Paso 2, partir.** Escribe $2x = x + x$. Ahora son tres términos: $x$, $x$, $\frac{8}{x^2}$, y su producto es $x \cdot x \cdot \frac{8}{x^2} = 8$, constante. ✓

**Paso 3, aplicar con tres.** $\frac{x + x + \frac{8}{x^2}}{3} \ge \sqrt[3]{8} = 2$. Multiplicando por $3$: $2x + \frac{8}{x^2} \ge 6$.

**Paso 4, igualdad.** Los tres términos iguales: $x = \frac{8}{x^2}$, o sea $x^3 = 8$, $x = 2$. Comprobación: $2 \cdot 2 + \frac84 = 4 + 2 = 6$. ✓

**Paso 5, conclusión.** Como $6$ es cota y se alcanza en $x = 2$, el mínimo es $6$. $\blacksquare$

> **Qué aprender:** parte los términos para que **las variables se cancelen** en el producto.

## Ejemplo 3: tres factores a la vez

**Problema.** Prueba que $(a+b)(b+c)(c+a) \ge 8abc$ para $a, b, c > 0$.

**Paso 1, una por una.** AM-GM con dos números en cada paréntesis: $a + b \ge 2\sqrt{ab}$, $\;b + c \ge 2\sqrt{bc}$, $\;c + a \ge 2\sqrt{ca}$.

**Paso 2, ¿se pueden multiplicar?** Multiplicar desigualdades lado a lado está permitido **si todos los lados son positivos** (si alguno fuera negativo, el sentido podría voltearse). Aquí todo es positivo. ✓

**Paso 3, multiplicar.** $(a+b)(b+c)(c+a) \ge 8\sqrt{ab}\sqrt{bc}\sqrt{ca} = 8\sqrt{a^2b^2c^2} = 8abc$. $\blacksquare$

**Paso 4, igualdad.** Cada desigualdad es igualdad si $a = b$, $b = c$, $c = a$: las tres se cumplen a la vez con $a = b = c$. ✓

> **Qué aprender:** multiplica desigualdades **solo si todo es positivo**, y revisa que los casos de igualdad sean compatibles.

## Ejemplo 4: el máximo de un producto

**Problema.** Halla el máximo de $x(1-x)^2$ para $0 < x < 1$.

**Paso 1, qué buscamos.** Una cota **superior** de un producto: necesitamos que la **suma** de los factores sea constante.

**Paso 2, intento directo.** Factores $x$, $1-x$, $1-x$. Suma: $2 - x$, depende de $x$. No sirve.

**Paso 3, ajustar.** Si usamos $2x$ en lugar de $x$: $2x + (1-x) + (1-x) = 2$. ¡Constante! Como $x(1-x)^2 = \frac12 \cdot 2x(1-x)(1-x)$, no cambiamos el valor.

**Paso 4, aplicar.** Por AM-GM, $\sqrt[3]{2x(1-x)(1-x)} \le \frac{2x + (1-x) + (1-x)}{3} = \frac23$. Elevando al cubo: $2x(1-x)^2 \le \frac{8}{27}$, así que $x(1-x)^2 \le \frac{4}{27}$.

**Paso 5, igualdad.** $2x = 1 - x$ da $x = \frac13$. Comprobación: $\frac13 \cdot \left(\frac23\right)^2 = \frac{4}{27}$. ✓ El máximo es $\frac{4}{27}$. $\blacksquare$

> **Qué aprender:** multiplica y divide por constantes hasta que la suma de los factores no dependa de la variable.

## Ejemplo 5: con la condición $abc = 1$

**Problema.** Sean $a, b, c > 0$ con $abc = 1$. Prueba que $(1 + a)(1 + b)(1 + c) \ge 8$.

**Paso 1, igualdad probable.** Con $a = b = c = 1$ (cumple $abc = 1$): $2 \cdot 2 \cdot 2 = 8$. La desigualdad es justa ahí.

**Paso 2, cada factor.** AM-GM con $1$ y $a$: $1 + a \ge 2\sqrt{a}$. Igual para $b$ y $c$.

**Paso 3, multiplicar** (todo positivo): $(1+a)(1+b)(1+c) \ge 8\sqrt{abc} = 8\sqrt1 = 8$. $\blacksquare$

> **Qué aprender:** la condición $abc = 1$ invita a AM-GM: buscas productos que se conviertan en $abc$.

## Ejemplo 6: cuando la igualdad no es "bonita"

**Problema.** Halla el mínimo de $x^2 + \dfrac1x$ para $x > 0$.

**Paso 1, intento malo.** $x^2 + \frac1x \ge 2\sqrt{x^2 \cdot \frac1x} = 2\sqrt x$: la cota depende de $x$. No sirve.

**Paso 2, partir.** Para cancelar $x^2$ necesitamos dos factores $\frac1x$ abajo: $\frac1x = \frac{1}{2x} + \frac{1}{2x}$. Producto: $x^2 \cdot \frac{1}{2x} \cdot \frac{1}{2x} = \frac14$, constante. ✓

**Paso 3, aplicar.** $x^2 + \frac{1}{2x} + \frac{1}{2x} \ge 3\sqrt[3]{\frac14} = \frac{3}{\sqrt[3]4}$.

**Paso 4, igualdad.** $x^2 = \frac{1}{2x}$ da $x^3 = \frac12$, $x = \frac{1}{\sqrt[3]2}$. Es un valor válido ($x > 0$), así que el mínimo es $\frac{3}{\sqrt[3]4} \approx 1{,}89$. $\blacksquare$

> **Qué aprender:** si la igualdad no cae en un número bonito, escribe "los términos son iguales" y resuélvelo para saber cómo partir.

## Inténtalo tú

Sean $a, b, c > 0$. Prueba que $\dfrac{a}{b} + \dfrac{b}{c} + \dfrac{c}{a} \ge 3$ y que $\dfrac{a^2}{b} + \dfrac{b^2}{c} + \dfrac{c^2}{a} \ge a + b + c$.

<details><summary>Pista</summary>

Para la segunda, aplica AM-GM a $\frac{a^2}{b} + b \ge 2a$ y suma las tres.

</details>

## Para profundizar

- Apuntes de OMA Foros: [Desigualdad de medias](https://omaforos.com.ar/viewtopic.php?t=93) y [Demostración de AM-GM](https://omaforos.com.ar/viewtopic.php?t=933).
- Evan Chen, [A Brief Introduction to Olympiad Inequalities](https://web.evanchen.cc/handouts/Ineq/en.pdf) (en inglés).
