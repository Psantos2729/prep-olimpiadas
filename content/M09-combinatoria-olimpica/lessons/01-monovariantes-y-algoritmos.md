# Monovariantes y algoritmos

En M01 viste invariantes (lo que no cambia) y un primer monovariante. Aquí los usamos para dos tareas: probar que un proceso **termina** y **construir** objetos con un algoritmo.

## Las palabras que vamos a usar

- **Proceso:** una sucesión de movidas que cambian una configuración.
- **Monovariante:** una cantidad que cambia siempre en la **misma dirección** (por ejemplo, siempre baja).
- **Termina:** después de un número finito de movidas ya no se puede mover.
- **Algoritmo:** una receta precisa de pasos. **Voraz** (o *greedy*): en cada paso toma la mejor opción inmediata, sin pensar en el futuro.
- **Inversión:** en una fila de números, un par (no necesariamente vecinos) donde el mayor está a la izquierda. En $3, 1, 2$ las inversiones son $(3, 1)$ y $(3, 2)$.
- **$\binom n2$:** número de parejas entre $n$ objetos, $\frac{n(n-1)}{2}$.

**Un ejemplo muy simple de voraz.** Para pagar $87$ centavos con monedas de $50, 25, 10, 5, 1$ usando pocas monedas: toma siempre la más grande que quepa: $50$ (quedan $37$), $25$ ($12$), $10$ ($2$), $1$, $1$. Cinco monedas.

## Para qué sirve y cuál es el objetivo

- **Terminar:** si un entero no negativo baja en cada movida, solo puede haber finitas movidas.
- **Existencia:** empieza con cualquier configuración y "mejórala" mientras se pueda. Cuando ya no se puede, tiene la propiedad buscada.

El objetivo es encontrar la cantidad que **mide qué tan lejos** estás del final.

## La receta

1. Describe una movida que "arregla" algo.
2. Propón una cantidad global (número de inversiones, parejas malas, suma de algo).
3. Prueba que **cada** movida la baja al menos en $1$.
4. Concluye que el proceso termina, y que al terminar se cumple lo pedido.

## Cómo saber si lo hiciste bien

- ¿La cantidad es un **entero** y **no negativa**?
- ¿Baja con **cualquier** movida permitida, no solo con una?
- Al terminar, ¿de verdad se cumple lo que querías?

## Ejemplo 1: ordenar intercambiando vecinos

**Problema.** Hay $n$ números distintos en fila. En cada paso, si dos vecinos están en el orden equivocado (el de la izquierda es mayor), se intercambian. Prueba que el proceso termina.

[[M09-ej-ordenar]]

**Paso 1, cantidad.** $I$ = número de inversiones. Ejemplo: $3, 1, 2$ tiene $I = 2$.

**Paso 2, qué hace una movida.** Intercambiar dos vecinos desordenados arregla **ese** par.

**Paso 3, los demás pares.** Cualquier otro par conserva su orden relativo (los dos números vecinos solo cambiaron entre sí). Así $I$ baja exactamente en $1$.

**Paso 4, terminar.** $I \ge 0$ y empieza en a lo más $\binom n2$: hay a lo más $\binom n2$ pasos. Al terminar no hay vecinos desordenados, así que la fila está ordenada. $\blacksquare$

> **Qué aprender:** el monovariante ideal **baja en una cantidad fija** y está acotado.

## Ejemplo 2: separar a los enemigos

**Problema.** En un parlamento, cada miembro tiene a lo más $3$ enemigos (la enemistad es mutua). Prueba que se puede dividir el parlamento en dos cámaras de modo que cada miembro tenga a lo más un enemigo en su propia cámara.

[[M01-ej-camaras]]

**Paso 1, cantidad.** $E$ = número de parejas de enemigos en la **misma** cámara.

**Paso 2, movida.** Si alguien tiene $2$ o más enemigos en su cámara, cámbialo de cámara.

**Paso 3, $E$ baja.** Pierde al menos $2$ parejas (en su cámara vieja) y gana a lo más $1$ (en la nueva, porque tiene a lo más $3 - 2 = 1$ enemigo allá). $E$ baja al menos en $1$.

**Paso 4, terminar.** $E \ge 0$, así que el proceso se detiene, y solo se detiene cuando nadie tiene $2$ enemigos en su cámara. $\blacksquare$

> **Qué aprender:** cada **movida local** debe mejorar una cantidad **global**.

## Ejemplo 3: un algoritmo voraz

**Problema.** Prueba que todo entero positivo se escribe como suma de números de Fibonacci **distintos** ($1, 2, 3, 5, 8, 13, \dots$).

**Paso 1, el algoritmo.** Dado $n$, toma el mayor Fibonacci $F \le n$ y repite con $n - F$. Ejemplo: $20 = 13 + 7 = 13 + 5 + 2$.

**Paso 2, inducción fuerte.** Si $F = n$, listo. Si no, $n - F < n$ y por hipótesis $n - F$ es suma de Fibonacci distintos.

**Paso 3, que no se repita $F$.** Sea $F'$ el Fibonacci siguiente a $F$; como $F$ era el mayor $\le n$, $n < F'$. Y $F' = F + F'' \le 2F$ (donde $F'' \le F$ es el anterior). Así $n - F < F' - F \le F$: todo lo que se use para $n - F$ es menor que $F$.

**Paso 4, concluir.** Agregar $F$ no repite nada. $\blacksquare$

> **Qué aprender:** un voraz se justifica mostrando que **lo que queda** es un problema más chico **y** compatible con lo ya elegido.

## Ejemplo 4: voltear panqueques

**Problema.** Hay $n$ panqueques de tamaños distintos apilados. Una movida es meter la espátula debajo de alguno y voltear todo lo que está encima. Prueba que se pueden ordenar (el mayor abajo) en a lo más $2n - 3$ movidas.

[[M09-ej-panqueques]]

**Paso 1, llevar el mayor al fondo.** Voltea desde debajo del mayor: queda arriba. Voltea toda la pila: queda abajo. Dos movidas.

**Paso 2, olvidarlo.** El de abajo ya no se toca. Repite con los $n - 1$ de encima.

**Paso 3, contar.** Se repite para los tamaños $n, n - 1, \dots, 3$ ($n - 2$ veces, $2$ movidas cada una). Con $2$ panqueques basta a lo más $1$ movida.

**Paso 4, total.** $2(n - 2) + 1 = 2n - 3$. $\blacksquare$

> **Qué aprender:** para cotas superiores, un algoritmo **concreto** suele bastar.

## Inténtalo tú

En el ejemplo 1, ¿cuántos pasos exactamente se hacen si al principio los números están en orden **decreciente**? ¿Puede ser distinto si se eligen los intercambios en otro orden?

<details><summary>Pista</summary>

Cada paso baja las inversiones exactamente en $1$, sin importar cuál intercambio elijas.

</details>

## Para profundizar

- Evan Chen, [OTIS Excerpts](https://web.evanchen.cc/textbooks/OTIS-Excerpts.pdf), capítulos de combinatoria (en inglés).
- Apunte de OMA Foros: [Invariantes](https://omaforos.com.ar/viewtopic.php?t=2570).
