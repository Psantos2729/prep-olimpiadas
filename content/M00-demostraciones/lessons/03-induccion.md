# Inducción

Para probar algo **para todo** $n \ge n_0$ basta con dos pasos:

1. **Base:** vale para $n = n_0$.
2. **Paso inductivo:** si vale para $n$ (la **hipótesis de inducción**), entonces vale para $n+1$.

Es como una fila de fichas de dominó: la primera cae, y cada una tumba a la siguiente.

## Ejemplo: la suma de los primeros impares

> **Afirmación.** $1 + 3 + 5 + \cdots + (2n-1) = n^2$ para todo $n \ge 1$.

**Base.** Con $n = 1$: $1 = 1^2$. ✓

**Paso.** Supón que $1 + 3 + \cdots + (2n-1) = n^2$. Sumando el siguiente impar,
$$1 + 3 + \cdots + (2n-1) + (2n+1) = n^2 + 2n + 1 = (n+1)^2,$$
que es la afirmación para $n+1$. $\blacksquare$

## Inducción fuerte

A veces para $n+1$ necesitas **varios** casos anteriores, no solo $n$. En la inducción fuerte supones que vale para **todos** los valores de $n_0$ hasta $n$.

> **Afirmación.** Todo entero $n \ge 2$ es producto de primos.

Si $n$ es primo, listo. Si no, $n = ab$ con $2 \le a, b < n$, y por hipótesis fuerte $a$ y $b$ son productos de primos, así que $n$ también. $\blacksquare$

## Errores típicos

- **Olvidar la base**, o probarla para un valor que no es el primero que importa.
- **Un paso que no sirve para todos los $n$.** En el problema de los caballos del mismo color, el paso falla justo de $1$ a $2$.
- **Suponer lo que quieres probar.** En el paso solo puedes usar el caso $n$ (o los anteriores), no el $n+1$.
- **Desigualdades:** a veces la afirmación es falsa para $n$ pequeño. $2^n > n^2$ falla en $n = 2, 3, 4$; la base correcta es $n = 5$.

## Truco: fortalecer la hipótesis

Si el paso no sale, a veces conviene probar algo **más fuerte**, porque así la hipótesis de inducción te da más. Lo verás en los retos.

## Para profundizar

- Paul Zeitz, *The Art and Craft of Problem Solving*, capítulo de inducción (libro de pago).
- Apuntes de OMA Foros: [Recurrencias](https://omaforos.com.ar/viewtopic.php?t=376).
