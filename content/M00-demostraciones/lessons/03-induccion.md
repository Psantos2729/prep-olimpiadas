# Inducción

Para probar algo **para todo** $n \ge n_0$ basta con dos pasos:

1. **Base:** vale para $n = n_0$.
2. **Paso inductivo:** si vale para $n$ (la **hipótesis de inducción**), entonces vale para $n+1$.

Es como una fila de fichas de dominó: la primera cae, y cada una tumba a la siguiente.

## Inducción fuerte

A veces para $n+1$ necesitas **varios** casos anteriores, no solo $n$. En la inducción fuerte supones que vale para **todos** los valores de $n_0$ hasta $n$. Por ejemplo: todo entero $n \ge 2$ es producto de primos, porque si $n$ no es primo, $n = ab$ con $2 \le a, b < n$, y $a$ y $b$ ya son productos de primos.

## Ejemplo 1: la suma de los primeros impares

**Problema.** Prueba que $1 + 3 + 5 + \cdots + (2n-1) = n^2$ para todo $n \ge 1$.

**Base.** Con $n = 1$: $1 = 1^2$. ✓

**Paso.** Supón que $1 + 3 + \cdots + (2n-1) = n^2$. Sumando el siguiente impar,
$$1 + 3 + \cdots + (2n-1) + (2n+1) = n^2 + 2n + 1 = (n+1)^2,$$
que es la afirmación para $n+1$. $\blacksquare$

> **Qué aprender:** el paso consiste en **escribir el caso $n+1$ usando el caso $n$**. En sumas, eso es "agregar el término que sigue".

## Ejemplo 2: una divisibilidad

**Problema.** Prueba que $9 \mid 4^n + 15n - 1$ para todo $n \ge 1$.

**Base.** $n = 1$: $4 + 15 - 1 = 18 = 9 \cdot 2$. ✓

**Paso.** Sea $a_n = 4^n + 15n - 1$ y supón $9 \mid a_n$. Como $4a_n = 4^{n+1} + 60n - 4$,
$$a_{n+1} = 4^{n+1} + 15n + 14 = 4a_n - 45n + 18 = 4a_n - 9(5n - 2).$$
Los dos sumandos son múltiplos de $9$, así que $9 \mid a_{n+1}$. $\blacksquare$

> **Qué aprender:** el truco es escribir $a_{n+1}$ como **(algo) $\cdot\, a_n$ + resto** y revisar que el resto sea múltiplo de $9$. Multiplicar $a_n$ por $4$ fue para igualar el $4^{n+1}$.

## Ejemplo 3: estampillas de 4 y 5

**Problema.** Prueba que todo entero $n \ge 12$ se puede escribir como $4a + 5b$ con $a, b$ enteros no negativos.

**Bases.** $12 = 4 \cdot 3$, $\;13 = 4 \cdot 2 + 5$, $\;14 = 4 + 5 \cdot 2$, $\;15 = 5 \cdot 3$.

**Paso (fuerte).** Sea $n \ge 16$ y supón que vale para todos los valores de $12$ a $n - 1$. Como $n - 4 \ge 12$, $n - 4 = 4a + 5b$, y entonces $n = 4(a+1) + 5b$. $\blacksquare$

> **Qué aprender:** si el paso salta de $4$ en $4$, necesitas **4 bases** seguidas. Con una sola base, la cadena de dominó deja huecos.

## Ejemplo 4: la desigualdad de Bernoulli

**Problema.** Prueba que si $x \ge -1$, entonces $(1+x)^n \ge 1 + nx$ para todo $n \ge 1$.

**Base.** $n = 1$: $1 + x \ge 1 + x$. ✓

**Paso.** Supón $(1+x)^n \ge 1 + nx$. Como $1 + x \ge 0$, multiplicar por $1+x$ **no cambia** el sentido:
$$(1+x)^{n+1} \ge (1+nx)(1+x) = 1 + (n+1)x + nx^2 \ge 1 + (n+1)x. \;\blacksquare$$

> **Qué aprender:** en desigualdades, cada vez que multipliques por algo, pregúntate si es **positivo**. Aquí ese es justo el lugar donde se usa la hipótesis $x \ge -1$.

## Ejemplo 5: fortalecer la hipótesis

**Problema.** Prueba que $\dfrac{1}{1^2} + \dfrac{1}{2^2} + \cdots + \dfrac{1}{n^2} < 2$ para todo $n \ge 1$.

**El intento directo falla.** Saber que la suma hasta $n$ es menor que $2$ no impide que, al sumar $\frac{1}{(n+1)^2}$, se pase de $2$.

**Solución.** Probamos algo **más fuerte**: la suma es $\le 2 - \frac{1}{n}$. Base: $1 \le 2 - 1$. ✓ Paso: por hipótesis, la suma hasta $n+1$ es a lo más
$$2 - \frac1n + \frac{1}{(n+1)^2} \le 2 - \frac1n + \frac{1}{n(n+1)} = 2 - \frac{1}{n+1},$$
porque $\frac1n - \frac{1}{n+1} = \frac{1}{n(n+1)}$. Como $2 - \frac1n < 2$, queda probado lo que se pedía. $\blacksquare$

> **Qué aprender:** a veces lo más fuerte es **más fácil** de probar, porque la hipótesis también es más fuerte. Si el paso no sale, busca un margen que se vaya cerrando.

## Ejemplo 6: el tablero con un hueco

**Problema.** A un tablero de $2^n \times 2^n$ se le quita una casilla cualquiera. Prueba que lo que queda se puede cubrir con piezas en forma de **L** de tres casillas.

**Base.** $n = 1$: un tablero de $2 \times 2$ sin una casilla **es** una L. ✓

**Paso.** Parte el tablero de $2^{n+1} \times 2^{n+1}$ en cuatro cuadrantes de $2^n \times 2^n$. La casilla quitada está en uno de ellos. Coloca una L en el centro que tape **una casilla de cada uno de los otros tres** cuadrantes. Ahora cada cuadrante tiene exactamente una casilla ocupada o faltante, y por hipótesis se cubre con L. $\blacksquare$

> **Qué aprender:** la inducción sirve también para **construir**. La clave fue reducir el tablero grande a cuatro copias del problema chico.

## Errores típicos

- **Olvidar la base**, o probarla para un valor que no es el primero que importa.
- **Un paso que no sirve para todos los $n$.** En el problema de los caballos del mismo color, el paso falla justo de $1$ a $2$.
- **Suponer lo que quieres probar.** En el paso solo puedes usar el caso $n$ (o los anteriores), no el $n+1$.
- **Desigualdades:** a veces la afirmación es falsa para $n$ pequeño. $2^n > n^2$ falla en $n = 2, 3, 4$; la base correcta es $n = 5$.

## Inténtalo tú

Prueba que $2^{2^n} - 1$ tiene al menos $n$ factores primos distintos, para todo $n \ge 1$.

<details><summary>Pista</summary>

$2^{2^{n+1}} - 1 = (2^{2^n} - 1)(2^{2^n} + 1)$. Los dos factores son impares y se diferencian en $2$: ¿qué primo podrían compartir?

</details>

## Para profundizar

- Paul Zeitz, *The Art and Craft of Problem Solving*, capítulo de inducción (libro de pago).
- Apuntes de OMA Foros: [Recurrencias](https://omaforos.com.ar/viewtopic.php?t=376).
