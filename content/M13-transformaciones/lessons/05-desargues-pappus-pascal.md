# Desargues, Pappus y el hexagrama de Pascal

Tres teoremas de geometría proyectiva que solo hablan de rectas y puntos de corte, sin medir nada. Son la herramienta ideal cuando un problema pide probar que tres puntos están alineados o que tres rectas concurren y la figura tiene muchas intersecciones.

## Las palabras que vamos a usar

- **Colineales** y **concurrentes**: como en la lección de Ceva y Menelao.
- **$AB \cap CD$:** el punto donde se cortan la recta $AB$ y la recta $CD$.
- **Triángulos en perspectiva desde un punto:** $ABC$ y $A'B'C'$ con $AA'$, $BB'$, $CC'$ concurrentes.
- **Triángulos en perspectiva desde una recta:** los puntos $AB \cap A'B'$, $BC \cap B'C'$, $CA \cap C'A'$ son colineales.
- **Hexágono inscrito:** seis puntos $A, B, C, D, E, F$ sobre una circunferencia, unidos en ese orden (puede cruzarse a sí mismo). Sus **lados opuestos** son $AB$ y $DE$, $BC$ y $EF$, $CD$ y $FA$.

## Los tres teoremas

1. **Desargues.** Dos triángulos están en perspectiva desde un punto si y solo si están en perspectiva desde una recta.
   [[M13-desargues]]
2. **Pappus.** Si $A, B, C$ están en una recta y $A', B', C'$ en otra, entonces $AB' \cap A'B$, $BC' \cap B'C$ y $CA' \cap C'A$ son colineales.
   [[M13-pappus]]
3. **Pascal (hexagrama místico).** En un hexágono inscrito en una circunferencia, los tres puntos de corte de lados opuestos, $AB \cap DE$, $BC \cap EF$ y $CD \cap FA$, son colineales.
   [[M13-pascal]]

**Un ejemplo muy simple.** Toma un triángulo $ABC$ y el triángulo $A'B'C'$ de sus puntos medios (con $A'$ en $BC$, etc.). Los lados correspondientes son paralelos: $AB \parallel A'B'$. Las rectas $AA'$, $BB'$, $CC'$ son las medianas y concurren. Desargues dice entonces que los tres cortes de lados correspondientes están alineados: aquí son tres "puntos en el infinito" (las rectas paralelas no se cortan) y se dice que están en la "recta del infinito".

## Para qué sirve y cuál es el objetivo

Para colinealidades y concurrencias en figuras con muchas rectas. El objetivo es **encontrar los dos triángulos o el hexágono** adecuados: con la elección correcta, la conclusión del teorema es exactamente lo que piden.

## La receta

1. Marca los tres puntos (o rectas) de la conclusión.
2. Busca cómo escribirlos como cortes de lados de dos triángulos (Desargues), de dos ternas en rectas (Pappus) o de un hexágono en una circunferencia (Pascal).
3. En Pascal, el orden de los seis puntos se puede elegir: prueba órdenes distintos hasta que los cortes coincidan con tus puntos.
4. Verifica la hipótesis del teorema y concluye.

## Cómo saber si lo hiciste bien

- Escribe explícitamente cada uno de los tres puntos como corte de dos rectas del teorema.
- Haz un dibujo grande y con regla: los tres puntos deben verse alineados.
- Revisa que los seis puntos de Pascal están realmente en una circunferencia.

## Ejemplo 1: Desargues en acción

**Problema.** Las rectas $AA'$, $BB'$, $CC'$ concurren en $O$. Sean $P = BC \cap B'C'$, $Q = CA \cap C'A'$, $R = AB \cap A'B'$. ¿Qué sabes de $P$, $Q$, $R$?

[[M13-desargues]]

**Paso 1, identificar.** $ABC$ y $A'B'C'$ están en perspectiva desde $O$.

**Paso 2, Desargues.** Entonces están en perspectiva desde una recta: $P$, $Q$, $R$ son colineales.

> **Qué aprender:** Desargues traduce "tres rectas por un punto" en "tres puntos en una recta".

## Ejemplo 2: Pappus

**Problema.** En la recta $\ell$ están $A, B, C$ y en la recta $m$ están $A', B', C'$. Explica qué tres puntos son colineales según Pappus y dibuja un caso.

[[M13-pappus]]

**Paso 1, los cruces.** Une "en cruz": $AB'$ con $A'B$, $BC'$ con $B'C$, $CA'$ con $C'A$.

**Paso 2, los puntos.** $X = AB' \cap A'B$, $Y = BC' \cap B'C$, $Z = CA' \cap C'A$.

**Paso 3, conclusión.** $X$, $Y$, $Z$ están en una recta (la recta de Pappus).

> **Qué aprender:** Pappus es el caso de Pascal en que la "circunferencia" se degenera en dos rectas.

## Ejemplo 3: Pascal con un orden astuto

**Problema.** $A, B, C, D$ están en una circunferencia. Las tangentes en $A$ y en $C$ se cortan en $T$. Prueba que $T$, $AB \cap CD$ y $AD \cap BC$ son colineales.

[[M13-ej-tangentes-pascal]]

**Paso 1, tangentes como lados.** Una tangente en $A$ se puede ver como el "lado" $AA$ de un hexágono con dos vértices repetidos en $A$.

**Paso 2, el hexágono.** Toma $A, A, B, C, C, D$. Lados: $AA$ (tangente en $A$), $AB$, $BC$, $CC$ (tangente en $C$), $CD$, $DA$.

**Paso 3, lados opuestos.** $AA \cap CC = T$; $AB \cap CD$; $BC \cap DA$.

**Paso 4, Pascal.** Los tres son colineales.

> **Qué aprender:** en Pascal se pueden repetir vértices: el lado entre dos vértices iguales es la tangente.

## Ejemplo 4: Desargues al revés

**Problema.** Los triángulos $ABC$ y $A'B'C'$ tienen lados paralelos: $AB \parallel A'B'$, $BC \parallel B'C'$, $CA \parallel C'A'$, y no son del mismo tamaño. Prueba que $AA'$, $BB'$ y $CC'$ concurren.

[[M13-ej-paralelos]]

**Paso 1, los cortes.** Cada par de lados correspondientes es paralelo, así que los tres "cortes" $AB \cap A'B'$, $BC \cap B'C'$, $CA \cap C'A'$ son puntos en el infinito. Los tres están en la recta del infinito: los triángulos están en perspectiva desde una recta.

**Paso 2, Desargues.** Entonces están en perspectiva desde un punto: $AA'$, $BB'$, $CC'$ concurren (o son paralelas).

**Paso 3, descartar paralelas.** Si las tres fueran paralelas, $A'B'C'$ sería una traslación de $ABC$ y tendría el mismo tamaño. Como no lo tiene, concurren.

**Paso 4, otra mirada.** El punto de concurrencia es el centro de la homotecia que lleva un triángulo al otro (lección de homotecia).

> **Qué aprender:** Desargues vale en las dos direcciones; con la recta del infinito, incluye las homotecias.

## Ejemplo 5: la recta de Pascal del hexágono regular

**Problema.** ¿Qué pasa con Pascal en un hexágono regular $ABCDEF$?

[[M13-ej-hexagono]]

**Paso 1, lados opuestos.** En el hexágono regular, $AB \parallel DE$, $BC \parallel EF$ y $CD \parallel FA$.

**Paso 2, los cortes.** Las parejas paralelas no se cortan: los tres puntos están "en el infinito".

**Paso 3, la lección.** Pascal sigue valiendo si aceptamos la recta del infinito. En un problema concreto, si dos de los tres pares de lados opuestos son paralelos, Pascal dice que el tercero también lo es.

> **Qué aprender:** los casos con paralelas son casos de Pascal con puntos en el infinito.

## Inténtalo tú

Seis puntos $A, B, C, D, E, F$ en una circunferencia. Escribe los tres puntos que Pascal alinea para el orden $A, C, E, B, F, D$.

<details><summary>Pista</summary>

Lados opuestos: el primero con el cuarto, el segundo con el quinto y el tercero con el sexto. Los lados son $AC, CE, EB, BF, FD, DA$.

</details>

## Para profundizar

- Alexander Remorov, [handouts de geometría proyectiva](https://alexanderrem.weebly.com/math-competitions.html) (en inglés).
- Evan Chen, [EGMO](https://web.evanchen.cc/geombook.html), capítulo 9 (en inglés).
