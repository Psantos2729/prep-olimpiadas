# Los teoremas de Ceva y Menelao

Dos preguntas aparecen todo el tiempo: ¿estas tres rectas pasan por un mismo punto? ¿Estos tres puntos están en una misma recta? Ceva contesta la primera y Menelao la segunda, las dos con un producto de tres razones.

## Las palabras que vamos a usar

- **Concurrentes:** tres o más rectas que pasan por un mismo punto.
  [[M13-concurrentes]]
- **Colineales:** tres o más puntos sobre una misma recta.
  [[M13-colineales]]
- **Ceviana:** segmento de un vértice del triángulo a un punto de la recta del lado opuesto.
  [[M14-ceviana]]
- **Razón $\frac{BD}{DC}$:** el cociente de longitudes. En Menelao conviene usar razones **con signo**: positiva si $D$ está entre $B$ y $C$, negativa si está afuera.

## Los dos teoremas

En el triángulo $ABC$, con $D$ en la recta $BC$, $E$ en la recta $CA$ y $F$ en la recta $AB$:

1. **Ceva.** Con $D, E, F$ sobre los lados, $AD$, $BE$, $CF$ son concurrentes si y solo si
$$\frac{BD}{DC} \cdot \frac{CE}{EA} \cdot \frac{AF}{FB} = 1.$$

[[M13-ceva]]

2. **Menelao.** $D, E, F$ son colineales si y solo si, con razones con signo,
$$\frac{BD}{DC} \cdot \frac{CE}{EA} \cdot \frac{AF}{FB} = -1.$$

[[M13-menelao]]

(Sin signos: el producto de longitudes es $1$, y una recta corta a los tres lados prolongados con un número impar de puntos afuera.)

**Cómo recordar el orden.** Recorre el triángulo $B \to C \to A \to B$: cada razón va de un vértice al punto y del punto al siguiente vértice.

**Un ejemplo muy simple.** Las medianas: $D, E, F$ son puntos medios, cada razón vale $1$ y el producto es $1$. Por Ceva, las tres medianas concurren (en el baricentro).

## Para qué sirve y cuál es el objetivo

Para probar concurrencias y colinealidades sin coordenadas, y para calcular razones en que una recta parte a otra. El objetivo es **escribir las tres razones** con la información que tengas (bisectrices, tangentes, áreas) y ver que el producto da lo que debe.

## La receta

1. Nombra el triángulo y los tres puntos, uno en cada lado (o su prolongación).
2. Escribe cada razón con lo que sabes: teorema de la bisectriz ($\frac{BD}{DC} = \frac{c}{b}$), tangentes iguales, áreas con altura común.
3. Multiplica. Si da $1$ (Ceva) o $-1$ (Menelao), concluye.
4. Para calcular una razón desconocida, despéjala del producto.

## Cómo saber si lo hiciste bien

- Revisa que recorriste los vértices en orden cíclico.
- En Menelao, cuenta cuántos puntos están fuera de su lado: deben ser uno o tres.
- Comprueba con un caso simétrico (equilátero, medianas).

## Ejemplo 1: las bisectrices concurren

**Problema.** Prueba con Ceva que las tres bisectrices de un triángulo concurren.

[[M13-ej-bisectrices]]

**Paso 1, teorema de la bisectriz.** La bisectriz desde $A$ corta a $BC$ en $D$ con $\frac{BD}{DC} = \frac{AB}{AC} = \frac cb$. Igual, $\frac{CE}{EA} = \frac ac$ y $\frac{AF}{FB} = \frac ba$.

**Paso 2, multiplicar.** $\frac cb \cdot \frac ac \cdot \frac ba = 1$.

**Paso 3, conclusión.** Concurren (en el incentro).

> **Qué aprender:** Ceva vuelve una concurrencia en un producto que se cancela.

## Ejemplo 2: el punto de Gergonne

**Problema.** El incírculo toca $BC$, $CA$, $AB$ en $D$, $E$, $F$. Prueba que $AD$, $BE$, $CF$ concurren.

[[M13-ej-gergonne]]

**Paso 1, tangentes iguales.** Desde un punto exterior, las dos tangentes a un círculo miden lo mismo: $BD = BF = x$, $CD = CE = y$, $AE = AF = z$.

**Paso 2, Ceva.** $\frac{BD}{DC} \cdot \frac{CE}{EA} \cdot \frac{AF}{FB} = \frac xy \cdot \frac yz \cdot \frac zx = 1$.

**Paso 3, conclusión.** Concurren.

> **Qué aprender:** tangentes iguales hacen que las razones se cancelen solas.

## Ejemplo 3: calcular una razón con Menelao

**Problema.** En el triángulo $ABC$, $D$ es el punto medio de $BC$ y $E$ está en $CA$ con $CE : EA = 2 : 1$. La recta $DE$ corta a la prolongación de $AB$ en $F$. Halla $\frac{AF}{FB}$.

[[M13-ej-menelao]]

**Paso 1, Menelao sin signos.** $\frac{BD}{DC} \cdot \frac{CE}{EA} \cdot \frac{AF}{FB} = 1$: $1 \cdot 2 \cdot \frac{AF}{FB} = 1$.

**Paso 2, despejar.** $\frac{AF}{FB} = \frac12$.

**Paso 3, dónde está $F$.** Como $D$ y $E$ están dentro de sus lados, $F$ está afuera: $F$ queda más allá de $A$, con $FB = 2 \cdot FA$, es decir $AF = AB$.

> **Qué aprender:** Menelao calcula dónde corta una recta transversal.

## Ejemplo 4: la razón en el baricentro

**Problema.** Prueba que el baricentro $G$ parte cada mediana en razón $2 : 1$.

[[M12-baricentro]]

**Paso 1, el triángulo y la recta.** Toma el triángulo $ABD$ ($D$ punto medio de $BC$) y la recta $CGF$ ($F$ punto medio de $AB$), que corta $AD$ en $G$, $AB$ en $F$ y la prolongación de $BD$ en $C$.

**Paso 2, Menelao en $ABD$.** $\frac{AF}{FB} \cdot \frac{BC}{CD} \cdot \frac{DG}{GA} = 1$: $1 \cdot 2 \cdot \frac{DG}{GA} = 1$.

**Paso 3, conclusión.** $\frac{DG}{GA} = \frac12$, es decir $AG : GD = 2 : 1$.

> **Qué aprender:** elige el triángulo para que la recta que te interesa sea la transversal.

## Ejemplo 5: Ceva con áreas

**Problema.** Explica por qué $\frac{BD}{DC} = \frac{[ABP]}{[ACP]}$ cuando $P$ está en la ceviana $AD$.

[[M13-ej-areas]]

**Paso 1, altura común.** $[ABD]$ y $[ADC]$ comparten la altura desde $A$: están en razón $\frac{BD}{DC}$. Lo mismo $[PBD]$ y $[PDC]$ con la altura desde $P$.

**Paso 2, restar.** $[ABP] = [ABD] - [PBD]$ y $[ACP] = [ADC] - [PDC]$. Si $\frac{X}{Y} = \frac{x}{y} = t$, entonces $\frac{X - x}{Y - y} = t$.

**Paso 3, conclusión.** $\frac{[ABP]}{[ACP]} = \frac{BD}{DC}$. Multiplicando las tres razones de áreas todo se cancela: es una prueba de la ida de Ceva.

> **Qué aprender:** las razones de Ceva son razones de áreas.

## Inténtalo tú

En el triángulo $ABC$, $D$ está en $BC$ con $BD : DC = 3 : 2$ y $E$ en $CA$ con $CE : EA = 1 : 2$. ¿En qué razón $AF : FB$ debe estar $F$ en $AB$ para que $AD$, $BE$, $CF$ concurran?

<details><summary>Pista</summary>

$\frac32 \cdot \frac12 \cdot \frac{AF}{FB} = 1$.

</details>

## Para profundizar

- Evan Chen, [EGMO](https://web.evanchen.cc/geombook.html), capítulo 3 (en inglés).
