# Ortocentro, recta de Euler y circunferencia de nueve puntos

Un triángulo tiene varios "centros" y, sorprendentemente, están relacionados entre sí. En esta lección vemos los dos hechos más famosos y aprendemos a probarlos con dibujo y con vectores.

## Las palabras que vamos a usar

- **Circuncentro** $O$: centro de la circunferencia por $A$, $B$, $C$ (radio $R$). **Baricentro** $G$: corte de las medianas; divide cada una en razón $2 : 1$ desde el vértice. **Ortocentro** $H$: corte de las alturas.
  [[M12-circuncentro]] [[M12-baricentro]] [[M11-ortocentro]]
- **Antípoda** de $A$: el punto $A'$ de la circunferencia con $AA'$ diámetro.
  [[M12-antipoda]]
- **Paralelogramo:** cuadrilátero con lados opuestos paralelos. Sus **diagonales se cortan en su punto medio**.
  [[M17-paralelogramo-reglas]]
- **Base media:** el segmento que une los puntos medios de dos lados es paralelo al tercero y mide la mitad.
  [[M11-base-media]]
- **Mediana a la hipotenusa:** en un triángulo rectángulo, el punto medio de la hipotenusa está a la misma distancia de los tres vértices (es el centro de la circunferencia de Tales), así que esa mediana mide la mitad de la hipotenusa.
  [[M12-mediana-hipotenusa]]
- **Trapecio isósceles:** dos lados paralelos y los otros dos iguales. Siempre es **cíclico**.
  [[M12-trapecio-isosceles]]

**Un ejemplo muy simple.** En el triángulo rectángulo con catetos $6$ y $8$, la hipotenusa mide $10$ y la mediana a ella mide $5$.

## Los dos teoremas

- **Recta de Euler:** $O$, $G$, $H$ están alineados y $HG = 2\,GO$.
  [[M12-euler]]
- **Circunferencia de los nueve puntos:** pasa por los puntos medios de los lados, los pies de las alturas y los puntos medios de $AH$, $BH$, $CH$. Su centro es el punto medio de $OH$ y su radio es $\frac R2$.
  [[M12-nueve]]

**Un ejemplo muy simple.** En el equilátero, $O$, $G$ y $H$ son el mismo punto, así que la recta de Euler "colapsa"; los pies de las alturas coinciden con los puntos medios.

## Vectores en dos minutos

Un **vector** $\vec A$ es la flecha del origen al punto $A$; en coordenadas, $\vec A = (x, y)$. Se suman coordenada a coordenada. El **producto escalar** es $(x_1, y_1) \cdot (x_2, y_2) = x_1 x_2 + y_1 y_2$. Dos hechos:

- $\vec u \cdot \vec v = 0$ exactamente cuando las flechas son **perpendiculares**.
- $\vec u \cdot \vec u = |\vec u|^2$, el largo al cuadrado. Así, la distancia al cuadrado entre $A$ y $B$ es $|\vec A - \vec B|^2$.

**Un ejemplo muy simple.** $(3, 4) \cdot (-4, 3) = -12 + 12 = 0$: perpendiculares. Y $(3, 4) \cdot (3, 4) = 25 = 5^2$.

[[M12-vector]]

## Para qué sirve y cuál es el objetivo

Relacionar $H$ con $O$ y con los puntos medios. El objetivo suele ser una igualdad de longitudes, un paralelismo o una alineación.

## La receta

1. Dibuja el antípoda $A'$: casi todo lo que une $H$ con $O$ pasa por él.
2. Busca paralelogramos y bases medias.
3. Si el dibujo se complica, pon el origen en $O$ y usa vectores: todos los vértices tienen largo $R$.

## Cómo saber si lo hiciste bien

- Mide en un dibujo grande: $HG$ debe ser el doble de $GO$.
- Prueba con un triángulo rectángulo: ahí $H$ es el vértice del ángulo recto y $O$ el punto medio de la hipotenusa.

## Ejemplo 1: $AH = 2\,OM$

**Problema.** Sea $M$ el punto medio de $BC$. Prueba que $AH = 2\,OM$.

[[M12-ej-ah2om]]

**Paso 1, el antípoda.** Sea $A'$ el antípoda de $A$. Por Tales, $\angle ABA' = 90^\circ$ y $\angle ACA' = 90^\circ$: $A'B \perp AB$ y $A'C \perp AC$.

**Paso 2, paralelas.** $CH$ es altura: $CH \perp AB$. Dos rectas perpendiculares a $AB$ son paralelas: $A'B \parallel CH$. Igual $A'C \parallel BH$.

**Paso 3, paralelogramo.** $BHCA'$ tiene lados opuestos paralelos. Sus diagonales $BC$ y $HA'$ se cortan en su punto medio, que es $M$.

**Paso 4, base media.** En el triángulo $AHA'$, $O$ es el punto medio de $AA'$ y $M$ el de $HA'$. Así $OM = \frac{AH}{2}$. $\blacksquare$

> **Qué aprender:** el **antípoda** de $A$ y el paralelogramo $BHCA'$ son la llave de casi todo lo que relaciona $H$ con $O$.

## Ejemplo 2: la recta de Euler

**Problema.** Prueba que $O$, $G$, $H$ están alineados y que $HG = 2\,GO$.

[[M12-ej-euler]]

**Paso 1, paralelas.** $AH \perp BC$ (altura) y $OM \perp BC$ ($O$ está en la mediatriz de $BC$). Así $AH \parallel OM$, y por el ejemplo 1 $AH = 2\,OM$.

**Paso 2, un punto auxiliar.** Sea $G' = AM \cap OH$.

**Paso 3, semejanza.** Por las paralelas, $\triangle G'AH \sim \triangle G'MO$ (ángulos alternos y opuestos por el vértice), con razón $\frac{AH}{OM} = 2$. Así $AG' = 2\,G'M$ y $HG' = 2\,G'O$.

**Paso 4, identificarlo.** El único punto de la mediana $AM$ con $AG' = 2\,G'M$ es el baricentro: $G' = G$. $\blacksquare$

> **Qué aprender:** la homotecia de centro $G$ y razón $-\frac12$ manda $A \mapsto M$ y $H \mapsto O$ (la verás en el módulo de transformaciones).

## Ejemplo 3: con vectores

**Problema.** Pon el origen en $O$. Prueba que $\vec H = \vec A + \vec B + \vec C$.

[[M12-ej-suma-vectores]]

**Paso 1, el candidato.** Sea $P = \vec A + \vec B + \vec C$. Queremos ver que $P$ está en las tres alturas.

**Paso 2, la altura desde $A$.** La flecha de $A$ a $P$ es $P - \vec A = \vec B + \vec C$; el lado $BC$ va en dirección $\vec B - \vec C$. Su producto escalar:
$$(\vec B + \vec C)\cdot(\vec B - \vec C) = |\vec B|^2 - |\vec C|^2 = R^2 - R^2 = 0.$$
Así $AP \perp BC$: $P$ está en la altura desde $A$.

**Paso 3, las otras.** El mismo cálculo con $B$ y con $C$. $P$ está en las tres alturas: $P = H$. $\blacksquare$

> **Qué aprender:** con el circuncentro de origen, todos los vértices tienen **el mismo largo** $R$, y eso simplifica los productos escalares.

## Ejemplo 4: los nueve puntos

**Problema.** Prueba que los puntos medios $M_a$, $M_b$, $M_c$ de $BC$, $CA$, $AB$ y el pie $D$ de la altura desde $A$ están en una circunferencia.

[[M12-ej-nueve]]

**Paso 1, un trapecio.** Base media: $M_bM_c \parallel BC$, y $D$, $M_a$ están en $BC$. Así $M_cM_bM_aD$ tiene dos lados paralelos (si $D = M_a$ no hay nada que probar).

**Paso 2, un lado no paralelo.** $ABD$ es rectángulo en $D$ y $M_c$ es el punto medio de su hipotenusa $AB$: $M_cD = \frac{AB}{2}$.

**Paso 3, el otro.** Base media en $ABC$: $M_aM_b = \frac{AB}{2}$.

**Paso 4, conclusión.** Los lados no paralelos son iguales: trapecio isósceles, y por tanto cíclico. $\blacksquare$

> **Qué aprender:** la mediana a la hipotenusa mide la mitad de la hipotenusa. Con eso aparecen **trapecios isósceles**.

## Ejemplo 5: la distancia $OH$

**Problema.** Prueba que $OH^2 = 9R^2 - (a^2 + b^2 + c^2)$.

[[M12-ej-distancia-oh]]

**Paso 1, expandir.** Con el origen en $O$:
$$OH^2 = |\vec A + \vec B + \vec C|^2 = |\vec A|^2 + |\vec B|^2 + |\vec C|^2 + 2(\vec A\cdot\vec B + \vec B\cdot\vec C + \vec C\cdot\vec A) = 3R^2 + 2(\ldots).$$

**Paso 2, cada producto con un lado.** $c^2 = |\vec A - \vec B|^2 = R^2 + R^2 - 2\vec A\cdot\vec B$, así que $2\vec A\cdot\vec B = 2R^2 - c^2$. Igual con los otros dos.

**Paso 3, sustituir.** $OH^2 = 3R^2 + (2R^2 - c^2) + (2R^2 - a^2) + (2R^2 - b^2) = 9R^2 - (a^2 + b^2 + c^2)$. $\blacksquare$

> **Qué aprender:** con vectores, las **distancias al cuadrado** se vuelven productos escalares y salen fórmulas sin dibujar nada.

## Inténtalo tú

Prueba que el punto medio $N$ del segmento $OH$ está a la misma distancia de $M_a$ y del punto medio de $AH$.

<details><summary>Pista</summary>

Con el origen en $O$: $\vec N = \frac{\vec A + \vec B + \vec C}{2}$, $\vec M_a = \frac{\vec B + \vec C}{2}$, y el punto medio de $AH$ es $\frac{2\vec A + \vec B + \vec C}{2}$. Calcula las dos diferencias: las dos miden $\frac{|\vec A|}{2} = \frac R2$.

</details>

## Para profundizar

- Yufei Zhao, [Lemmas in Olympiad Geometry](https://yufeizhao.com/olympiad/geolemmas.pdf) (en inglés).
- Apunte de OMA Foros: [AH = 2OM](https://omaforos.com.ar/viewtopic.php?t=1842) y [Circunferencia de los nueve puntos](https://omaforos.com.ar/viewtopic.php?t=1626).
