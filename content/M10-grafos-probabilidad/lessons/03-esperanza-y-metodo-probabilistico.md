# Esperanza y método probabilístico

Algunas preguntas de conteo se vuelven fáciles si las piensas como **promedios** de un experimento al azar. Y hay un truco sorprendente: para probar que algo **existe**, a veces basta probar que al elegir al azar "en promedio" funciona.

## Las palabras que vamos a usar

- **Probabilidad** $P(\text{algo})$: casos favorables entre casos posibles, cuando todos son igual de probables. Sacar $6$ con un dado: $\frac16$.
- **Variable aleatoria** $X$: un número que depende del resultado del azar (por ejemplo, cuántas caras salen).
- **Esperanza** $E[X]$: el **promedio** de $X$ si repitieras el experimento muchísimas veces. Se calcula como $\sum (\text{valor}) \cdot P(\text{ese valor})$.
- **Indicador** de un evento: vale $1$ si el evento pasa y $0$ si no. Su esperanza es la probabilidad del evento.
- **Independientes:** que uno pase no cambia la probabilidad del otro.
- **Permutación:** un reordenamiento. **Punto fijo:** un elemento que queda en su lugar.
- **$K_n$:** el grafo con $n$ vértices y todas las aristas posibles.
  [[M10-completo]]

**Un ejemplo muy simple.** Lanzas un dado. $E[\text{resultado}] = 1 \cdot \frac16 + 2 \cdot \frac16 + \cdots + 6 \cdot \frac16 = \frac{21}{6} = 3{,}5$.

## La herramienta clave: linealidad

$$E[X + Y] = E[X] + E[Y],$$
**aunque $X$ e $Y$ no sean independientes**. Así, para calcular el promedio de "cuántas cosas pasan", escribe esa cantidad como suma de indicadores y suma sus probabilidades.

**Un ejemplo muy simple.** Lanzas $2$ dados. $E[\text{suma}] = 3{,}5 + 3{,}5 = 7$. No hizo falta revisar las $36$ combinaciones.

## El método probabilístico

- Si el promedio de algo es $\mu$, **algún** caso tiene valor $\ge \mu$ (y alguno $\le \mu$): no todos pueden estar por debajo del promedio.
- Si un número entero no negativo tiene promedio $< 1$, en algún caso vale $0$.

## Para qué sirve y cuál es el objetivo

- **Calcular promedios** sin contar casos complicados.
- **Probar existencia:** elige al azar, calcula el promedio, concluye que algún caso es al menos así de bueno.

## La receta

1. Define el experimento al azar.
2. Escribe lo que cuentas como suma de indicadores $X_1 + X_2 + \cdots$.
3. Calcula $P$ de cada indicador.
4. Suma (linealidad).
5. Si buscas existencia, concluye con "algún caso es $\ge$ el promedio".

## Cómo saber si lo hiciste bien

- ¿Cada indicador corresponde a **un** evento concreto?
- Comprueba con un caso chico listando todo.

## Ejemplo 1: puntos fijos

**Problema.** Se elige una permutación al azar de $\{1, \dots, n\}$. ¿Cuál es el número esperado de puntos fijos?

[[M10-ej-fijos]]

**Paso 1, indicadores.** $X_i = 1$ si el número $i$ queda en su lugar. Puntos fijos: $X = X_1 + \cdots + X_n$.

**Paso 2, probabilidad.** El lugar $i$ recibe cualquiera de los $n$ números con igual probabilidad: $P(X_i = 1) = \frac1n$.

**Paso 3, sumar.** $E[X] = n \cdot \frac1n = 1$.

**Paso 4, comprobar con $n = 2$.** Permutaciones $12$ (dos fijos) y $21$ (ninguno): promedio $1$. ✓ $\blacksquare$

> **Qué aprender:** la linealidad salta todo el conteo difícil.

## Ejemplo 2: parejas de caras

**Problema.** Se lanza una moneda $10$ veces. ¿Cuál es el número esperado de veces que salen dos caras seguidas (contando superpuestas: CCC tiene dos)?

[[M10-ej-caras]]

**Paso 1, indicadores.** Para cada posición $i = 1, \dots, 9$: $Y_i = 1$ si los lanzamientos $i$ e $i + 1$ son ambos cara.

**Paso 2, probabilidad.** $\frac12 \cdot \frac12 = \frac14$.

**Paso 3, sumar.** $9 \cdot \frac14 = \frac94$. $\blacksquare$

> **Qué aprender:** los indicadores **pueden depender** unos de otros y la linealidad sigue valiendo.

## Ejemplo 3: la mitad de las aristas

**Problema.** Prueba que todo grafo con $m$ aristas tiene un subgrafo bipartito con al menos $\frac m2$ aristas.

**Paso 1, experimento.** Pinta cada vértice de rojo o azul lanzando una moneda.

**Paso 2, indicadores.** Por cada arista: $1$ si sus extremos tienen colores distintos.

[[M10-ej-mitad]]

**Paso 3, probabilidad.** Los dos colores coinciden con probabilidad $\frac12$ y difieren con probabilidad $\frac12$.

**Paso 4, promedio.** Aristas bicolores esperadas: $\frac m2$.

**Paso 5, existencia.** Alguna coloración tiene al menos $\frac m2$ aristas bicolores, y esas aristas forman un subgrafo bipartito (rojos de un lado, azules del otro). $\blacksquare$

> **Qué aprender:** para probar que **existe** algo bueno, elige al azar y calcula el promedio.

## Ejemplo 4: Ramsey desde abajo

**Problema.** Prueba que si $\binom nk 2^{1 - \binom k2} < 1$, se pueden pintar de rojo o azul las aristas de $K_n$ sin un $K_k$ monocromático (todas sus aristas del mismo color).

**Paso 1, experimento.** Pinta cada arista con una moneda.

**Paso 2, un grupo fijo de $k$ vértices.** Tiene $\binom k2$ aristas. Todas rojas: $2^{-\binom k2}$. Todas azules: igual. Monocromático: $2 \cdot 2^{-\binom k2} = 2^{1 - \binom k2}$.

**Paso 3, sumar sobre grupos.** Hay $\binom nk$ grupos: el número esperado de $K_k$ monocromáticos es $\binom nk 2^{1 - \binom k2} < 1$.

**Paso 4, existencia.** Es un entero $\ge 0$ con promedio menor que $1$: en alguna coloración vale $0$. $\blacksquare$

> **Qué aprender:** "esperanza $< 1$" implica "**a veces es $0$**".

## Ejemplo 5: juntar las seis caras

**Problema.** Se lanza un dado hasta que han salido las seis caras. ¿Cuántos lanzamientos se esperan?

**Paso 1, etapas.** La etapa $j$ ($j = 0, \dots, 5$) empieza cuando ya salieron $j$ caras distintas y termina al salir una nueva.

**Paso 2, una etapa.** La probabilidad de cara nueva es $p = \frac{6 - j}{6}$. Si algo pasa con probabilidad $p$ en cada intento, se esperan $\frac1p$ intentos (por ejemplo, $p = \frac12$: dos intentos en promedio). Aquí: $\frac{6}{6 - j}$.

**Paso 3, sumar.** $\frac66 + \frac65 + \frac64 + \frac63 + \frac62 + \frac61 = 1 + 1{,}2 + 1{,}5 + 2 + 3 + 6 = 14{,}7$. $\blacksquare$

> **Qué aprender:** parte el proceso en **etapas** y suma la esperanza de cada una.

## Inténtalo tú

Se lanzan $3$ dados. ¿Cuál es el número esperado de valores **distintos** que aparecen?

<details><summary>Pista</summary>

Indicador por cada valor $v$: aparece con probabilidad $1 - (\frac56)^3$. Debe salir $\frac{91}{36}$.

</details>

## Para profundizar

- Evan Chen, [The Probabilistic Method](https://web.evanchen.cc/handouts/ProbabilisticMethod/ProbabilisticMethod.pdf) (en inglés).
- Po-Shen Loh, [materiales de olimpiada](https://math.cmu.edu/~ploh/olympiad.shtml), sesión de probabilidad (en inglés).
