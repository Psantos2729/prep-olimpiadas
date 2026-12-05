# Monovariantes y algoritmos

Un **invariante** no cambia nunca. Un **monovariante** cambia siempre en la **misma dirección** (por ejemplo, siempre baja). Sirven para dos cosas:

- **Probar que un proceso termina:** si una cantidad entera y no negativa baja en cada paso, el proceso no puede seguir para siempre.
- **Probar que algo existe:** se empieza con cualquier configuración y se "mejora" mientras se pueda. Cuando ya no se puede mejorar, la configuración tiene la propiedad buscada. (Es la misma idea que el principio extremal: tomar la configuración que **optimiza** la cantidad.)

## Ejemplo 1: ordenar intercambiando vecinos

**Problema.** Hay $n$ números distintos en fila. En cada paso, si dos vecinos están en el orden equivocado (el de la izquierda es mayor), se intercambian. Prueba que el proceso termina.

**Solución.** Sea $I$ el número de **inversiones**: pares (no necesariamente vecinos) con el mayor a la izquierda. Intercambiar dos vecinos desordenados arregla ese par y no cambia el orden relativo de ningún otro par, así que $I$ baja exactamente en $1$. Como $I \ge 0$, hay a lo más $\binom n2$ pasos. $\blacksquare$

> **Qué aprender:** el monovariante ideal **baja en una cantidad fija** y está acotado. Busca una cantidad que mida "qué tan lejos" estás del final.

## Ejemplo 2: separar a los enemigos

**Problema.** En un parlamento, cada miembro tiene a lo más $3$ enemigos (la enemistad es mutua). Prueba que se puede dividir el parlamento en dos cámaras de modo que cada miembro tenga a lo más un enemigo en su propia cámara.

**Solución.** Empieza con cualquier división y sea $E$ el número de parejas de enemigos que están en la misma cámara. Si alguien tiene $2$ o más enemigos en su cámara, tiene a lo más $1$ en la otra: al cambiarlo de cámara, $E$ baja al menos en $1$. Como $E \ge 0$, después de algunos cambios ya nadie tiene $2$ enemigos en su cámara. $\blacksquare$

> **Qué aprender:** cada **movida local** que arregla a alguien debe mejorar una cantidad **global**. Si no, el proceso podría ciclar.

## Ejemplo 3: un algoritmo voraz

**Problema.** Prueba que todo entero positivo se escribe como suma de números de Fibonacci **distintos** ($1, 2, 3, 5, 8, \dots$).

**Solución.** Por inducción fuerte con el algoritmo voraz: dado $n$, toma el mayor Fibonacci $F \le n$. Si $F = n$, listo. Si no, $n - F < n$, y además $n - F < F$ (porque el siguiente Fibonacci $F'$ cumple $n < F' \le 2F$). Por hipótesis, $n - F$ es suma de Fibonacci distintos, todos menores que $F$, así que al agregar $F$ no se repite nada. $\blacksquare$

> **Qué aprender:** un algoritmo voraz se justifica mostrando que **lo que queda** es un problema más chico del mismo tipo **y** compatible con lo ya elegido.

## Ejemplo 4: voltear panqueques

**Problema.** Hay $n$ panqueques de tamaños distintos apilados. Una movida es meter la espátula debajo de alguno y voltear todo lo que está encima. Prueba que se pueden ordenar (el mayor abajo) en a lo más $2n - 3$ movidas.

**Solución.** Con dos movidas se lleva el mayor al fondo: se voltea hasta él (queda arriba) y luego se voltea toda la pila. Después no se toca y se repite con los $n - 1$ de encima. Cuando quedan $2$ panqueques basta a lo más una movida. Total $2(n - 2) + 1 = 2n - 3$. $\blacksquare$

> **Qué aprender:** para cotas superiores, un algoritmo **concreto** que resuelve un elemento a la vez suele bastar. La cota inferior es otro problema.

## Inténtalo tú

En el ejemplo 1, ¿cuántos pasos exactamente se hacen si al principio los números están en orden **decreciente**? ¿Puede ser distinto si se eligen los intercambios en otro orden?

<details><summary>Pista</summary>

Cada paso baja las inversiones exactamente en $1$, sin importar cuál intercambio elijas.

</details>

## Para profundizar

- Evan Chen, [OTIS Excerpts](https://web.evanchen.cc/textbooks/OTIS-Excerpts.pdf), capítulos de combinatoria (en inglés).
- Apunte de OMA Foros: [Invariantes](https://omaforos.com.ar/viewtopic.php?t=2570).
