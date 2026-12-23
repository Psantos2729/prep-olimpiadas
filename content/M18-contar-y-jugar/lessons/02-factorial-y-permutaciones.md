# Ordenar: factorial y permutaciones

¿De cuántas formas se pueden sentar cinco personas en una fila? ¿Y si dos no quieren estar juntas? Estas preguntas de "ordenar" aparecen en todas las olimpiadas. Con el principio del producto y una notación nueva, el factorial, se resuelven sin listar.

## Las palabras que vamos a usar

- **Permutación:** una forma de ordenar objetos en fila. Las permutaciones de $A, B, C$ son $ABC, ACB, BAC, BCA, CAB, CBA$.
- **Factorial:** $n! = n \cdot (n-1) \cdot \ldots \cdot 2 \cdot 1$. Por ejemplo $4! = 24$. Por convención $0! = 1$.
- **Ordenar $k$ de $n$:** elegir $k$ objetos de $n$ y ponerlos en fila. Hay $n \cdot (n-1) \cdots (n-k+1)$ formas.
- **Anagrama:** una reordenación de las letras de una palabra.

## Para qué sirve y cuál es el objetivo

Muchos conteos son "¿cuántos órdenes hay?". El objetivo es contestar llenando los lugares uno por uno y multiplicando, y saber qué hacer cuando hay **restricciones** (juntos, separados, repetidos).

**Un ejemplo muy simple.** Tres personas en tres sillas: la primera silla tiene $3$ opciones, la segunda $2$ (ya se sentó una), la tercera $1$. Total $3 \cdot 2 \cdot 1 = 3! = 6$, las seis de arriba.

## La receta

1. Llena los lugares uno por uno y multiplica las opciones de cada uno.
2. Si hay un lugar con restricción, **llénalo primero**.
3. Si dos deben ir **juntos**, pégalos como un solo bloque y luego ordena dentro del bloque.
4. Si dos deben ir **separados**, cuenta todos menos los que van juntos.
5. Si hay objetos **repetidos**, cuenta como si fueran distintos y divide entre las formas de reordenar los repetidos.

## Cómo saber si lo hiciste bien

- Prueba con $3$ o $4$ objetos y lista a mano.
- "Juntos" más "separados" debe dar el total.
- El resultado de dividir por repetidos tiene que ser entero.

## Ejemplo 1: una fila con restricción

**Problema.** ¿De cuántas formas se ordenan las letras $A, B, C, D, E$ si la $A$ debe ir en uno de los extremos?

[[M18-ej-extremos]]

**Paso 1, el lugar con restricción.** La $A$ va al inicio o al final: $2$ opciones.

**Paso 2, el resto.** Quedan $4$ letras para $4$ lugares: $4! = 24$.

**Paso 3, producto.** $2 \cdot 24 = 48$.

**Paso 4, comprobar.** Sin restricción hay $5! = 120$; la $A$ está en cada lugar en la misma cantidad, $120 / 5 = 24$, y son dos lugares: $48$. ✓

> **Qué aprender:** lo que tiene restricción se decide primero.

## Ejemplo 2: juntos

**Problema.** Cinco amigos se sientan en fila. Ana y Beto quieren estar juntos. ¿De cuántas formas?

[[M18-ej-juntos]]

**Paso 1, el bloque.** Pega a Ana y Beto: ahora hay $4$ "cosas" (el bloque y los otros tres).

**Paso 2, ordenar las cosas.** $4! = 24$.

**Paso 3, ordenar dentro del bloque.** Ana–Beto o Beto–Ana: $2$.

**Paso 4, producto.** $24 \cdot 2 = 48$.

> **Qué aprender:** "juntos" se cuenta pegando en un bloque y luego ordenando adentro.

## Ejemplo 3: separados

**Problema.** Los mismos cinco amigos, pero ahora Ana y Beto **no** quieren estar juntos.

[[M18-ej-separados]]

**Paso 1, el total.** $5! = 120$.

**Paso 2, restar los juntos.** Del ejemplo anterior, $48$.

**Paso 3, respuesta.** $120 - 48 = 72$.

> **Qué aprender:** "separados" es el complemento de "juntos".

## Ejemplo 4: letras repetidas

**Problema.** ¿Cuántos anagramas tiene la palabra $\text{BANANA}$?

**Paso 1, como si fueran distintas.** Si las letras fueran $B, A_1, N_1, A_2, N_2, A_3$, habría $6! = 720$ órdenes.

**Paso 2, quitar lo que se repite.** Cada palabra real aparece varias veces: las tres $A$ se pueden reordenar de $3! = 6$ formas y las dos $N$ de $2! = 2$ formas sin que la palabra cambie. Cada palabra se contó $6 \cdot 2 = 12$ veces.

**Paso 3, dividir.** $720 / 12 = 60$.

> **Qué aprender:** con repetidos, cuenta como distintos y divide entre las veces que cada resultado se repite.

## Ejemplo 5: números sin cifras repetidas

**Problema.** ¿Cuántos números de cuatro cifras distintas son pares?

**Paso 1, el lugar con restricción.** La última cifra es par: $0, 2, 4, 6, 8$. Pero el $0$ también afecta a la primera cifra (que no puede ser $0$). Separa en dos casos.

**Paso 2, termina en $0$.** Última: $1$ opción. Primera: $9$ (cualquiera menos $0$). Segunda: $8$. Tercera: $7$. Total $9 \cdot 8 \cdot 7 = 504$.

**Paso 3, termina en $2, 4, 6$ u $8$.** Última: $4$ opciones. Primera: no puede ser $0$ ni la última: $8$ opciones. Segunda: $8$ (ya se usaron dos, pero el $0$ vuelve a estar disponible). Tercera: $7$. Total $4 \cdot 8 \cdot 8 \cdot 7 = 1792$.

**Paso 4, sumar.** $504 + 1792 = 2296$.

> **Qué aprender:** cuando una opción (aquí el $0$) cambia las demás, parte en casos.

## Inténtalo tú

¿Cuántos anagramas tiene la palabra $\text{CASA}$? Lístalos para comprobar.

<details><summary>Pista</summary>

$4!$ entre las formas de reordenar las dos $A$.

</details>

## Para profundizar

- Apuntes de combinatoria en [OMA Foros](https://omaforos.com.ar/viewforum.php?f=5).
