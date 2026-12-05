# El principio del palomar

Si metes $n+1$ palomas en $n$ casillas, alguna casilla tiene al menos dos. Más en general, si metes $N$ objetos en $k$ cajas, alguna caja tiene al menos $\lceil N/k \rceil$.

Parece obvio, y lo es. Lo difícil nunca es el principio: es **decidir quiénes son las palomas y quiénes las casillas**.

## Cómo se usa

1. Identifica qué quieres que "coincida" (dos números con la misma propiedad, dos puntos cerca, dos sumas con el mismo residuo…).
2. Diseña las casillas para que caer dos en la misma **dé exactamente** lo que quieres.
3. Cuenta: más palomas que casillas.

## Ejemplo 1: dos puntos cercanos

**Problema.** Se marcan $5$ puntos dentro de un cuadrado de lado $2$. Prueba que hay dos a distancia menor o igual que $\sqrt2$.

**Solución.** Parte el cuadrado en $4$ cuadrados de lado $1$ (las casillas). Con $5$ puntos, dos caen en el mismo cuadradito, y dos puntos de un cuadrado de lado $1$ están a distancia a lo más su diagonal, $\sqrt2$. $\blacksquare$

> **Qué aprender:** las casillas son regiones cuyo "diámetro" es justo la distancia que piden. El número $\sqrt2$ del enunciado te dice qué tamaño de casilla usar.

## Ejemplo 2: consecutivos y primos entre sí

**Problema.** Se eligen $n+1$ números de $\{1, 2, \dots, 2n\}$. Prueba que hay dos que son primos entre sí.

**Solución.** Haz las $n$ casillas $\{1,2\}, \{3,4\}, \dots, \{2n-1, 2n\}$. Con $n+1$ números, dos caen en la misma casilla: son **consecutivos**, y dos consecutivos son primos entre sí (un divisor común dividiría a su diferencia, $1$). $\blacksquare$

> **Qué aprender:** las casillas no tienen que ser "residuos" ni regiones; aquí son parejas pensadas para que caer juntos dé lo pedido. Y el $n+1$ es justo: con los $n$ pares no hay dos coprimos.

## Ejemplo 3: un bloque con suma múltiplo de $n$

**Problema.** Se tienen $n$ enteros $a_1, a_2, \dots, a_n$ (en fila). Prueba que hay un bloque de términos **consecutivos** cuya suma es múltiplo de $n$.

**Solución.** Mira las sumas parciales $S_0 = 0, S_1 = a_1, S_2 = a_1 + a_2, \dots, S_n$. Son $n+1$ números y solo hay $n$ residuos al dividir entre $n$, así que dos tienen el mismo residuo: $S_i \equiv S_j$ con $i < j$. Entonces
$$S_j - S_i = a_{i+1} + a_{i+2} + \cdots + a_j$$
es múltiplo de $n$. $\blacksquare$

> **Qué aprender:** el truco de las **sumas parciales**: un bloque consecutivo es una diferencia $S_j - S_i$. Incluir $S_0 = 0$ te regala la paloma que faltaba.

## Ejemplo 4: palomar con más de dos por casilla

**Problema.** Se marcan $51$ puntos en un cuadrado de lado $1$. Prueba que hay $3$ de ellos dentro de un círculo de radio $\frac17$.

**Solución.** Parte el cuadrado en $25$ cuadraditos de lado $\frac15$. Como $51 > 2 \cdot 25$, algún cuadradito tiene al menos $3$ puntos. Ese cuadradito tiene diagonal $\frac{\sqrt2}{5}$, así que cabe en un círculo de radio $\frac{\sqrt2}{10} \approx 0{,}1414 < \frac17 \approx 0{,}1429$. $\blacksquare$

> **Qué aprender:** si piden "$3$ en algo", busca $N > 2k$. Y revisa las cuentas finales: aquí la diferencia entre $0{,}1414$ y $0{,}1429$ es todo el problema.

## Ejemplo 5: seis personas

**Problema.** En un grupo de $6$ personas, cada par se conoce o no se conoce. Prueba que hay $3$ que se conocen entre sí o $3$ que no se conocen entre sí.

**Solución.** Fija una persona $A$. De las otras $5$, por el palomar, al menos $3$ conocen a $A$ o al menos $3$ no la conocen. Supón que $B, C, D$ conocen a $A$ (el otro caso es igual cambiando "conocer" por "no conocer"). Si dos de $B, C, D$ se conocen, con $A$ forman un trío de conocidos. Si ninguno se conoce, $B, C, D$ es un trío de desconocidos. $\blacksquare$

> **Qué aprender:** el palomar se usa **dentro** de un argumento más largo, para fijar algo grande y luego hacer casos. Con $5$ personas el resultado es falso (piensa en un pentágono).

## Ejemplo 6: un coloreo del plano

**Problema.** Cada punto del plano se pinta de rojo o de azul. Prueba que hay dos puntos del mismo color a distancia exactamente $1$.

**Solución.** Toma un triángulo equilátero de lado $1$. Sus $3$ vértices tienen solo $2$ colores posibles, así que dos son del mismo color, y están a distancia $1$. $\blacksquare$

> **Qué aprender:** a veces todo el trabajo es **elegir una figura chica** donde el palomar ya funciona. Con tres colores hace falta una figura más ingeniosa (busca "huso de Moser").

## Inténtalo tú

Prueba que entre cualesquiera $10$ enteros de dos dígitos hay dos grupos **disjuntos** (sin números en común) con la misma suma.

<details><summary>Pista</summary>

Cuenta cuántos subconjuntos hay ($2^{10} = 1024$) y cuántas sumas distintas son posibles (a lo más $10 \cdot 99 = 990$). Si dos subconjuntos tienen igual suma, ¿qué pasa si les quitas los elementos comunes?

</details>

## Para profundizar

- Yufei Zhao, [Combinatorics I](https://yufeizhao.com/olympiad/comb1.pdf) (en inglés).
- Arthur Engel, *Problem-Solving Strategies*, capítulo 4 (libro de pago).
