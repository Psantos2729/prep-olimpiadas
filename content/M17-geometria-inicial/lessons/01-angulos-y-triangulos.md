# Ángulos, paralelas y triángulos

La geometría de olimpiada empieza con muy pocas reglas sobre ángulos. Con ellas solas se resuelven muchísimos problemas: el truco es saber cuál usar y anotar cada ángulo que vas descubriendo en el dibujo.

## Las palabras que vamos a usar

- **Ángulo:** la abertura entre dos semirrectas que salen del mismo punto (el **vértice**). Se mide en grados; una vuelta completa son $360^\circ$.
  [[M17-vertice]]
- **Ángulo llano:** el de una línea recta, $180^\circ$. **Recto:** $90^\circ$.
  [[M17-llano]] [[M17-recto]]
- **$\angle ABC$:** el ángulo con vértice en $B$, entre $BA$ y $BC$. La letra del medio es el vértice.
  [[M17-angulo]]
- **Paralelas:** rectas que nunca se cortan. Una **transversal** es una recta que las corta a las dos.
  [[M17-paralelas]]
- **Triángulo isósceles:** tiene dos lados iguales; los ángulos opuestos a esos lados también son iguales. **Equilátero:** tres lados iguales, tres ángulos de $60^\circ$.
  [[M17-isosceles]] [[M17-equilatero]]
- **Ángulo exterior** de un triángulo: el que se forma al prolongar un lado hacia afuera.
  [[M17-exterior]]

## Las reglas

1. Ángulos que forman una recta suman $180^\circ$. Alrededor de un punto suman $360^\circ$.
   [[M17-recta-suma]] [[M17-vuelta-suma]]
2. **Opuestos por el vértice** (los que forman dos rectas que se cruzan, uno enfrente del otro) son iguales.
   [[M17-opuestos]]
3. Con dos paralelas y una transversal, los **ángulos alternos** (en lados opuestos de la transversal, entre las paralelas, en forma de Z) son iguales, y los **correspondientes** (en la misma posición en cada cruce, en forma de F) también.
   [[M17-alternos]] [[M17-correspondientes]]
4. Los ángulos de un triángulo suman $180^\circ$.
5. Un ángulo exterior de un triángulo es igual a la suma de los dos interiores que no están a su lado.
   [[M17-exterior-suma]]

**Un ejemplo muy simple.** Un triángulo tiene ángulos de $50^\circ$ y $70^\circ$. El tercero es $180^\circ - 50^\circ - 70^\circ = 60^\circ$. El exterior junto al de $60^\circ$ mide $180^\circ - 60^\circ = 120^\circ = 50^\circ + 70^\circ$, como dice la regla 5.

## Para qué sirve y cuál es el objetivo

Casi todo problema de geometría pide un ángulo o usa uno. El objetivo es **"perseguir ángulos"**: partir de los datos y escribir en el dibujo cada ángulo que puedas deducir, uno por uno, hasta llegar al que te piden.

## La receta

1. Haz un dibujo grande y escribe los datos sobre él.
2. Si hay lados iguales, marca los ángulos iguales (isósceles).
3. Si hay paralelas, busca la Z o la F.
4. Si un ángulo es desconocido, llámalo $x$ y escribe los demás en función de $x$.
5. Usa "suma $180^\circ$" en cada triángulo y en cada recta para armar ecuaciones.

## Cómo saber si lo hiciste bien

- Suma los ángulos de cada triángulo de tu dibujo: deben dar $180^\circ$.
- Un ángulo negativo o mayor que $180^\circ$ dentro de un triángulo indica un error.
- Mide con transportador en un dibujo hecho con cuidado: debe parecerse a tu respuesta.

## Ejemplo 1: por qué suman 180°

**Problema.** Explica por qué los ángulos de cualquier triángulo $ABC$ suman $180^\circ$.

**Paso 1, una línea auxiliar.** Por $A$ traza la recta paralela a $BC$.

[[M17-suma-paralela]]

**Paso 2, alternos.** La recta $AB$ es transversal a las dos paralelas. El ángulo entre $AB$ y la nueva recta (del lado de $B$) es igual a $\angle B$: son alternos (forma de Z). Igual, del otro lado, aparece un ángulo igual a $\angle C$.

**Paso 3, la recta.** En $A$, sobre la nueva recta, quedan tres ángulos seguidos: el igual a $\angle B$, el propio $\angle A$ y el igual a $\angle C$. Forman una recta: suman $180^\circ$.

> **Qué aprender:** trazar una paralela es una de las mejores ideas en geometría: convierte ángulos lejanos en ángulos juntos.

## Ejemplo 2: isósceles encadenados

**Problema.** En el triángulo $ABC$, $AB = AC$ y $\angle A = 40^\circ$. ¿Cuánto mide $\angle B$?

[[M17-ej2]]

**Paso 1, isósceles.** $AB = AC$, así que los ángulos opuestos a esos lados son iguales: $\angle C = \angle B$.

**Paso 2, sumar.** $40^\circ + \angle B + \angle B = 180^\circ$, así que $2\angle B = 140^\circ$ y $\angle B = 70^\circ$.

**Paso 3, comprobar.** $40 + 70 + 70 = 180$. ✓

> **Qué aprender:** en un isósceles, si conoces un ángulo conoces los tres.

## Ejemplo 3: el ángulo exterior

**Problema.** En el triángulo $ABC$ se prolonga $BC$ más allá de $C$ hasta un punto $D$. Si $\angle A = 35^\circ$ y $\angle ACD = 110^\circ$, ¿cuánto mide $\angle B$?

[[M17-ej3]]

**Paso 1, qué es $\angle ACD$.** Es el ángulo exterior en $C$.

**Paso 2, la regla 5.** El exterior es la suma de los dos interiores que no están a su lado: $110^\circ = \angle A + \angle B = 35^\circ + \angle B$.

**Paso 3, despejar.** $\angle B = 75^\circ$. Comprobación: $\angle C = 180^\circ - 110^\circ = 70^\circ$ y $35 + 75 + 70 = 180$. ✓

> **Qué aprender:** el ángulo exterior ahorra un paso: no hace falta calcular el tercer ángulo interior.

## Ejemplo 4: paralelas en zigzag

**Problema.** Dos rectas paralelas $r$ y $s$. Un punto $P$ está entre ellas. Desde $P$ salen dos segmentos: uno a $A$ en $r$ y otro a $B$ en $s$. El segmento $PA$ forma con $r$ un ángulo de $30^\circ$ y $PB$ forma con $s$ un ángulo de $45^\circ$, ambos medidos hacia el mismo lado. ¿Cuánto mide $\angle APB$?

**Paso 1, la idea.** Por $P$ traza una tercera recta paralela a $r$ y $s$. Parte el ángulo $\angle APB$ en dos.

[[M17-ej4]]

**Paso 2, la parte de arriba.** La parte entre $PA$ y la recta nueva es alterna al ángulo de $30^\circ$: mide $30^\circ$.

**Paso 3, la de abajo.** Igual, la parte entre la recta nueva y $PB$ mide $45^\circ$.

**Paso 4, sumar.** $\angle APB = 30^\circ + 45^\circ = 75^\circ$.

> **Qué aprender:** un punto entre paralelas pide a gritos una tercera paralela por ese punto.

## Ejemplo 5: perseguir con una incógnita

**Problema.** En el triángulo $ABC$ con $AB = AC$, el punto $D$ está en $AC$ y cumple $BD = BC = AD$. ¿Cuánto mide $\angle A$?

[[M17-ej5]]

**Paso 1, llamar $x$.** Sea $\angle A = x$.

**Paso 2, el isósceles $ABD$.** $AD = BD$, así que $\angle ABD = \angle A = x$. El ángulo exterior de $ABD$ en $D$ es $\angle BDC = x + x = 2x$.

**Paso 3, el isósceles $BDC$.** $BD = BC$, así que $\angle C = \angle BDC = 2x$.

**Paso 4, el isósceles $ABC$.** $AB = AC$, así que $\angle B = \angle C = 2x$.

**Paso 5, sumar.** $x + 2x + 2x = 180^\circ$, $x = 36^\circ$. Comprobación: ángulos $36^\circ, 72^\circ, 72^\circ$. ✓

> **Qué aprender:** cuando no sabes ningún ángulo, llama $x$ a uno y escribe todos en función de él. Al final una suma de $180^\circ$ te da la ecuación.

## Inténtalo tú

En el triángulo $ABC$, la bisectriz del ángulo $B$ (la recta que lo parte en dos iguales) y la del ángulo $C$ se cortan en $I$. Si $\angle A = 70^\circ$, ¿cuánto mide $\angle BIC$?

[[M17-try1]]

<details><summary>Pista</summary>

$\angle B + \angle C = 110^\circ$. En el triángulo $BIC$, los ángulos en $B$ y $C$ son las mitades.

</details>

## Para profundizar

- Apuntes de geometría en [OMA Foros](https://omaforos.com.ar/viewforum.php?f=6).
