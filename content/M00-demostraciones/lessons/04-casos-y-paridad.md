# Casos, paridad y "sin pérdida de generalidad"

## Dividir en casos

Si un enunciado es difícil en general, pártelo en casos que **cubran todo** y prueba cada uno. Los más comunes son **par / impar**, los **residuos** al dividir entre $3$, $4$ u $8$, y **positivo / cero / negativo**. Al escribir, di qué casos hay y por qué no falta ninguno.

## Paridad

- par $\pm$ par $=$ par, impar $\pm$ impar $=$ par, par $\pm$ impar $=$ impar;
- un producto es impar solo si **todos** sus factores son impares.

## Sin pérdida de generalidad

Si el problema es **simétrico** (cambiar los nombres de las variables no cambia nada), puedes ordenar: "sin pérdida de generalidad, $a \le b \le c$". Ahorra casos, pero **justifícalo**. No vale si el problema no es simétrico: en $a^2 + b = c$ no puedes suponer $a \le b$.

## Ejemplo 1: par por casos

**Problema.** Prueba que $n^2 + n$ es par para todo entero $n$.

**Solución.** Si $n$ es par, $n^2$ y $n$ son pares y la suma es par. Si $n$ es impar, $n^2$ y $n$ son impares y la suma de dos impares es par. Esos dos casos cubren todos los enteros. $\blacksquare$

> **Qué aprender:** otra forma es $n^2 + n = n(n+1)$, producto de dos consecutivos, y uno de ellos es par. Si encuentras una factorización, los casos a veces desaparecen.

## Ejemplo 2: residuos entre 3

**Problema.** Prueba que $n^2 + 1$ nunca es múltiplo de $3$.

**Solución.** Todo entero es $3k$, $3k+1$ o $3k+2$. Sus cuadrados son
$$9k^2, \qquad 9k^2 + 6k + 1, \qquad 9k^2 + 12k + 4 = 3(3k^2+4k+1) + 1,$$
que dejan residuo $0$, $1$ y $1$. Así $n^2 + 1$ deja residuo $1$ o $2$, nunca $0$. $\blacksquare$

> **Qué aprender:** **un cuadrado deja residuo $0$ o $1$ entre $3$**. Este dato, y sus primos entre $4$ y $8$, resuelve muchísimos problemas.

## Ejemplo 3: cuadrados entre 8

**Problema.** ¿Puede la suma de los cuadrados de tres impares ser un cuadrado perfecto?

**Solución.** No. Si $m = 2k+1$, entonces $m^2 = 4k(k+1) + 1$, y como $k(k+1)$ es par, $m^2$ deja residuo $1$ entre $8$. La suma de tres cuadrados impares deja residuo $3$. Pero cualquier cuadrado deja residuo $0$, $1$ o $4$ entre $8$ (pruébalo con $n$ par e impar). Así que nunca es un cuadrado. $\blacksquare$

> **Qué aprender:** si un residuo pequeño no basta, prueba con uno mayor. Para cuadrados, entre $8$ suele ser el indicado.

## Ejemplo 4: los apretones de manos

**Problema.** En una fiesta, cada persona cuenta a cuántas saludó de mano. Prueba que la cantidad de personas que saludaron a un número **impar** de personas es par.

**Solución.** Cada saludo lo cuentan dos personas, así que la suma de todas las cuentas es $2 \times$ (número de saludos): par. Separa la suma en las cuentas pares y las impares. Las pares suman algo par, así que las impares también suman algo par, y para eso tiene que haber una cantidad **par** de ellas. $\blacksquare$

> **Qué aprender:** **contar lo mismo de dos maneras** y mirar la paridad. Es el primer resultado de teoría de grafos y lo verás de nuevo en M10.

## Ejemplo 5: un invariante en el pizarrón

**Problema.** En el pizarrón están $1, 2, \dots, 10$. En cada paso se borran dos números $a, b$ y se escribe $|a - b|$. Al final queda un solo número. ¿Puede ser $0$?

**Solución.** No. Como $a + b$ y $|a - b|$ tienen la misma paridad, la **paridad de la suma** de lo que hay en el pizarrón no cambia nunca. Al inicio la suma es $55$, impar. Al final la suma es el último número, que entonces es impar y no puede ser $0$. $\blacksquare$

> **Qué aprender:** cuando un proceso se repite, busca algo que **no cambia** (un invariante). La paridad es el primero que hay que probar.

## Ejemplo 6: sin pérdida de generalidad

**Problema.** Sean $x, y, z$ reales positivos con $xyz = 1$. Prueba que el mayor de los tres es al menos $1$.

**Solución.** El enunciado no cambia si permutamos $x, y, z$, así que, sin pérdida de generalidad, $x \ge y \ge z$. Si fuera $x < 1$, los tres serían menores que $1$ y su producto también, contra $xyz = 1$. Luego $x \ge 1$. $\blacksquare$

> **Qué aprender:** ordenar convierte "el mayor de los tres" en "$x$". Di **por qué** se puede ordenar (aquí: la condición y la conclusión son simétricas).

## Ejemplo 7: un coloreo con cuatro colores

**Problema.** ¿Se puede cubrir un tablero de $10 \times 10$ con piezas de $1 \times 4$?

**Solución.** No. Numera filas y columnas de $0$ a $9$ y pinta la casilla $(i, j)$ con el color $(i + j)$ módulo $4$. Toda pieza de $1 \times 4$, horizontal o vertical, cubre **una casilla de cada color**. Con $25$ piezas habría $25$ casillas de cada color. Pero cuenta: en $0, \dots, 9$ hay $3$ números con residuo $0$, $3$ con residuo $1$, $2$ con residuo $2$ y $2$ con residuo $3$, así que el color $1$ aparece
$$3 \cdot 3 + 3 \cdot 3 + 2 \cdot 2 + 2 \cdot 2 = 26$$
veces (parejas de residuos $(0,1), (1,0), (2,3), (3,2)$). No son $25$: imposible. $\blacksquare$

> **Qué aprender:** elige el coloreo para que **cada pieza cubra lo mismo**; luego cuenta colores. El tablero de ajedrez mutilado, que tienes como problema, usa la versión con dos colores.

## Inténtalo tú

A un tablero de $8 \times 8$ se le quita una esquina. ¿Se pueden cubrir las $63$ casillas restantes con piezas rectas de $1 \times 3$?

<details><summary>Pista</summary>

Pinta la casilla $(i, j)$ con el color $(i + j)$ módulo $3$ y cuenta cuántas casillas de cada color quedan sin la esquina.

</details>

## Para profundizar

- Apuntes de OMA Foros: [Coloraciones en tableros](https://omaforos.com.ar/viewtopic.php?t=3296) e [Invariantes](https://omaforos.com.ar/viewtopic.php?t=2570).
