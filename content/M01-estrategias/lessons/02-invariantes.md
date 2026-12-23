# Invariantes y monovariantes

Muchos problemas describen un **proceso**: borrar y escribir números, mover fichas, voltear monedas. Preguntan "¿se puede llegar a tal situación?" o "¿el proceso termina?". Probar todos los caminos posibles es imposible: hay demasiados. La clave es encontrar **una cantidad** que se comporte de forma predecible en cada paso.

## Las palabras que vamos a usar

- **Estado:** cómo está todo en un momento dado (qué números hay en el pizarrón, qué monedas están de cara…).
- **Movida** (o paso): una acción permitida que cambia el estado.
- **Invariante:** una cantidad calculada a partir del estado que **no cambia** con ninguna movida. Ejemplos típicos: la paridad de una suma, un residuo, un producto.
- **Monovariante:** una cantidad que **siempre baja** (o siempre sube) con cada movida.
- **Entero no negativo:** $0, 1, 2, \dots$ Un entero no negativo que baja en cada paso **no puede bajar para siempre**: después de unos cuantos pasos tendría que ser negativo.
- **$n!$** ("$n$ factorial"): $1 \cdot 2 \cdot 3 \cdots n$. Por ejemplo, $4! = 24$.
- **$a \equiv b \pmod 9$:** $a$ y $b$ dejan el mismo residuo entre $9$.

## Para qué sirve cada uno

- **Invariante → imposibilidad.** Si al inicio vale $X$ y en el estado que te piden valdría otra cosa, **nunca** llegas, sin importar las movidas.
- **Monovariante → el proceso termina.** Si un entero no negativo baja en cada movida, solo puede haber un número finito de movidas.

**Un ejemplo muy simple de invariante.** En el pizarrón hay $1, 2, 3$. Cada paso borras dos números y escribes su suma. ¿Puede quedar $7$? La suma total nunca cambia (borras $a + b$ y escribes $a + b$). Empieza en $6$, así que el último número es $6$, no $7$.

**Un ejemplo muy simple de monovariante.** Tienes una pila de $20$ piedras y en cada paso quitas al menos una. ¿El proceso termina? Sí: el número de piedras es un entero no negativo que baja en cada paso, así que a lo más hay $20$ pasos.

El **objetivo** es encontrar la cantidad correcta. Casi todo el trabajo es probar candidatas.

## La receta

1. Haz el proceso a mano con un caso chico, varias veces.
2. Prueba candidatas en este orden: paridad de la suma, residuo de la suma entre $3$, $4$ o $9$, el producto, la suma de cuadrados, un coloreo.
3. Para cada candidata, calcula **cuánto cambia** en una movida **cualquiera** (no en una movida concreta).
4. Si no cambia: invariante. Compara inicio y meta. Si siempre baja: monovariante, el proceso termina.

## Cómo saber si lo hiciste bien

- ¿Revisaste **todas** las movidas posibles (por ejemplo, "suma **o** diferencia")?
- ¿Calculaste el cambio con letras ($a$, $b$, $c$), no con números concretos?
- Para un monovariante: ¿es un entero, no negativo, y baja **estrictamente** (al menos en $1$)?
- ¿El valor final que calculaste es realmente distinto al inicial?

## Ejemplo 1: monedas y paridad

**Problema.** Hay $15$ monedas con la cara hacia arriba. En cada paso se voltean **exactamente $4$** monedas. ¿Se puede llegar a que todas muestren cruz?

[[M01-ej-monedas]]

**Paso 1, candidata.** Número de caras. Al inicio: $15$. Meta: $0$.

**Paso 2, cuánto cambia.** De las $4$ monedas que volteas, digamos que $c$ mostraban cara (y $4 - c$ cruz). Las $c$ caras se vuelven cruz (restan $c$) y las $4 - c$ cruces se vuelven cara (suman $4 - c$). Cambio total: $(4 - c) - c = 4 - 2c$.

**Paso 3, paridad del cambio.** $4 - 2c = 2(2 - c)$ es **par**. Sumar un par no cambia la paridad: la paridad del número de caras es invariante.

**Paso 4, comparar.** Al inicio es impar ($15$); la meta es par ($0$). **No se puede.** $\blacksquare$

> **Qué aprender:** calcula el cambio en una movida **cualquiera**, con letras.

## Ejemplo 2: un producto escondido

**Problema.** En el pizarrón están $1, 2, \dots, 10$. En cada paso se borran dos números $a, b$ y se escribe $a + b + ab$. Al final queda uno. ¿Cuál?

**Paso 1, explorar.** Con $1, 2$: queda $1 + 2 + 2 = 5$. Con $1, 2, 3$: primero $5$ y $3$ dan $5 + 3 + 15 = 23$. Si empezamos con $2, 3$: $11$, y luego $1, 11$: $1 + 11 + 11 = 23$. ¡El mismo! Parece que el orden no importa.

**Paso 2, factorizar.** $a + b + ab$ se parece a $(1 + a)(1 + b) = 1 + a + b + ab$. Exactamente: $a + b + ab = (1+a)(1+b) - 1$.

**Paso 3, el invariante.** A cada número $x$ asóciale $1 + x$. La movida cambia $a, b$ por $c = a + b + ab$, y $1 + c = (1+a)(1+b)$. Así que el **producto** de todos los $(1 + x)$ no cambia.

**Paso 4, valor inicial.** $(1+1)(1+2) \cdots (1+10) = 2 \cdot 3 \cdots 11 = 11!$.

**Paso 5, valor final.** Queda un número $F$ con $1 + F = 11!$. Entonces $F = 11! - 1 = 39\,916\,799$. Revisa con el paso 1: $1, 2, 3$ daría $4! - 1 = 23$. ✓ $\blacksquare$

> **Qué aprender:** si la operación es rara, súmale o réstale algo hasta que se factorice.

## Ejemplo 3: sumar dígitos

**Problema.** Se escribe $2^{2026}$, se reemplaza por la suma de sus dígitos, y así hasta que quede un número de un dígito. ¿Cuál es?

**Paso 1, dato conocido.** Un número y la suma de sus dígitos dejan **el mismo residuo entre $9$**. Por qué, con un número de tres cifras $d_2 d_1 d_0$: vale $100 d_2 + 10 d_1 + d_0 = (99 d_2 + 9 d_1) + (d_2 + d_1 + d_0)$. El primer paréntesis es múltiplo de $9$, así que el número y $d_2 + d_1 + d_0$ se diferencian en un múltiplo de $9$: dejan el mismo residuo. Con más cifras es igual, porque $1000 - 1 = 999$, $10000 - 1 = 9999$, … también son múltiplos de $9$. Ese residuo es el invariante.

**Paso 2, monovariante.** Si un número tiene dos o más dígitos, la suma de sus dígitos es **menor** que él. Así que el número baja hasta tener un dígito: el proceso termina.

**Paso 3, residuo de $2^{2026}$ entre $9$.** Para el residuo de una potencia solo importa el residuo de la anterior (multiplicar por $2$ un múltiplo de $9$ da otro múltiplo de $9$). Residuos de $2^1, 2^2, \dots$ entre $9$: $2, 4, 8$, luego $16$ deja $7$, $2 \cdot 7 = 14$ deja $5$, $2 \cdot 5 = 10$ deja $1$. Así $2^6 = 64 = 9 \cdot 7 + 1$ deja residuo $1$, y desde ahí los residuos se repiten cada $6$. Como $2026 = 6 \cdot 337 + 4$, el residuo de $2^{2026}$ es el mismo que el de $2^4 = 16$: $7$.

**Paso 4, conclusión.** Termina en un dígito con residuo $7$ entre $9$. El único es $7$. $\blacksquare$

> **Qué aprender:** un invariante (residuo) y un monovariante (el número baja) juntos dan la respuesta exacta.

## Ejemplo 4: dividir un parlamento

**Problema.** En un parlamento cada diputado tiene a lo más $3$ enemigos (la enemistad es mutua). Prueba que se pueden repartir en dos cámaras de modo que cada uno tenga a lo más $1$ enemigo en su propia cámara.

[[M01-ej-camaras]]

**Paso 1, un proceso.** Reparte como sea. Mientras alguien tenga $2$ o más enemigos en su cámara, **cámbialo** de cámara.

**Paso 2, al moverlo mejora.** Si tenía $2$ o $3$ enemigos en su cámara, en la otra tiene a lo más $3 - 2 = 1$.

**Paso 3, el monovariante.** Sea $E$ el número de parejas de enemigos que están en la **misma** cámara. Al mover a ese diputado, se rompen al menos $2$ parejas (las de su cámara vieja) y se forman a lo más $1$ (en la nueva). $E$ baja al menos en $1$.

**Paso 4, termina.** $E$ es un entero no negativo, así que no puede bajar para siempre. El proceso se detiene, y solo se detiene cuando **nadie** tiene $2$ enemigos en su cámara: justo lo pedido. $\blacksquare$

> **Qué aprender:** para probar que algo **existe**, a veces basta un proceso de mejora y un monovariante que garantice que termina.

## Ejemplo 5: el coloreo como invariante

**Problema.** En un tablero de $8 \times 8$ hay una ficha en la esquina inferior izquierda. En cada paso se mueve como caballo de ajedrez (dos casillas en una dirección y una en la perpendicular). ¿Puede llegar a la esquina superior derecha en exactamente $2025$ movidas?

**Paso 1, coordenadas.** Casilla $(x, y)$ con $x, y$ de $1$ a $8$. Inicio $(1,1)$, meta $(8,8)$. Pinta como ajedrez: el color depende de la paridad de $x + y$.

**Paso 2, cuánto cambia.** Un salto suma $\pm 2$ a una coordenada y $\pm 1$ a la otra: $x + y$ cambia en un número impar ($\pm 1$ o $\pm 3$). Así que **cada salto cambia de color**.

[[M09-ej-caballo]]

**Paso 3, comparar.** $1 + 1 = 2$ y $8 + 8 = 16$: ambos pares, mismo color. Para volver al mismo color hace falta un número **par** de saltos.

**Paso 4, conclusión.** $2025$ es impar: no se puede. $\blacksquare$

> **Qué aprender:** un coloreo es un invariante disfrazado: "el color cambia en cada paso" es "la paridad de $x + y$ cambia".

## Inténtalo tú

En el pizarrón están los números $1, 2, \dots, 2026$. En cada paso se borran dos números y se escribe su suma o su diferencia (a elección). ¿Puede quedar al final el número $0$? ¿Y el $1$?

<details><summary>Pista</summary>

¿Qué le pasa a la paridad de la suma total cuando cambias $a, b$ por $a + b$ o por $a - b$?

</details>

## Para profundizar

- Apunte de OMA Foros: [Invariantes](https://omaforos.com.ar/viewtopic.php?t=2570).
- Yufei Zhao, [Tiling](https://yufeizhao.com/olympiad/tiling.pdf): coloreos como invariantes (en inglés).
- Arthur Engel, *Problem-Solving Strategies*, capítulo 1 (libro de pago).
