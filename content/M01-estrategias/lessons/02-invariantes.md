# Invariantes y monovariantes

Cuando un problema describe un **proceso** (borrar y escribir números, mover fichas, voltear monedas), casi siempre la clave es encontrar algo que el proceso no cambia.

- Un **invariante** es una cantidad que no cambia nunca. Sirve para probar que algo es **imposible**: si al inicio vale $X$ y en el estado deseado vale otra cosa, nunca llegas.
- Un **monovariante** es una cantidad que siempre sube (o siempre baja). Sirve para probar que el proceso **termina**: un entero positivo que baja en cada paso no puede bajar para siempre.

## Qué probar primero

Paridad, residuos (entre $3$, $4$, $9$…), la suma, el producto, la suma de cuadrados, un coloreo. Prueba en un caso chico qué se mantiene.

## Ejemplo 1: monedas y paridad

**Problema.** Hay $15$ monedas con la cara hacia arriba. En cada paso se voltean **exactamente $4$** monedas. ¿Se puede llegar a que todas muestren cruz?

**Solución.** No. Si de las $4$ que volteas $c$ mostraban cara, el número de caras cambia en $(4 - c) - c = 4 - 2c$, que es par. Así la **paridad** de las caras no cambia: empieza en $15$, impar, y $0$ es par. $\blacksquare$

> **Qué aprender:** calcula **cuánto cambia** la cantidad en un paso cualquiera. Si siempre cambia en un número par, la paridad es invariante.

## Ejemplo 2: un producto escondido

**Problema.** En el pizarrón están $1, 2, \dots, 10$. En cada paso se borran dos números $a, b$ y se escribe $a + b + ab$. Al final queda uno. ¿Cuál?

**Solución.** Observa que $a + b + ab = (1+a)(1+b) - 1$. Si a cada número $x$ le asociamos $1 + x$, el paso reemplaza $(1+a)$ y $(1+b)$ por su **producto**. Así el producto de todos los $(1+x)$ es invariante: al inicio vale $2 \cdot 3 \cdots 11 = 11!$. Al final hay un solo número $F$ con $1 + F = 11!$, o sea $F = 11! - 1 = 39\,916\,799$, sin importar el orden. $\blacksquare$

> **Qué aprender:** si la operación es rara, **súmale o réstale algo** hasta que se factorice. El invariante suele estar a un $+1$ de distancia.

## Ejemplo 3: sumar dígitos

**Problema.** Se escribe $2^{2026}$, se reemplaza por la suma de sus dígitos, y así hasta que quede un número de un dígito. ¿Cuál es?

**Solución.** Un número y la suma de sus dígitos dejan el **mismo residuo entre $9$**, así que ese residuo es invariante. Como $2^6 = 64 \equiv 1 \pmod 9$ y $2026 = 6 \cdot 337 + 4$, tenemos $2^{2026} \equiv 2^4 = 16 \equiv 7$. El proceso termina (cada paso baja el número mientras tenga dos o más dígitos) en un dígito con residuo $7$: es $7$. $\blacksquare$

> **Qué aprender:** un invariante (el residuo) y un monovariante (el número baja) juntos dan la respuesta exacta.

## Ejemplo 4: dividir un parlamento

**Problema.** En un parlamento cada diputado tiene a lo más $3$ enemigos (la enemistad es mutua). Prueba que se pueden repartir en dos cámaras de modo que cada uno tenga a lo más $1$ enemigo en su propia cámara.

**Solución.** Reparte como sea. Mientras alguien tenga $2$ o más enemigos en su cámara, cámbialo de cámara: allá tiene a lo más $3 - 2 = 1$ enemigo. Sea $E$ el número total de parejas de enemigos que están en la **misma** cámara. Al mover a ese diputado, $E$ pierde al menos $2$ parejas y gana a lo más $1$, así que $E$ **baja**. Como $E$ es un entero no negativo, no puede bajar para siempre: el proceso termina, y al terminar nadie tiene $2$ enemigos en su cámara. $\blacksquare$

> **Qué aprender:** para probar que algo **existe**, a veces basta un proceso de mejora y un monovariante que garantice que termina.

## Ejemplo 5: el coloreo como invariante

**Problema.** En un tablero de $8 \times 8$ hay una ficha en la esquina inferior izquierda. En cada paso se mueve como caballo de ajedrez. ¿Puede llegar a la esquina superior derecha en exactamente $2025$ movidas?

**Solución.** Colorea como tablero de ajedrez. Cada salto de caballo cambia de color (avanza $2 + 1 = 3$ casillas en total, un número impar). Las dos esquinas opuestas son del **mismo** color, así que se necesita un número **par** de saltos. $2025$ es impar: no se puede. $\blacksquare$

> **Qué aprender:** un coloreo es un invariante disfrazado: "el color cambia en cada paso" equivale a "la paridad de $x + y$ cambia".

## Inténtalo tú

En el pizarrón están los números $1, 2, \dots, 2026$. En cada paso se borran dos números y se escribe su suma o su diferencia (a elección). ¿Puede quedar al final el número $0$? ¿Y el $1$?

<details><summary>Pista</summary>

¿Qué le pasa a la paridad de la suma total cuando cambias $a, b$ por $a + b$ o por $a - b$?

</details>

## Para profundizar

- Apunte de OMA Foros: [Invariantes](https://omaforos.com.ar/viewtopic.php?t=2570).
- Yufei Zhao, [Tiling](https://yufeizhao.com/olympiad/tiling.pdf): coloreos como invariantes (en inglés).
- Arthur Engel, *Problem-Solving Strategies*, capítulo 1 (libro de pago).
