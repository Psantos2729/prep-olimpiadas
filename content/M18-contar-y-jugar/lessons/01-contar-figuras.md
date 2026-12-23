# Contar figuras sin perder ninguna

"¿Cuántos triángulos hay en este dibujo?" parece fácil hasta que lo intentas: siempre se escapa uno o se cuenta dos veces. Esta lección enseña a contar con un orden, clasificando, para que cada figura caiga en exactamente un grupo.

## Las palabras que vamos a usar

- **Contar:** decir cuántos objetos hay, sin olvidar ninguno y sin repetir ninguno.
- **Clasificar:** separar los objetos en grupos que **no se enciman** y que **lo cubren todo**. Cada objeto está en un solo grupo.
- **Principio de la suma:** si los objetos se reparten en grupos así, el total es la suma de los tamaños de los grupos.
- **Principio del producto:** si una cosa se arma eligiendo primero entre $a$ opciones y después entre $b$ opciones (sin que la primera cambie cuántas hay en la segunda), hay $a \cdot b$ formas.
- **Cuadrícula de $n \times n$:** un cuadrado partido en $n$ filas y $n$ columnas de cuadritos.

## Para qué sirve y cuál es el objetivo

Contar bien es la base de toda la combinatoria. El objetivo es tener un **criterio** para clasificar: por tamaño, por posición o por la pieza más a la izquierda, de modo que no dependas de "verlas todas".

**Un ejemplo muy simple.** ¿Cuántos rectángulos (de cualquier tamaño) hay en una tira de $1 \times 4$ cuadritos? Clasifica por largo: de largo $1$ hay $4$, de largo $2$ hay $3$, de largo $3$ hay $2$, de largo $4$ hay $1$. Total $4 + 3 + 2 + 1 = 10$.

[[M18-tira]]

## La receta

1. Elige un criterio: tamaño, posición de una esquina, cuántas piezas usa.
2. Revisa que todo objeto cae en **un** grupo.
3. Cuenta cada grupo con orden (de izquierda a derecha, de arriba abajo).
4. Suma. Si puedes, cuenta de otra forma para comprobar.

## Cómo saber si lo hiciste bien

- Haz el caso más chico a mano, dibujando cada figura.
- Busca un patrón en los casos chicos y revisa que tu fórmula lo siga.
- Cuenta de dos formas distintas: deben coincidir.

## Ejemplo 1: cuadrados en una cuadrícula

**Problema.** ¿Cuántos cuadrados de cualquier tamaño hay en una cuadrícula de $4 \times 4$?

[[M18-ej-cuadrados]]

**Paso 1, clasificar por tamaño.** Los lados pueden medir $1$, $2$, $3$ o $4$.

**Paso 2, contar cada tamaño.** Un cuadrado de lado $k$ se decide por su esquina de arriba a la izquierda. Esa esquina puede estar en $5 - k$ columnas y $5 - k$ filas: hay $(5 - k)^2$. Lado $1$: $16$. Lado $2$: $9$. Lado $3$: $4$. Lado $4$: $1$.

**Paso 3, sumar.** $16 + 9 + 4 + 1 = 30$.

> **Qué aprender:** una figura se identifica por una sola esquina. Contar esquinas posibles es más fácil que contar figuras.

## Ejemplo 2: rectángulos en una cuadrícula

**Problema.** ¿Cuántos rectángulos hay en una cuadrícula de $3 \times 3$?

[[M18-ej-rectangulos]]

**Paso 1, otra forma de ver un rectángulo.** Todo rectángulo queda definido por sus **dos** líneas verticales (izquierda y derecha) y sus **dos** líneas horizontales (arriba y abajo).

**Paso 2, contar parejas de líneas.** Una cuadrícula de $3 \times 3$ tiene $4$ líneas verticales. Parejas: $1$ con $2, 3, 4$; $2$ con $3, 4$; $3$ con $4$: $6$ parejas. Igual, $6$ parejas de horizontales.

**Paso 3, producto.** Eliges pareja vertical y pareja horizontal por separado: $6 \cdot 6 = 36$.

**Paso 4, comprobar con cuadrados.** Entre los $36$ hay $9 + 4 + 1 = 14$ cuadrados; los otros $22$ son rectángulos no cuadrados. Tiene sentido: hay más rectángulos que cuadrados.

> **Qué aprender:** cambiar lo que cuentas (figuras → pares de líneas) puede volver un conteo difícil en una multiplicación.

## Ejemplo 3: triángulos en un abanico

**Problema.** Desde el vértice $A$ de un triángulo salen $3$ segmentos hasta el lado opuesto $BC$, partiéndolo en $4$ pedazos. ¿Cuántos triángulos hay en el dibujo?

[[M18-ej-abanico]]

**Paso 1, qué forma tiene un triángulo aquí.** Todos los triángulos tienen vértice en $A$ y su base sobre $BC$. Un triángulo es una elección de **dos** de los $5$ puntos que hay en $BC$ (los extremos $B$, $C$ y los $3$ de en medio).

**Paso 2, contar parejas.** De $5$ puntos: el primero con los otros $4$, el segundo con $3$, el tercero con $2$, el cuarto con $1$: $4 + 3 + 2 + 1 = 10$.

**Paso 3, comprobar por tamaño.** Base de $1$ pedazo: $4$; de $2$: $3$; de $3$: $2$; de $4$: $1$. Total $10$. ✓

> **Qué aprender:** si todas las figuras comparten un vértice, cuenta lo que cambia: aquí, la base.

## Ejemplo 4: números con una condición

**Problema.** ¿Cuántos números de tres cifras tienen todas sus cifras impares?

**Paso 1, cifra por cifra.** Las cifras impares son $1, 3, 5, 7, 9$: cinco opciones para cada lugar (ninguna es $0$, así que no hay problema con la primera).

**Paso 2, producto.** $5 \cdot 5 \cdot 5 = 125$.

> **Qué aprender:** cuando cada lugar se llena por separado, multiplica las opciones.

## Ejemplo 5: contar lo contrario

**Problema.** ¿Cuántos números de tres cifras tienen **al menos** una cifra par?

**Paso 1, el total.** Números de tres cifras: de $100$ a $999$, son $900$.

**Paso 2, los que no cumplen.** "Ninguna cifra par" es "todas impares": $125$ (ejemplo anterior).

**Paso 3, restar.** $900 - 125 = 775$.

> **Qué aprender:** "al menos uno" se cuenta mejor como total menos "ninguno".

## Inténtalo tú

¿Cuántos cuadrados de cualquier tamaño hay en un tablero de ajedrez de $8 \times 8$?

<details><summary>Pista</summary>

Clasifica por tamaño como en el ejemplo 1: de lado $k$ hay $(9 - k)^2$.

</details>

## Para profundizar

- Apuntes de combinatoria en [OMA Foros](https://omaforos.com.ar/viewforum.php?f=5).
