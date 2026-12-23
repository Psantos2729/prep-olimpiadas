# Patrones y sucesiones

Muchos problemas preguntan por un número que está "muy lejos": la última cifra de $3^{304}$, el término $500$ de una lista, la suma de $1$ a $1000$. Nadie calcula todo eso. Se mira el comienzo, se encuentra el **patrón** y se salta directo al lugar pedido.

## Las palabras que vamos a usar

- **Sucesión:** una lista de números en orden: el primero, el segundo, el tercero… Cada número es un **término**.
- **Término número $n$:** el que está en el lugar $n$. En $2, 4, 6, 8, \dots$ el término número $3$ es $6$.
- **Sucesión aritmética:** cada término se obtiene sumando siempre el mismo número, la **diferencia**. $5, 8, 11, 14, \dots$ tiene diferencia $3$.
- **Sucesión geométrica:** cada término se obtiene multiplicando siempre por el mismo número, la **razón**. $3, 6, 12, 24, \dots$ tiene razón $2$.
- **Periódica:** se repite en un ciclo. Las últimas cifras de $2, 4, 8, 16, 32, 64, \dots$ son $2, 4, 8, 6, 2, 4, 8, 6, \dots$: ciclo de largo $4$.
- **Última cifra:** la de las unidades. Solo depende de las últimas cifras de lo que multiplicas: la última cifra de $37 \cdot 48$ es la de $7 \cdot 8 = 56$, o sea $6$.
- **Números triangulares:** $1, 3, 6, 10, 15, \dots$ Son $1$, $1 + 2$, $1 + 2 + 3$, … Se llaman así porque se pueden acomodar puntos en forma de triángulo.
  [[M16-triangulares]]

## Para qué sirve y cuál es el objetivo

El objetivo es **no calcular** lo que está lejos: encontrar una regla (un ciclo, una diferencia fija, una fórmula) y usarla para saltar.

**Un ejemplo muy simple.** ¿Qué día de la semana será dentro de $100$ días si hoy es lunes? Los días se repiten cada $7$. Como $100 = 7 \cdot 14 + 2$, dentro de $100$ días es como dentro de $2$: miércoles.

## La receta

1. **Escribe los primeros términos** (de $6$ a $10$) con cuidado.
2. **Busca el patrón:** ¿se repite? ¿sube siempre lo mismo? ¿se multiplica siempre por lo mismo?
3. Si es un **ciclo de largo $L$**, divide el lugar pedido entre $L$ y mira el resto.
4. Si es **aritmética**, el término $n$ es el primero más $(n - 1)$ veces la diferencia.
5. Para **sumar** muchos términos de una aritmética, junta el primero con el último (truco de Gauss).
6. **Comprueba** tu regla con un término que ya conoces.

## Cómo saber si lo hiciste bien

- En un ciclo, ¿el resto $0$ corresponde al **último** del ciclo, no al primero?
- ¿Probaste tu regla con un término que calculaste a mano?
- En la suma de Gauss, ¿contaste bien cuántos términos hay?

## Ejemplo 1: la última cifra de una potencia enorme

**Problema.** ¿Cuál es la última cifra de $3^{304}$?

**Paso 1, primeros términos.** Solo importa la última cifra, así que multiplicamos solo esa: $3^1 \to 3$, $3^2 \to 9$, $3^3 \to 27 \to 7$, $3^4 \to 7 \cdot 3 = 21 \to 1$, $3^5 \to 1 \cdot 3 = 3$.

**Paso 2, patrón.** Volvió el $3$: las últimas cifras son $3, 9, 7, 1, 3, 9, 7, 1, \dots$, un ciclo de largo $4$.

**Paso 3, saltar.** $304 = 4 \cdot 76 + 0$. El resto es $0$, que corresponde al **último** del ciclo (como $3^4$, $3^8$, …). La última cifra es $1$.

> **Qué aprender:** con un ciclo de largo $L$, el resto de dividir entre $L$ te dice el lugar dentro del ciclo; el resto $0$ es el último lugar.

## Ejemplo 2: un término lejano de una aritmética

**Problema.** La sucesión $7, 11, 15, 19, \dots$ sigue igual. ¿Cuál es el término número $100$? ¿El $2027$ aparece en la lista?

**Paso 1, la diferencia.** De un término al siguiente se suma $4$.

**Paso 2, contar saltos.** Para llegar del término $1$ al término $100$ hay que dar $99$ saltos de $4$: $7 + 99 \cdot 4 = 7 + 396 = 403$.

**Paso 3, ¿aparece el 2027?** Todos los términos son $7$ más un múltiplo de $4$. Pregunta: ¿$2027 - 7 = 2020$ es múltiplo de $4$? Sí, $2020 = 4 \cdot 505$. Así que $2027$ es el término número $506$ (tras $505$ saltos).

> **Qué aprender:** el término $n$ es el primero más $(n - 1)$ diferencias. Para saber si un número aparece, réstale el primero y mira si da un múltiplo de la diferencia.

## Ejemplo 3: la suma de Gauss

**Problema.** Calcula $1 + 2 + 3 + \cdots + 100$ y después $7 + 11 + 15 + \cdots + 403$.

[[M16-ej-gauss]]

**Paso 1, emparejar.** Escribe la suma dos veces, una al derecho y otra al revés:
$$\begin{aligned} &1 + 2 + \cdots + 99 + 100 \\ &100 + 99 + \cdots + 2 + 1 \end{aligned}$$
Cada columna suma $101$, y hay $100$ columnas: el total de las dos filas es $100 \cdot 101 = 10100$.

**Paso 2, dividir.** Escribimos la suma dos veces, así que la suma es la mitad: $10100 / 2 = 5050$.

**Paso 3, la segunda suma.** Funciona igual con cualquier aritmética: (primero + último) por (cuántos términos) entre $2$. Del ejemplo 2, $403$ es el término $100$. Suma: $\frac{(7 + 403) \cdot 100}{2} = \frac{41000}{2} = 20500$.

> **Qué aprender:** suma de una aritmética $=$ (primero $+$ último) $\times$ (número de términos) $\div 2$. Lo difícil suele ser contar los términos.

## Ejemplo 4: una geométrica y su suma

**Problema.** Calcula $1 + 2 + 4 + 8 + \cdots + 512$.

[[M16-ej-dobles]]

**Paso 1, reconocer.** Cada término es el doble del anterior: razón $2$. Son $1, 2, 4, \dots, 512 = 2^9$.

**Paso 2, el truco: sumar uno más.** Mira qué pasa si le sumas $1$ a la suma: $1 + 1 = 2$, $2 + 2 = 4$, $4 + 4 = 8$, … cada vez se junta con el siguiente, hasta $512 + 512 = 1024$.

**Paso 3, deshacer.** Así que la suma más $1$ da $1024$: la suma es $1023$.

**Paso 4, comprobar con pocos.** $1 + 2 + 4 = 7 = 8 - 1$ ✓.

> **Qué aprender:** la suma de las potencias de $2$ hasta una dada es "la siguiente potencia menos $1$". Se ve con ejemplos chicos antes que con fórmulas.

## Ejemplo 5: un patrón que no es de los anteriores

**Problema.** En la lista $1, 2, 2, 3, 3, 3, 4, 4, 4, 4, \dots$ cada número $k$ aparece $k$ veces. ¿Qué número está en el lugar $50$?

**Paso 1, dónde termina cada bloque.** El bloque del $1$ termina en el lugar $1$; el del $2$ en el lugar $1 + 2 = 3$; el del $3$ en $6$; el del $4$ en $10$. ¡Son los números triangulares!

**Paso 2, buscar el triangular cercano.** Triangulares: $1, 3, 6, 10, 15, 21, 28, 36, 45, 55$. El bloque del $9$ termina en el lugar $45$ y el del $10$ en el lugar $55$.

**Paso 3, respuesta.** El lugar $50$ está entre $46$ y $55$: en el bloque del $10$.

> **Qué aprender:** cuando el patrón no es aritmético ni geométrico, anota **dónde termina cada bloque**. Esos números suelen formar una sucesión que ya conoces.

## Inténtalo tú

¿Cuál es la última cifra de $7^{2026}$?

<details><summary>Pista</summary>

Últimas cifras de $7^1, 7^2, 7^3, 7^4$: $7, 9, 3, 1$. Ciclo de largo $4$. ¿Qué resto deja $2026$ al dividirlo entre $4$?

</details>

## Para profundizar

- Apuntes de teoría de OMA Foros: [Teoría de números](https://omaforos.com.ar/viewforum.php?f=7).
- Paul Zeitz, *The Art and Craft of Problem Solving*, sección sobre buscar patrones (libro de pago).
