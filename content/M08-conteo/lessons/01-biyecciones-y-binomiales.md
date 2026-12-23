# Biyecciones y binomiales

Contar parece fácil hasta que los objetos son muchos. La idea central de esta lección: si no sabes contar algo, **transfórmalo** en otra cosa que sí sabes contar, sin perder ni repetir ninguno.

## Las palabras que vamos a usar

- **Conjunto:** una colección de objetos distintos, sin orden: $\{1, 2, 3\}$. **Subconjunto:** una parte de él: $\{1, 3\}$.
- **Principio del producto:** si eliges una cosa de $a$ formas y luego otra de $b$ formas, hay $a \cdot b$ combinaciones. Camisa ($3$) y pantalón ($2$): $6$ atuendos.
- **$n!$:** el número de formas de **ordenar** $n$ objetos en fila: $n \cdot (n-1) \cdots 1$.
- **Binomial** $\binom nk$ (se lee "$n$ en $k$"): cuántos subconjuntos de $k$ elementos tiene un conjunto de $n$. Fórmula: $\binom nk = \frac{n!}{k!\,(n-k)!}$.
- **Biyección:** una correspondencia **uno a uno** entre dos colecciones: a cada objeto de la primera le toca exactamente uno de la segunda, y al revés. Si existe, las dos tienen el mismo tamaño.
- **Complemento:** contar lo que **no** cumple y restarlo del total.
- **Involución:** una operación que, aplicada dos veces, te devuelve al inicio (como "agregar o quitar el $1$").

**Un ejemplo muy simple de binomial.** ¿Cuántos equipos de $2$ se forman con Ana, Beto y Caro? $\{A, B\}, \{A, C\}, \{B, C\}$: tres. La fórmula: $\binom32 = \frac{3!}{2!\,1!} = \frac{6}{2} = 3$. ✓

**Un ejemplo muy simple de biyección.** Hay tantos subconjuntos de $2$ elementos de $\{1, \dots, 5\}$ como de $3$: a cada subconjunto de $2$ le corresponde **lo que queda afuera**, que tiene $3$. Por eso $\binom52 = \binom53$.

## Herramientas básicas

- **Estrellas y barras:** las soluciones de $x_1 + \cdots + x_k = n$ en enteros $\ge 0$ son $\binom{n + k - 1}{k - 1}$.
- **Caminos en cuadrícula:** de $(0, 0)$ a $(a, b)$ con pasos a la derecha (D) y arriba (A) hay $\binom{a + b}{a}$ caminos: cada camino es una palabra con $a$ letras D y $b$ letras A, y basta elegir dónde van las D.
  [[M08-camino]]

## Para qué sirve y cuál es el objetivo

El objetivo es encontrar una biyección entre lo que te piden y algo con fórmula conocida (subconjuntos, filas de estrellas y barras, caminos). Contar se vuelve calcular un binomial.

## La receta

1. Describe con precisión **qué** objetos cuentas.
2. Busca una forma de "codificarlos" como subconjuntos, palabras o caminos.
3. Comprueba que la codificación es **uno a uno**: de cada código se recupera un único objeto.
4. Cuenta los códigos.

## Cómo saber si lo hiciste bien

- Prueba con un caso chico que puedas listar a mano.
- ¿Tu codificación permite volver atrás? Si dos objetos dan el mismo código, contaste de menos.

## Ejemplo 1: estrellas y barras

**Problema.** ¿Cuántas soluciones tiene $x_1 + x_2 + x_3 + x_4 = 10$ en enteros no negativos?

**Paso 1, codificar.** Dibuja $10$ estrellas y $3$ barras en fila. Las estrellas antes de la primera barra son $x_1$; entre la primera y la segunda, $x_2$; etc. Ejemplo: $\star\star|\star\star\star\star\star||\star\star\star$ es $(2, 5, 0, 3)$.

[[M08-ej-estrellas]]

**Paso 2, uno a uno.** Cada fila da una solución y cada solución da una fila.

**Paso 3, contar filas.** Son $13$ posiciones; elegir cuáles $3$ son barras: $\binom{13}{3} = \frac{13 \cdot 12 \cdot 11}{6} = 286$. $\blacksquare$

> **Qué aprender:** si las variables deben ser $\ge 1$, cambia $y_i = x_i - 1$.

## Ejemplo 2: sin vecinos

**Problema.** ¿Cuántos subconjuntos de $3$ elementos de $\{1, 2, \dots, 10\}$ no tienen dos números consecutivos?

[[M08-ej-aplastar]]

**Paso 1, entender.** Ejemplo válido: $\{2, 5, 9\}$. Inválido: $\{2, 3, 7\}$.

**Paso 2, aplastar.** Si $a < b < c$ no tienen consecutivos, entre $a$ y $b$ hay al menos un hueco, y entre $b$ y $c$ otro. Resta esos huecos: $a < b - 1 < c - 2$. Ejemplo: $\{2, 5, 9\} \to \{2, 4, 7\}$.

**Paso 3, a dónde caen.** $a \ge 1$ y $c - 2 \le 8$: tres números distintos **cualesquiera** de $\{1, \dots, 8\}$.

**Paso 4, volver atrás.** De $a' < b' < c'$ en $\{1, \dots, 8\}$ se recupera $(a', b' + 1, c' + 2)$, sin consecutivos. Es biyección.

**Paso 5, contar.** $\binom83 = 56$. $\blacksquare$

> **Qué aprender:** "aplastar" los huecos obligatorios convierte una condición incómoda en **ninguna condición**.

## Ejemplo 3: subconjuntos con suma par

**Problema.** ¿Cuántos subconjuntos de $\{1, 2, \dots, n\}$ tienen suma par ($n \ge 1$)?

**Paso 1, total.** Cada elemento está o no: $2^n$ subconjuntos.

**Paso 2, la involución.** "Si el $1$ está, quítalo; si no está, agrégalo." Esto cambia la suma en $\pm 1$: **cambia su paridad**.

**Paso 3, emparejar.** Cada subconjunto de suma par queda emparejado con uno de suma impar, y al revés. Hay tantos de un tipo como del otro.

**Paso 4, respuesta.** La mitad: $2^{n-1}$. Con $n = 2$: $\{\}, \{2\}$ suman par ($2 = 2^1$). ✓ $\blacksquare$

> **Qué aprender:** una **involución** que cambia la propiedad prueba que hay la misma cantidad de cada tipo.

## Ejemplo 4: comité con presidente

**Problema.** Prueba que $\displaystyle\sum_{k=0}^{n} k\binom nk = n\,2^{n-1}$.

**Paso 1, una historia.** De $n$ personas, formamos un comité (de cualquier tamaño) y elegimos a su presidente, que es miembro del comité. Contamos las parejas (comité, presidente).

**Paso 2, primera forma.** Primero el tamaño $k$, luego el comité ($\binom nk$), luego el presidente ($k$ formas). Total: $\sum_k k\binom nk$.

**Paso 3, segunda forma.** Primero el presidente ($n$ formas). Las otras $n - 1$ personas entran o no: $2^{n-1}$. Total: $n\,2^{n-1}$.

**Paso 4, igualar.** Contamos lo mismo, así que son iguales. $\blacksquare$

> **Qué aprender:** un factor $k$ delante de $\binom nk$ suele ser "**elegir uno especial**".

## Ejemplo 5: caminos que esquivan un punto

**Problema.** ¿Cuántos caminos de $(0, 0)$ a $(5, 5)$, con pasos a la derecha y arriba, **no** pasan por $(2, 2)$?

**Paso 1, total.** $5$ pasos D y $5$ pasos A: $\binom{10}{5} = 252$.

**Paso 2, complemento.** Contamos los que **sí** pasan por $(2, 2)$ y restamos.

**Paso 3, antes y después.** De $(0, 0)$ a $(2, 2)$: $\binom42 = 6$. De $(2, 2)$ a $(5, 5)$: $3$ D y $3$ A, $\binom63 = 20$. Por el principio del producto: $120$.

[[M08-ej-evitar]]

**Paso 4, restar.** $252 - 120 = 132$. $\blacksquare$

> **Qué aprender:** los caminos por un punto se cuentan como **producto** (antes por después).

## Inténtalo tú

Prueba la identidad del palo de hockey: $\displaystyle\binom kk + \binom{k+1}{k} + \cdots + \binom nk = \binom{n+1}{k+1}$.

<details><summary>Pista</summary>

Un subconjunto de $k + 1$ elementos de $\{1, \dots, n + 1\}$ tiene un **máximo** $m + 1$; los otros $k$ se eligen entre $\{1, \dots, m\}$.

</details>

## Para profundizar

- Yufei Zhao, [Bijections](https://yufeizhao.com/olympiad/bijections.pdf) (en inglés).
- Apuntes de OMA Foros: [Números combinatorios](https://omaforos.com.ar/viewtopic.php?t=7), [Cajitas y bolitas](https://omaforos.com.ar/viewtopic.php?t=49) y [Caminos](https://omaforos.com.ar/viewtopic.php?t=1072).
