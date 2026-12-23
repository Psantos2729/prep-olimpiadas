# Inducción

Muchos problemas dicen "prueba que esto se cumple **para todo** $n$". Eso son infinitos casos: no podemos revisarlos uno por uno. La **inducción** es una forma de probar infinitos casos con solo **dos** comprobaciones. Antes de ver cómo, aclaremos cada palabra que vas a leer.

## Las palabras que vamos a usar

- **$n$** es un número entero (sin decimales) que puede tomar muchos valores: $1, 2, 3, \dots$ Es la "variable" del problema. Cuando el problema dice "para todo $n$", te reta a que la afirmación funcione **sea cual sea** el valor que alguien elija.
- **$P(n)$** es una forma corta de nombrar la afirmación que queremos probar, escrita para un $n$ concreto. Por ejemplo, si queremos probar "$1 + 3 + \cdots + (2n-1) = n^2$", entonces $P(3)$ es "$1 + 3 + 5 = 3^2$" y $P(10)$ es la misma igualdad con $10$ en lugar de $n$. $P(n)$ puede ser verdadera o falsa; nuestro trabajo es mostrar que es verdadera.
- **$n_0$** (se lee "ene cero") es el **primer valor** desde el que nos importa la afirmación. Casi siempre es $1$, pero a veces es $0$, $2$ o $12$: lo dice el enunciado. "Para todo $n \ge n_0$" significa "para $n_0$, $n_0 + 1$, $n_0 + 2$, y así sin fin".
- **Caso base:** comprobar a mano que $P(n_0)$ es verdadera. Es solo una cuenta.
- **Hipótesis de inducción:** en el paso siguiente **suponemos** que $P(n)$ es verdadera para un $n$ cualquiera (sin decir cuál). No estamos diciendo que ya lo sabemos para todos: es un "supongamos que sí, ¿qué pasa después?".
- **Paso inductivo:** usando esa suposición, demostrar que $P(n+1)$ también es verdadera. Es decir: "si vale para un número, vale para el que sigue".
- **$\blacksquare$** es el símbolo que se pone al terminar una demostración. Significa "listo, queda probado".

## Para qué sirve y por qué funciona

Imagina una fila infinita de fichas de dominó, una por cada $n$. Queremos que **todas** caigan.

1. El **caso base** empuja la primera ficha ($n_0$).
2. El **paso inductivo** asegura que **cada** ficha, al caer, tumba a la siguiente.

Con esas dos cosas, cae la ficha $n_0$, que tumba a la $n_0 + 1$, que tumba a la $n_0 + 2$… y ninguna queda en pie. Si falta cualquiera de las dos partes, la conclusión no vale: sin base nada empieza a caer; sin paso, la caída se detiene.

**El objetivo**, entonces, nunca es "probar $P(n+1)$ desde cero". Es **construir un puente** entre $P(n)$ (que suponemos) y $P(n+1)$ (que queremos). Casi todo el trabajo está en encontrar ese puente.

## La receta

1. **Escribe $P(n)$ con palabras tuyas** y decide cuál es $n_0$.
2. **Caso base:** sustituye $n = n_0$ y haz la cuenta.
3. **Escribe la hipótesis:** "Supongamos que $P(n)$ es verdadera", y cópiala con $n$.
4. **Escribe la meta:** copia $P(n+1)$, cambiando **cada** $n$ por $n+1$. Tenerla a la vista evita perderse.
5. **Busca el puente:** transforma la meta hasta que aparezca un pedazo que la hipótesis te deja reemplazar.
6. **Cierra:** di "por inducción, $P(n)$ vale para todo $n \ge n_0$" y pon $\blacksquare$.

## Cómo saber si lo hiciste bien

- ¿El caso base usa **exactamente** $n_0$, el primer valor que pide el problema?
- ¿En el paso usaste la hipótesis **en algún renglón concreto**? Si nunca la usaste, o tu prueba no era por inducción o hay un error.
- ¿El paso funciona para **todo** $n \ge n_0$, incluido el primero? (Prueba mentalmente con $n = n_0$.)
- ¿Llegaste **literalmente** a la meta que escribiste en el punto 4, y no a algo parecido?
- ¿Nunca supusiste $P(n+1)$? Eso sería suponer lo que quieres probar.

## Inducción fuerte

**El problema que resuelve.** En la inducción normal, para probar $P(n+1)$ solo puedes usar $P(n)$: la ficha de **justo antes**. Pero a veces el caso $n+1$ se arma con un caso que está **más atrás**, como $P(n-1)$ o $P(n-3)$. La inducción normal no te deja usarlo.

**La solución.** En la **inducción fuerte** la hipótesis es más generosa: supones que $P$ vale para **todos** los valores desde $n_0$ hasta $n$ (no solo para $n$), y con eso pruebas $P(n+1)$.

**Por qué es válido.** Piensa otra vez en el dominó. Cuando le toca caer a la ficha $n+1$, **todas** las anteriores ya cayeron, no solo la de al lado. Así que puedes apoyarte en cualquiera de ellas.

**Un ejemplo muy simple.** Con monedas de $2$ y de $3$ quetzales, ¿se puede pagar exacto cualquier monto $n \ge 2$?

- *Qué dice $P(n)$:* "el monto $n$ se puede pagar con monedas de $2$ y $3$". $n_0 = 2$.
- *La idea del paso:* para pagar $n + 1$, paga $n - 1$ y agrega una moneda de $2$. Fíjate: usamos $P(n-1)$, que está **dos** lugares atrás, no $P(n)$. Por eso hace falta inducción fuerte.
- *Bases:* $2 = 2$ y $3 = 3$. Necesitamos **dos** bases porque el paso salta de $2$ en $2$: la base $2$ empuja a $4, 6, 8, \dots$ y la base $3$ empuja a $5, 7, 9, \dots$
- *Paso:* sea $n + 1 \ge 4$ y supón que todos los montos de $2$ a $n$ se pueden pagar. Como $2 \le n - 1 \le n$, el monto $n - 1$ se puede pagar; con una moneda de $2$ más, pagas $n + 1$. ✓

**La regla que sale de aquí.** Si el paso usa un caso que está $k$ lugares atrás, necesitas **$k$ casos base seguidos**; si no, quedan fichas que nadie empuja. En el ejemplo de las monedas $k = 2$; en el Ejemplo 3 verás uno con $k = 4$.

## Ejemplo 1: la suma de los primeros impares

**Problema.** Prueba que $1 + 3 + 5 + \cdots + (2n-1) = n^2$ para todo $n \ge 1$.

[[M00-ej-impares]]

**Paso 1, entender $P(n)$.** El impar número $n$ es $2n - 1$ (el 1.º es $1$, el 2.º es $3$, el 3.º es $5$). $P(n)$ dice: "sumar los primeros $n$ impares da $n^2$". Por ejemplo $P(3)$: $1 + 3 + 5 = 9 = 3^2$. Aquí $n_0 = 1$.

**Paso 2, caso base.** Con $n = 1$ la suma tiene un solo término, $2 \cdot 1 - 1 = 1$, y el lado derecho es $1^2 = 1$. Coinciden. ✓

**Paso 3, hipótesis.** Supongamos que para cierto $n \ge 1$ se cumple $1 + 3 + \cdots + (2n-1) = n^2$.

**Paso 4, meta.** Cambiando $n$ por $n+1$: el último impar pasa a ser $2(n+1) - 1 = 2n + 1$, así que queremos $1 + 3 + \cdots + (2n-1) + (2n+1) = (n+1)^2$.

**Paso 5, el puente.** La suma de la meta **contiene** la suma de la hipótesis, más un término. Reemplazamos ese bloque por $n^2$:
$$\underbrace{1 + 3 + \cdots + (2n-1)}_{= \, n^2 \text{ por hipótesis}} + (2n+1) = n^2 + 2n + 1.$$
Y $n^2 + 2n + 1 = (n+1)^2$ (es el binomio al cuadrado). Llegamos a la meta.

**Paso 6, cierre.** Por inducción, la fórmula vale para todo $n \ge 1$. $\blacksquare$

> **Qué aprender:** en sumas, el puente casi siempre es "la suma hasta $n+1$ = la suma hasta $n$ + el término nuevo".

## Ejemplo 2: una divisibilidad

**Problema.** Prueba que $9 \mid 4^n + 15n - 1$ para todo $n \ge 1$. (El símbolo $a \mid b$ se lee "$a$ divide a $b$": $b$ es múltiplo de $a$.)

**Paso 1, nombrar.** Llamemos $a_n = 4^n + 15n - 1$. $P(n)$ dice "$a_n$ es múltiplo de $9$". $n_0 = 1$.

**Paso 2, caso base.** $a_1 = 4 + 15 - 1 = 18 = 9 \cdot 2$. ✓

**Paso 3, hipótesis.** Supongamos que $9 \mid a_n$, es decir, $a_n = 9k$ para algún entero $k$.

**Paso 4, meta.** $a_{n+1} = 4^{n+1} + 15(n+1) - 1 = 4^{n+1} + 15n + 14$. Queremos que sea múltiplo de $9$.

**Paso 5, el puente.** La meta tiene $4^{n+1}$ y la hipótesis tiene $4^n$. Para que aparezca $4^{n+1}$ multiplicamos $a_n$ por $4$:
$$4a_n = 4^{n+1} + 60n - 4.$$
Ahora restamos para ver cuánto le falta a $4a_n$ para ser $a_{n+1}$:
$$a_{n+1} - 4a_n = (15n + 14) - (60n - 4) = -45n + 18.$$
Así que $a_{n+1} = 4a_n - 45n + 18 = 4 \cdot 9k - 9(5n - 2) = 9\,(4k - 5n + 2)$.

**Paso 6, cierre.** $a_{n+1}$ es $9$ por un entero, o sea múltiplo de $9$. Por inducción vale para todo $n \ge 1$. $\blacksquare$

> **Qué aprender:** el puente es escribir $a_{n+1}$ como **(número) $\cdot\, a_n$ + resto**, y revisar que el resto sea múltiplo de $9$. Comprobación rápida: con $n = 2$, $a_2 = 16 + 30 - 1 = 45 = 9 \cdot 5$. ✓

## Ejemplo 3: estampillas de 4 y 5

**Problema.** Prueba que todo entero $n \ge 12$ se puede escribir como $4a + 5b$ con $a, b$ enteros no negativos (es decir, $a, b \in \{0, 1, 2, \dots\}$).

[[M00-ej-estampillas]]

**Paso 1, entender.** En palabras: con estampillas de $4$ y de $5$ centavos se puede pagar exactamente cualquier monto desde $12$. $n_0 = 12$. (Con $11$ no se puede: pruébalo.)

**Paso 2, elegir el puente antes que la base.** Si ya sé pagar $n - 4$, para pagar $n$ agrego **una estampilla de 4**. El paso mira **4 lugares atrás**, así que es inducción fuerte y necesito **4 bases seguidas**.

**Paso 3, casos base.** $12 = 4 \cdot 3$, $\;13 = 4 \cdot 2 + 5$, $\;14 = 4 + 5 \cdot 2$, $\;15 = 5 \cdot 3$. ✓

**Paso 4, hipótesis.** Sea $n \ge 16$ y supongamos que todos los montos de $12$ a $n - 1$ se pueden pagar.

**Paso 5, el puente.** Como $n \ge 16$, el monto $n - 4$ está entre $12$ y $n-1$, así que por hipótesis $n - 4 = 4a + 5b$. Sumando $4$: $n = 4(a+1) + 5b$, y $a + 1$, $b$ siguen siendo no negativos. ✓

**Paso 6, ¿por qué 4 bases?** Las fichas $12, 16, 20, \dots$ caen desde la base $12$; las $13, 17, \dots$ desde la $13$; y así. Con solo la base $12$, el $13$ nunca caería. $\blacksquare$

> **Qué aprender:** si el paso salta de $k$ en $k$, necesitas $k$ bases seguidas.

## Ejemplo 4: la desigualdad de Bernoulli

**Problema.** Prueba que si $x \ge -1$, entonces $(1+x)^n \ge 1 + nx$ para todo $n \ge 1$.

**Paso 1, entender.** $x$ es un número real **fijo** (puede tener decimales); la inducción es sobre $n$. $P(n)$: "$(1+x)^n \ge 1 + nx$". $n_0 = 1$.

**Paso 2, caso base.** $(1+x)^1 = 1 + x$ y $1 + 1 \cdot x = 1 + x$; $1 + x \ge 1 + x$ es cierto (son iguales). ✓

**Paso 3, hipótesis.** Supongamos $(1+x)^n \ge 1 + nx$.

**Paso 4, meta.** $(1+x)^{n+1} \ge 1 + (n+1)x$.

**Paso 5, el puente.** $(1+x)^{n+1} = (1+x)^n \cdot (1+x)$. Multiplicamos la hipótesis por $1 + x$. Una desigualdad **conserva su sentido** al multiplicar por un número $\ge 0$, y $x \ge -1$ significa justo $1 + x \ge 0$:
$$(1+x)^{n+1} \ge (1 + nx)(1 + x).$$
Desarrollamos el lado derecho: $(1+nx)(1+x) = 1 + x + nx + nx^2 = 1 + (n+1)x + nx^2$. Como $nx^2 \ge 0$ (un cuadrado nunca es negativo), quitarlo solo achica: $1 + (n+1)x + nx^2 \ge 1 + (n+1)x$.

**Paso 6, cierre.** Encadenando, $(1+x)^{n+1} \ge 1 + (n+1)x$. $\blacksquare$

> **Qué aprender:** cada vez que multipliques una desigualdad, pregunta "¿es positivo lo que multiplico?". Ahí es donde se usa la condición $x \ge -1$; si una hipótesis del enunciado no se usó en ningún lado, sospecha.

## Ejemplo 5: fortalecer la hipótesis

**Problema.** Prueba que $\dfrac{1}{1^2} + \dfrac{1}{2^2} + \cdots + \dfrac{1}{n^2} < 2$ para todo $n \ge 1$.

**Paso 1, el intento directo y por qué falla.** Llamemos $S_n$ a la suma. Si solo sabemos $S_n < 2$, entonces $S_{n+1} = S_n + \frac{1}{(n+1)^2}$ podría pasarse: $S_n$ podría ser $1.9999$ y al sumar algo positivo superar $2$. La hipótesis no deja **margen**.

**Paso 2, la idea.** Probar algo **más fuerte**, que sí deja margen: $S_n \le 2 - \frac1n$. Si esto es cierto, como $2 - \frac1n < 2$, también $S_n < 2$.

**Paso 3, caso base.** $S_1 = 1$ y $2 - \frac11 = 1$; $1 \le 1$. ✓

**Paso 4, hipótesis y meta.** Suponemos $S_n \le 2 - \frac1n$. Queremos $S_{n+1} \le 2 - \frac{1}{n+1}$.

**Paso 5, el puente.** $S_{n+1} = S_n + \frac{1}{(n+1)^2} \le 2 - \frac1n + \frac{1}{(n+1)^2}$. Como $(n+1)^2 \ge n(n+1)$, la fracción con denominador mayor es menor: $\frac{1}{(n+1)^2} \le \frac{1}{n(n+1)}$. Y $\frac{1}{n(n+1)} = \frac1n - \frac{1}{n+1}$ (compruébalo con denominador común). Entonces
$$S_{n+1} \le 2 - \frac1n + \frac1n - \frac{1}{n+1} = 2 - \frac{1}{n+1}.$$

**Paso 6, cierre.** Vale $S_n \le 2 - \frac1n < 2$ para todo $n \ge 1$. $\blacksquare$

> **Qué aprender:** a veces lo más fuerte es **más fácil** de probar, porque también te da una hipótesis más fuerte. Si el paso no sale, busca un margen que se vaya cerrando.

## Ejemplo 6: el tablero con un hueco

**Problema.** A un tablero de $2^n \times 2^n$ se le quita una casilla cualquiera. Prueba que lo que queda se cubre con piezas en forma de **L** de tres casillas, sin encimarlas.

**Paso 1, entender $P(n)$.** "Todo tablero de $2^n \times 2^n$ con **una** casilla quitada, **esté donde esté**, se cubre con L." Esa última parte importa: la hipótesis servirá para cualquier posición del hueco. $n_0 = 1$.

**Paso 2, caso base.** $2 \times 2$ son 4 casillas; quitando una quedan 3 en forma de L. Es una pieza. ✓

**Paso 3, hipótesis.** Todo tablero de $2^n \times 2^n$ con un hueco en cualquier lugar se cubre con L.

**Paso 4, el puente.** Toma uno de $2^{n+1} \times 2^{n+1}$ y pártelo por la mitad en ambas direcciones: quedan **4 cuadrantes** de $2^n \times 2^n$. El hueco cae en uno; los otros tres están completos, así que la hipótesis aún no les aplica (necesita un hueco). Truco: en el centro del tablero se tocan las 4 esquinas de los cuadrantes; coloca **una L** que tape la casilla de esquina de cada uno de los **tres** cuadrantes completos.

[[M00-ej-ele]]

**Paso 5, aplicar la hipótesis.** Ahora cada cuadrante tiene exactamente una casilla "no disponible" (el hueco original o la tapada por la L). Por hipótesis, cada uno se cubre con L. Juntando todo, el tablero grande queda cubierto. $\blacksquare$

> **Qué aprender:** la inducción también **construye**. La clave fue partir el problema grande en copias del pequeño **con la misma forma** que pide la hipótesis.

## Errores típicos

- **Olvidar la base**, o probarla para un valor que no es $n_0$.
- **Un paso que no sirve para todos los $n$.** Antes de cerrar, prueba tu paso con el primer valor, $n = n_0$. A veces un argumento que funciona para $n$ grandes falla justo al pasar de $n_0$ a $n_0 + 1$, y entonces la cadena de dominó nunca arranca.
- **Suponer lo que quieres probar.** En el paso solo puedes usar el caso $n$ (o los anteriores), nunca el $n+1$.
- **Desigualdades con base mal elegida.** $2^n > n^2$ es falsa para $n = 2, 3, 4$; la base correcta es $n_0 = 5$.

## Inténtalo tú

Prueba que $1 + 2 + 3 + \cdots + n = \dfrac{n(n+1)}{2}$ para todo $n \ge 1$.

<details><summary>Pista</summary>

Sigue la receta como en el Ejemplo 1. En el paso, la suma hasta $n+1$ es (suma hasta $n$) $+ (n+1)$. Usa la hipótesis y saca $(n+1)$ de factor común: $\frac{n(n+1)}{2} + (n+1) = (n+1)\left(\frac n2 + 1\right)$.

</details>

## Para profundizar

- Paul Zeitz, *The Art and Craft of Problem Solving*, capítulo de inducción (libro de pago).
- Apuntes de OMA Foros: [Recurrencias](https://omaforos.com.ar/viewtopic.php?t=376).
