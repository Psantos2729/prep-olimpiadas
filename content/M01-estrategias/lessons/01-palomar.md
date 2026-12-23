# El principio del palomar

Si tienes $5$ palomas y solo $4$ nidos, por lo menos un nido queda con **dos o más** palomas. Esa idea, que parece obvia, resuelve problemas muy difíciles. Lo difícil nunca es el principio: es **decidir quiénes son las palomas y quiénes los nidos**.

## Las palabras que vamos a usar

- **Palomas:** los objetos que repartes (números, puntos, personas…).
- **Casillas** (o nidos, o cajas): los grupos donde los repartes. Cada paloma cae en **exactamente una** casilla.
- **Principio del palomar:** si repartes $n + 1$ palomas en $n$ casillas, alguna casilla tiene **al menos dos**.
  [[M01-palomar]]
- **Versión general:** si repartes $N$ palomas en $k$ casillas, alguna tiene al menos $\lceil N/k \rceil$.
- **$\lceil x \rceil$** ("techo de $x$"): el menor entero mayor o igual que $x$. $\lceil 2{,}3 \rceil = 3$, $\lceil 4 \rceil = 4$. Por ejemplo, $11$ palomas en $5$ casillas: alguna tiene $\lceil 11/5 \rceil = 3$.
- **Primos entre sí** (o **coprimos**): dos enteros sin divisores comunes salvo $1$. $8$ y $15$ lo son; $6$ y $9$ no (comparten el $3$).
- **Residuo entre $n$:** lo que sobra al dividir entre $n$; hay $n$ posibles: $0, 1, \dots, n-1$.
- **$a \equiv b \pmod n$** ("$a$ es congruente con $b$ módulo $n$"): $a$ y $b$ dejan el mismo residuo entre $n$. Equivale a $n \mid a - b$.

## Por qué es cierto

Si cada casilla tuviera **a lo más una** paloma, habría a lo más $n$ palomas en total. Pero hay $n + 1$. Contradicción. (Para la versión general: si todas tuvieran menos de $N/k$, el total sería menor que $k \cdot N/k = N$.)

## Para qué sirve y cuál es el objetivo

Sirve para probar que **existe** algo que "coincide" (dos números con el mismo residuo, dos puntos cerca, dos personas con el mismo número de amigos) **sin tener que encontrarlo**. Tu objetivo es diseñar las casillas para que "dos palomas en la misma casilla" signifique **exactamente** lo que pide el problema.

## La receta

1. ¿Qué quieres que coincida? Escríbelo.
2. Diseña las casillas para que caer dos juntas **dé** eso.
3. Cuenta palomas y casillas: necesitas más palomas que casillas (o más de $2k$ si quieres tres juntas, etc.).
4. Escribe: "hay $N$ palomas y $k$ casillas; por el palomar dos caen en la misma; eso significa…".

## Cómo saber si lo hiciste bien

- ¿Cada paloma cae en **una sola** casilla? (Las casillas no deben encimarse ni dejar huecos.)
- ¿Contaste bien? Si te sobra una paloma exacta, suele ser buena señal: el problema estaba diseñado así.
- ¿"Dos en la misma casilla" implica **de verdad** lo pedido? Revísalo con un caso concreto.

## Ejemplo 1: dos puntos cercanos

**Problema.** Se marcan $5$ puntos dentro de un cuadrado de lado $2$. Prueba que hay dos a distancia menor o igual que $\sqrt2$.

**Paso 1, qué debe coincidir.** Queremos dos puntos **cerca**: a distancia $\le \sqrt2$.

**Paso 2, casillas.** ¿Qué región tiene "tamaño" $\sqrt2$? Un cuadrado de lado $1$: su diagonal mide $\sqrt{1^2 + 1^2} = \sqrt2$, y es la distancia más grande posible dentro de él. Partimos el cuadrado de lado $2$ en $4$ cuadraditos de lado $1$ trazando las dos líneas por el centro.

**Paso 3, contar.** $5$ puntos (palomas) en $4$ cuadraditos (casillas). Por el palomar, dos puntos caen en el mismo cuadradito. (Un punto en una línea divisoria lo asignamos a cualquiera de los dos.)

[[M01-ej-cinco]]

**Paso 4, concluir.** Dos puntos de un cuadrado de lado $1$ están a distancia a lo más $\sqrt2$. $\blacksquare$

> **Qué aprender:** el $\sqrt2$ del enunciado te dice **qué tamaño** de casilla usar.

## Ejemplo 2: consecutivos y primos entre sí

**Problema.** Se eligen $n+1$ números de $\{1, 2, \dots, 2n\}$. Prueba que hay dos que son primos entre sí.

**Paso 1, qué debe coincidir.** Queremos dos coprimos. Dato útil: **dos consecutivos siempre son coprimos**, porque un divisor común $d$ dividiría a su diferencia, que es $1$, así que $d = 1$.

**Paso 2, casillas.** Formamos parejas de consecutivos: $\{1,2\}, \{3,4\}, \dots, \{2n-1, 2n\}$. Son $n$ casillas y cubren todos los números de $1$ a $2n$.

**Paso 3, contar.** $n + 1$ números elegidos en $n$ casillas: dos caen en la misma pareja.

**Paso 4, concluir.** Esos dos son consecutivos, luego coprimos. $\blacksquare$

> **Qué aprender:** el $n + 1$ es justo: con los $n$ números pares no hay dos coprimos. Que el conteo sea "justo" confirma que vas bien.

## Ejemplo 3: un bloque con suma múltiplo de $n$

**Problema.** Se tienen $n$ enteros $a_1, a_2, \dots, a_n$ en fila. Prueba que hay un bloque de términos **consecutivos** cuya suma es múltiplo de $n$.

[[M01-ej-bloque]]

**Paso 1, una herramienta.** Las **sumas parciales**: $S_0 = 0$, $S_1 = a_1$, $S_2 = a_1 + a_2$, …, $S_n = a_1 + \cdots + a_n$. Todo bloque consecutivo es una **resta** de dos de ellas: $a_{i+1} + \cdots + a_j = S_j - S_i$.

**Paso 2, qué debe coincidir.** $S_j - S_i$ es múltiplo de $n$ justo cuando $S_i$ y $S_j$ dejan **el mismo residuo** entre $n$.

**Paso 3, contar.** Palomas: $S_0, S_1, \dots, S_n$, que son $n + 1$. Casillas: los $n$ residuos posibles. Dos sumas, $S_i$ y $S_j$ con $i < j$, tienen el mismo residuo.

**Paso 4, concluir.** $S_j - S_i = a_{i+1} + \cdots + a_j$ es múltiplo de $n$. $\blacksquare$

> **Qué aprender:** incluir $S_0 = 0$ te regala la paloma que faltaba (sin ella habría solo $n$).

## Ejemplo 4: palomar con más de dos por casilla

**Problema.** Se marcan $51$ puntos en un cuadrado de lado $1$. Prueba que hay $3$ de ellos dentro de un círculo de radio $\frac17$.

**Paso 1, versión general.** Para garantizar $3$ en una casilla con $k$ casillas necesitamos más de $2k$ palomas. Con $51$ puntos, $k = 25$ funciona: $51 > 50$, y $\lceil 51/25 \rceil = 3$.

**Paso 2, casillas.** $25 = 5 \times 5$: partimos el cuadrado en $25$ cuadraditos de lado $\frac15$.

**Paso 3, tamaño de una casilla.** Un cuadradito de lado $\frac15$ tiene diagonal $\frac{\sqrt2}{5}$. El círculo con centro en el centro del cuadradito y radio "media diagonal", $\frac{\sqrt2}{10}$, lo contiene entero.

[[M01-ej-circulo]]

**Paso 4, comparar con $\frac17$.** $\frac{\sqrt2}{10} \approx 0{,}1414$ y $\frac17 \approx 0{,}1429$. Como $0{,}1414 < 0{,}1429$, un círculo de radio $\frac17$ con el mismo centro también contiene el cuadradito. $\blacksquare$

> **Qué aprender:** revisa las cuentas finales con cuidado: la diferencia entre $0{,}1414$ y $0{,}1429$ es todo el problema.

## Ejemplo 5: seis personas

**Problema.** En un grupo de $6$ personas, cada par se conoce o no se conoce. Prueba que hay $3$ que se conocen todos entre sí o $3$ que no se conocen ninguno entre sí.

**Paso 1, fijar a alguien.** Elige una persona cualquiera, $A$. Las otras $5$ son palomas; las casillas son "conoce a $A$" y "no conoce a $A$".

**Paso 2, palomar.** $5$ palomas en $2$ casillas: alguna tiene $\lceil 5/2 \rceil = 3$. Supón que $B, C, D$ conocen a $A$. (Si fueran $3$ que **no** la conocen, el argumento es igual cambiando "conocer" por "no conocer".)

[[M01-ej-seis]]

**Paso 3, caso a: dos de $B, C, D$ se conocen.** Digamos $B$ y $C$. Entonces $A, B, C$ se conocen todos. ✓

**Paso 4, caso b: ninguno de $B, C, D$ se conoce.** Entonces $B, C, D$ es un trío de desconocidos. ✓

**Paso 5, cerrar.** Los casos a y b cubren todo. $\blacksquare$

> **Qué aprender:** el palomar puede ser solo **un paso** dentro de un argumento más largo. Con $5$ personas es falso: piensa en $5$ sentadas en círculo donde cada una conoce solo a sus vecinas.

## Ejemplo 6: un coloreo del plano

**Problema.** Cada punto del plano se pinta de rojo o de azul. Prueba que hay dos puntos del mismo color a distancia exactamente $1$.

**Paso 1, qué buscamos.** Dos puntos a distancia $1$ con el mismo color. Necesitamos varios puntos que estén **todos** a distancia $1$ entre sí.

**Paso 2, la figura.** Un triángulo equilátero de lado $1$: sus $3$ vértices están, de dos en dos, a distancia $1$.

[[M09-ej-triangulo]]

**Paso 3, palomar.** $3$ vértices (palomas), $2$ colores (casillas): dos vértices tienen el mismo color, y están a distancia $1$. $\blacksquare$

> **Qué aprender:** a veces todo el trabajo es **elegir una figura chica** donde el palomar ya funciona.

## Inténtalo tú

Prueba que entre cualesquiera $10$ enteros de dos dígitos hay dos grupos **disjuntos** (sin números en común) con la misma suma.

<details><summary>Pista</summary>

Cuenta cuántos subconjuntos hay ($2^{10} = 1024$) y cuántas sumas distintas son posibles (a lo más $10 \cdot 99 = 990$). Si dos subconjuntos tienen igual suma, ¿qué pasa si les quitas los elementos comunes?

</details>

## Para profundizar

- Yufei Zhao, [Combinatorics I](https://yufeizhao.com/olympiad/comb1.pdf) (en inglés).
- Arthur Engel, *Problem-Solving Strategies*, capítulo 4 (libro de pago).
