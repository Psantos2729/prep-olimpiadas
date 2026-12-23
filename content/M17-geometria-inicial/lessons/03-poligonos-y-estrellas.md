# Cuadriláteros, polígonos y estrellas

Un polígono se puede partir en triángulos, y lo que sabemos de triángulos pasa a cualquier polígono. Esta lección saca de esa idea las fórmulas de ángulos y diagonales, repasa los cuadriláteros más comunes y termina con las estrellas.

## Las palabras que vamos a usar

- **Polígono:** figura cerrada hecha de segmentos (sus **lados**). Con $n$ lados tiene $n$ **vértices**. Triángulo $n = 3$, cuadrilátero $4$, pentágono $5$, hexágono $6$.
- **Convexo:** sin "entradas": todos sus ángulos interiores miden menos de $180^\circ$.
  [[M17-convexo]] [[M17-no-convexo]]
- **Regular:** todos sus lados iguales y todos sus ángulos iguales.
  [[M17-regular]]
- **Diagonal:** segmento que une dos vértices que **no** son vecinos.
  [[M17-diagonal]]
- **Ángulo exterior** de un polígono convexo: el que forma un lado con la prolongación del lado vecino; junto al interior suma $180^\circ$.
  [[M17-exterior-poligono]]
- **Paralelogramo:** cuadrilátero con lados opuestos paralelos. **Rombo:** paralelogramo con los cuatro lados iguales. **Trapecio:** un par de lados paralelos.
  [[M17-paralelogramo]] [[M17-rombo]] [[M17-trapecio]]

## Las fórmulas

1. Ángulos interiores de un polígono convexo de $n$ lados: suman $(n - 2) \cdot 180^\circ$.
2. Ángulos exteriores (uno por vértice): suman $360^\circ$, sin importar $n$.
   [[M17-vuelta-poligono]]
3. Número de diagonales: $\dfrac{n(n - 3)}{2}$.
4. En un paralelogramo, los ángulos opuestos son iguales, dos vecinos suman $180^\circ$ y las diagonales se cortan en su punto medio.
   [[M17-paralelogramo-reglas]]

**Un ejemplo muy simple.** Un hexágono ($n = 6$): interiores suman $4 \cdot 180^\circ = 720^\circ$. Si es regular, cada uno mide $720^\circ / 6 = 120^\circ$ y cada exterior $60^\circ$; seis exteriores dan $360^\circ$. ✓ Diagonales: $\frac{6 \cdot 3}{2} = 9$.

## Para qué sirve y cuál es el objetivo

Estas fórmulas responden "¿cuánto mide el ángulo de un polígono regular?" o "¿qué polígono tiene $20$ diagonales?". El objetivo es **entender de dónde salen**, para reconstruirlas si las olvidas y adaptarlas a figuras raras como las estrellas.

## La receta

1. Para ángulos interiores, parte el polígono en triángulos desde un vértice.
2. Para un polígono regular, empieza por el **exterior**: $360^\circ / n$. El interior es $180^\circ$ menos eso.
3. Para contar diagonales, cuenta desde cada vértice y corrige lo que contaste dos veces.
4. En estrellas, busca triángulos y ángulos exteriores.

## Cómo saber si lo hiciste bien

- Prueba tu fórmula con el cuadrado: interiores $360^\circ$, $2$ diagonales.
- El número de diagonales debe ser entero.
- Un ángulo interior de un convexo está entre $0^\circ$ y $180^\circ$.

## Ejemplo 1: de dónde sale $(n-2) \cdot 180^\circ$

**Problema.** Explica por qué los ángulos interiores de un pentágono convexo suman $540^\circ$.

**Paso 1, partir.** Desde un vértice traza las diagonales a los vértices no vecinos: hay $2$. El pentágono queda partido en $3$ triángulos.

[[M17-pentagono-triangulos]]

**Paso 2, sumar.** Cada triángulo aporta $180^\circ$, y entre todos cubren exactamente los ángulos del pentágono. Total $3 \cdot 180^\circ = 540^\circ$.

**Paso 3, en general.** Con $n$ lados, desde un vértice salen $n - 3$ diagonales que forman $n - 2$ triángulos: $(n - 2) \cdot 180^\circ$.

> **Qué aprender:** partir en triángulos convierte cualquier polígono en algo que ya conoces.

## Ejemplo 2: contar diagonales

**Problema.** ¿Cuántas diagonales tiene un polígono de $12$ lados? ¿Qué polígono tiene $35$ diagonales?

**Paso 1, desde un vértice.** Un vértice no se une consigo ni con sus $2$ vecinos: salen $n - 3$ diagonales.

[[M17-diagonales-vertice]]

**Paso 2, todos los vértices.** $n$ vértices por $n - 3$ da $n(n - 3)$, pero cada diagonal se contó dos veces (una por cada punta). Entonces son $\frac{n(n-3)}{2}$.

**Paso 3, $n = 12$.** $\frac{12 \cdot 9}{2} = 54$.

**Paso 4, al revés.** $\frac{n(n-3)}{2} = 35$ da $n(n - 3) = 70 = 10 \cdot 7$. Así $n = 10$: un decágono.

> **Qué aprender:** al contar parejas, cuenta desde cada punta y divide entre $2$.

## Ejemplo 3: el polígono regular

**Problema.** Cada ángulo interior de un polígono regular mide $156^\circ$. ¿Cuántos lados tiene?

**Paso 1, al exterior.** Cada exterior mide $180^\circ - 156^\circ = 24^\circ$.

[[M17-interior-exterior]]

**Paso 2, la vuelta.** Los exteriores suman $360^\circ$: $n = 360 / 24 = 15$.

**Paso 3, comprobar.** $(15 - 2) \cdot 180 / 15 = 13 \cdot 12 = 156$. ✓

> **Qué aprender:** con polígonos regulares, el exterior $360^\circ / n$ es el camino corto.

## Ejemplo 4: dentro de un paralelogramo

**Problema.** En el paralelogramo $ABCD$, $\angle A = 70^\circ$. La bisectriz de $\angle A$ corta al lado $BC$ en $E$. Halla $\angle AEB$.

[[M17-ej-bisectriz]]

**Paso 1, los ángulos del paralelogramo.** $\angle B = 180^\circ - 70^\circ = 110^\circ$ (vecinos suman $180^\circ$).

**Paso 2, la bisectriz.** $\angle BAE = 35^\circ$.

**Paso 3, el triángulo $ABE$.** $\angle AEB = 180^\circ - 35^\circ - 110^\circ = 35^\circ$.

**Paso 4, lo que sale de regalo.** $ABE$ tiene dos ángulos de $35^\circ$: es isósceles con $AB = BE$.

> **Qué aprender:** bisectriz más paralelas casi siempre produce un triángulo isósceles.

## Ejemplo 5: la estrella de cinco puntas

**Problema.** Dibuja una estrella de cinco puntas uniendo cinco puntos con trazos que saltan uno (como se dibuja sin levantar el lápiz). Prueba que los cinco ángulos de las puntas suman $180^\circ$, aunque la estrella no sea regular.

**Paso 1, nombrar.** Llama a las puntas $A, B, C, D, E$ en orden alrededor; los trazos son $AC, CE, EB, BD, DA$.

**Paso 2, un triángulo y dos exteriores.** Mira el triángulo con vértice en la punta $A$ y base sobre el trazo $BE$. Sus otros dos ángulos son ángulos exteriores de dos triángulos pequeños: uno con las puntas $B$ y $D$, el otro con las puntas $C$ y $E$. Por la regla del ángulo exterior, valen $\angle B + \angle D$ y $\angle C + \angle E$.

[[M17-estrella]]

**Paso 3, sumar.** En ese triángulo: $\angle A + (\angle B + \angle D) + (\angle C + \angle E) = 180^\circ$.

**Paso 4, comprobar con la regular.** En la estrella regular cada punta mide $36^\circ$, y $5 \cdot 36^\circ = 180^\circ$. ✓

> **Qué aprender:** el ángulo exterior junta dos ángulos en uno; así cinco ángulos dispersos caben en un solo triángulo.

## Inténtalo tú

¿Cuánto mide cada ángulo interior de un octógono regular? ¿Cuántas diagonales tiene?

[[M17-octogono]]

<details><summary>Pista</summary>

Exterior $360^\circ / 8$. Diagonales: $\frac{n(n-3)}{2}$ con $n = 8$.

</details>

## Para profundizar

- Apuntes de geometría en [OMA Foros](https://omaforos.com.ar/viewforum.php?f=6).
