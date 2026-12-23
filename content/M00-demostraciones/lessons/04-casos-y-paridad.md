# Casos, paridad y "sin pérdida de generalidad"

Cuando un problema es difícil "en general", muchas veces se vuelve fácil si lo partes en pedazos. Esta lección enseña a partir bien (sin olvidar ningún pedazo) y tres herramientas que aparecen en todas las olimpiadas: paridad, residuos y ordenar las variables.

## Las palabras que vamos a usar

- **Caso:** una parte de todas las posibilidades. "Dividir en casos" es decir "o pasa esto, o pasa aquello" y probar la afirmación en cada uno.
- **Casos exhaustivos:** casos que **cubren todo**: cualquier situación cae en alguno. Si falta uno, la prueba está incompleta.
- **Paridad:** si un número es par o impar.
- **Residuo** de $n$ entre $m$: lo que sobra al dividir $n$ entre $m$. Siempre es uno de $0, 1, \dots, m-1$. Ejemplo: $17$ entre $5$ deja residuo $2$, porque $17 = 5 \cdot 3 + 2$.
- **"$n$ es de la forma $3k + 1$"**: $n$ deja residuo $1$ entre $3$. Todo entero es exactamente uno de $3k$, $3k+1$ o $3k+2$: esos tres casos son exhaustivos.
- **Cuadrado perfecto:** un número que es un entero al cuadrado: $0, 1, 4, 9, 16, \dots$
- **Simétrico:** un problema es simétrico si **intercambiar** los nombres de las variables no lo cambia. "$x + y + z = 3$" es simétrico; "$x^2 + y = z$" no.
- **Sin pérdida de generalidad (spdg):** "como el problema es simétrico, puedo suponer, por ejemplo, $a \le b \le c$; cualquier otro orden se trata igual cambiando nombres".
- **Invariante:** una cantidad que **no cambia** mientras un proceso avanza.

## Reglas de paridad

- par $\pm$ par $=$ par; impar $\pm$ impar $=$ par; par $\pm$ impar $=$ impar.
- Un producto es impar **solo si todos** sus factores son impares. Basta un factor par para que el producto sea par.

## Ejemplos muy simples de cada idea

- **Casos:** "$n(n+1)$ es par". Caso $n$ par: el factor $n$ es par. Caso $n$ impar: $n + 1$ es par. Todo entero es par o impar, así que no falta nada.
- **Residuos:** "un cuadrado nunca termina en $7$". Basta mirar el último dígito de $n$ (residuo entre $10$): $0, 1, \dots, 9$ al cuadrado terminan en $0, 1, 4, 9, 6, 5, 6, 9, 4, 1$. Ninguno es $7$.
- **Sin pérdida de generalidad:** "de dos números distintos $a$, $b$, uno es mayor". Como intercambiar $a$ y $b$ no cambia nada, puedes decir "spdg $a > b$" y trabajar con ese orden.
- **Invariante:** en una fila de $10$ monedas volteas siempre **dos** a la vez. La cantidad de caras cambia en $-2$, $0$ o $+2$: su paridad nunca cambia.

## Para qué sirve y cuál es el objetivo

Dentro de cada caso tienes **más información** (por ejemplo, $n = 2k$), y eso permite calcular. El objetivo es probar la afirmación en **cada** caso y que los casos no dejen huecos.

## La receta

1. Elige cómo partir: par/impar, residuos entre $3$, $4$ u $8$, positivo/cero/negativo, o "el mayor es…".
2. **Escribe los casos** y explica por qué cubren todo.
3. En cada caso, traduce a una fórmula ($3k+1$, etc.) y calcula.
4. Cierra cada caso por separado, y al final di que todos están cubiertos.

## Cómo saber si lo hiciste bien

- ¿Tus casos son exhaustivos? Prueba con un número al azar: ¿cae en alguno?
- ¿Cerraste **cada** caso, no solo el más fácil?
- Si usaste "sin pérdida de generalidad", ¿el problema es realmente simétrico? Di por qué.
- Si eliges residuos entre $m$, ¿revisaste los $m$ residuos posibles?

## Ejemplo 1: par por casos

**Problema.** Prueba que $n^2 + n$ es par para todo entero $n$.

**Paso 1, casos.** Todo entero es par o impar: dos casos exhaustivos.

**Paso 2, $n$ par.** $n^2 = n \cdot n$ es par (tiene un factor par) y $n$ es par. par $+$ par $=$ par. ✓

**Paso 3, $n$ impar.** $n^2$ es impar (producto de impares) y $n$ es impar. impar $+$ impar $=$ par. ✓

**Paso 4, cerrar.** En los dos casos sale par. $\blacksquare$

> **Qué aprender:** otra forma es $n^2 + n = n(n+1)$: dos consecutivos, uno de ellos par. Una factorización a veces elimina los casos.

## Ejemplo 2: residuos entre 3

**Problema.** Prueba que $n^2 + 1$ nunca es múltiplo de $3$.

**Paso 1, casos.** Todo entero es $3k$, $3k+1$ o $3k+2$.

**Paso 2, elevar al cuadrado cada uno.**
- $(3k)^2 = 9k^2 = 3(3k^2)$: residuo $0$.
- $(3k+1)^2 = 9k^2 + 6k + 1 = 3(3k^2 + 2k) + 1$: residuo $1$.
- $(3k+2)^2 = 9k^2 + 12k + 4 = 3(3k^2 + 4k + 1) + 1$: residuo $1$.

**Paso 3, sumar 1.** $n^2$ deja residuo $0$ o $1$, así que $n^2 + 1$ deja residuo $1$ o $2$. Nunca $0$, que es lo que significaría "múltiplo de $3$". $\blacksquare$

> **Qué aprender:** dato clave: **un cuadrado deja residuo $0$ o $1$ entre $3$**. Lo usarás mucho.

## Ejemplo 3: cuadrados entre 8

**Problema.** ¿Puede la suma de los cuadrados de tres impares ser un cuadrado perfecto?

**Paso 1, cuadrado de un impar entre $8$.** Si $m = 2k+1$, $m^2 = 4k^2 + 4k + 1 = 4k(k+1) + 1$. $k(k+1)$ es par (consecutivos), así que $4k(k+1)$ es múltiplo de $8$. Por tanto $m^2$ deja residuo $1$ entre $8$.

**Paso 2, la suma.** Tres cuadrados impares: residuo $1 + 1 + 1 = 3$ entre $8$.

**Paso 3, qué residuos tiene un cuadrado.** Impar: residuo $1$ (paso 1). Par, $n = 2j$: $n^2 = 4j^2$; si $j$ es par da múltiplo de $16$ (residuo $0$), si $j$ es impar $j^2$ deja residuo $1$ entre $2$ y $4j^2$ deja residuo $4$ entre $8$. Así un cuadrado deja $0$, $1$ o $4$ entre $8$.

**Paso 4, comparar.** $3$ no está en $\{0, 1, 4\}$. Respuesta: **no**. $\blacksquare$

> **Qué aprender:** si un residuo pequeño (entre $3$ o $4$) no basta, prueba uno mayor. Para cuadrados, entre $8$ suele ser el indicado.

## Ejemplo 4: los apretones de manos

**Problema.** En una fiesta, cada persona cuenta a cuántas saludó de mano. Prueba que la cantidad de personas que saludaron a un número **impar** de personas es par.

[[M00-ej-saludos]]

**Paso 1, contar de dos maneras.** Suma las cuentas de todas las personas. Cada saludo involucra a **dos** personas, así que se cuenta **dos veces**. La suma total es $2 \times (\text{número de saludos})$: par.

**Paso 2, separar.** Divide a las personas en dos grupos: las de cuenta par y las de cuenta impar. La suma de cuentas pares es par.

**Paso 3, despejar.** Total (par) $=$ suma de pares (par) $+$ suma de impares. Entonces la suma de las impares es par.

**Paso 4, contar impares.** Una suma de impares es par solo si hay una cantidad **par** de sumandos (impar $+$ impar $=$ par, y así en parejas). $\blacksquare$

> **Qué aprender:** **contar lo mismo de dos maneras** y mirar la paridad. Lo verás otra vez en grafos (M10).

## Ejemplo 5: un invariante en el pizarrón

**Problema.** En el pizarrón están $1, 2, \dots, 10$. En cada paso se borran dos números $a, b$ y se escribe $|a - b|$. Al final queda un solo número. ¿Puede ser $0$?

**Paso 1, buscar algo que no cambie.** Mira la suma $S$ de todo lo escrito. Al borrar $a, b$ y escribir $|a - b|$, la suma cambia de $a + b$ a $|a - b|$.

**Paso 2, comparar paridades.** $a + b$ y $a - b$ se diferencian en $2b$, que es par: tienen la misma paridad. Y $|a - b|$ tiene la misma paridad que $a - b$. Así que la **paridad de $S$** no cambia: es un invariante.

**Paso 3, valor inicial.** $1 + 2 + \cdots + 10 = 55$, impar.

**Paso 4, final.** Al final $S$ es el último número, y debe ser impar. $0$ es par. Respuesta: **no**. $\blacksquare$

> **Qué aprender:** cuando un proceso se repite, busca un invariante. La paridad es el primero que hay que revisar.

## Ejemplo 6: sin pérdida de generalidad

**Problema.** Sean $x, y, z$ reales positivos con $xyz = 1$. Prueba que el mayor de los tres es al menos $1$.

**Paso 1, simetría.** Si intercambias $x, y, z$, tanto la condición $xyz = 1$ como la conclusión ("el mayor") quedan igual. Por eso podemos suponer, sin pérdida de generalidad, $x \ge y \ge z$; así "el mayor" es $x$.

**Paso 2, suponer lo contrario.** Si $x < 1$, entonces $y \le x < 1$ y $z \le x < 1$.

**Paso 3, contradicción.** Multiplicar positivos menores que $1$ da algo menor que $1$: $xyz < 1$, contra $xyz = 1$. Luego $x \ge 1$. $\blacksquare$

> **Qué aprender:** ordenar convierte "el mayor" en una letra concreta. Siempre di **por qué** se puede ordenar.

## Ejemplo 7: un coloreo con cuatro colores

**Problema.** ¿Se puede cubrir un tablero de $10 \times 10$ con piezas de $1 \times 4$, sin encimarlas ni salirse?

**Paso 1, el coloreo.** Numera filas $i$ y columnas $j$ de $0$ a $9$. Pinta la casilla $(i, j)$ con el color "residuo de $i + j$ entre $4$": colores $0, 1, 2, 3$.

**Paso 2, qué cubre una pieza.** Una pieza horizontal cubre $(i, j), \dots, (i, j+3)$: sumas consecutivas $i+j, \dots, i+j+3$, que dejan los $4$ residuos distintos. Igual en vertical. **Cada pieza cubre un cuadro de cada color.**

[[M00-ej-cuatro]]

**Paso 3, lo que haría falta.** $100$ casillas son $25$ piezas, que cubrirían exactamente $25$ casillas de cada color.

**Paso 4, contar el color $1$.** Entre $0$ y $9$: residuo $0$ tres veces ($0,4,8$), residuo $1$ tres veces, residuo $2$ dos veces, residuo $3$ dos veces. $i + j$ deja residuo $1$ con los pares de residuos $(0,1), (1,0), (2,3), (3,2)$:
$$3 \cdot 3 + 3 \cdot 3 + 2 \cdot 2 + 2 \cdot 2 = 26.$$

**Paso 5, conclusión.** Hay $26$ casillas de color $1$, no $25$. Imposible. $\blacksquare$

> **Qué aprender:** elige el coloreo para que **cada pieza cubra lo mismo**; luego cuenta colores.

## Inténtalo tú

A un tablero de $8 \times 8$ se le quita una esquina. ¿Se pueden cubrir las $63$ casillas restantes con piezas rectas de $1 \times 3$?

<details><summary>Pista</summary>

Pinta la casilla $(i, j)$ con el color $(i + j)$ módulo $3$ y cuenta cuántas casillas de cada color quedan sin la esquina.

</details>

## Para profundizar

- Apuntes de OMA Foros: [Coloraciones en tableros](https://omaforos.com.ar/viewtopic.php?t=3296) e [Invariantes](https://omaforos.com.ar/viewtopic.php?t=2570).
