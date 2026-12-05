# Casos, paridad y "sin pérdida de generalidad"

## Dividir en casos

Si un enunciado es difícil en general, pártelo en casos que **cubran todo** y prueba cada uno.

> **Ejemplo.** $n^2 + n$ es par para todo entero $n$.
> - Si $n$ es par, $n^2$ y $n$ son pares y la suma es par.
> - Si $n$ es impar, $n^2$ y $n$ son impares y la suma de dos impares es par. $\blacksquare$

(Otra forma: $n^2 + n = n(n+1)$, producto de dos consecutivos.)

Los casos más comunes son **par / impar**, los **residuos** al dividir entre $3$, $4$, etc., y **positivo / cero / negativo**. Al escribir, di qué casos hay y por qué no falta ninguno.

## Paridad

Muchos problemas de olimpiada se resuelven mirando solo si algo es par o impar.

- par $\pm$ par $=$ par, impar $\pm$ impar $=$ par, par $\pm$ impar $=$ impar;
- un producto es impar solo si **todos** sus factores son impares.

> **Ejemplo.** En una fiesta, cada persona cuenta a cuántas saludó de mano. La suma de todos esos números es par, porque cada saludo se cuenta dos veces. Por eso el número de personas que saludaron a una cantidad impar de gente es **par**.

## Sin pérdida de generalidad

Si el problema es **simétrico** (cambiar los nombres de las variables no cambia nada), puedes ordenar: "sin pérdida de generalidad, $a \le b \le c$". Ahorra casos, pero **justifícalo**: di por qué el orden no afecta.

No vale si el problema no es simétrico. En $a^2 + b = c$, no puedes suponer $a \le b$.

## Coloreos

Una variante de la paridad: pinta el tablero o los objetos y cuenta colores. El tablero de ajedrez sin dos esquinas opuestas es el ejemplo clásico; lo tienes como problema en este módulo.

## Para profundizar

- Apuntes de OMA Foros: [Coloraciones en tableros](https://omaforos.com.ar/viewtopic.php?t=3296) e [Invariantes](https://omaforos.com.ar/viewtopic.php?t=2570).
