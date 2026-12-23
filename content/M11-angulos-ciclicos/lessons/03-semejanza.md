# Semejanza

La semejanza es el puente entre **ángulos** (que se persiguen con circunferencias) y **longitudes** (que es lo que piden muchos problemas). Sabes calcular ángulos; aquí aprendes a convertirlos en igualdades de segmentos.

## Las palabras que vamos a usar

- **Semejantes:** dos triángulos $ABC$ y $A'B'C'$ son semejantes, $\triangle ABC \sim \triangle A'B'C'$, si uno es una **ampliación o reducción** del otro (quizás girada o reflejada). Entonces tienen **los mismos ángulos** y sus lados son **proporcionales**:
$$\frac{A'B'}{AB} = \frac{B'C'}{BC} = \frac{C'A'}{CA} = k,$$
  donde $k$ es la **razón de semejanza**.
- **Correspondencia:** el orden de las letras importa. $\triangle ABC \sim \triangle A'B'C'$ dice que $A$ va con $A'$, $B$ con $B'$, $C$ con $C'$. Los lados que se dividen son los que unen vértices correspondientes.
- **Paralelas:** rectas que nunca se cortan. Una recta que corta a dos paralelas forma con ellas **ángulos correspondientes iguales**.
- **Punto medio** de un segmento: el punto que lo parte en dos mitades iguales. **Mediana:** segmento de un vértice al punto medio del lado opuesto.

**Un ejemplo muy simple.** Un triángulo con lados $3$, $4$, $5$ y otro con lados $6$, $8$, $10$ son semejantes con razón $k = 2$: cada lado se duplicó y los ángulos son los mismos.

[[M11-semejantes]]

## Los criterios: cuándo dos triángulos son semejantes

No hace falta revisar todo; basta **una** de estas:

- **AA:** dos ángulos iguales (el tercero sale igual, porque todo suma $180^\circ$). Es el más usado en olimpiada.
- **LAL:** dos lados proporcionales y el ángulo **entre ellos** igual.
- **LLL:** los tres lados proporcionales.

**Un ejemplo muy simple.** Un triángulo tiene ángulos $40^\circ$ y $75^\circ$; otro tiene $40^\circ$ y $65^\circ$. El tercer ángulo del primero es $65^\circ$: comparten $40^\circ$ y $65^\circ$, son semejantes (AA).

## Tales: paralelas cortan en proporción

Si una recta paralela a $BC$ corta a $AB$ en $D$ y a $AC$ en $E$, entonces $\triangle ADE \sim \triangle ABC$ (los ángulos en $D$ y $B$ son correspondientes, igual en $E$ y $C$, y $A$ es común), y por eso $\frac{AD}{AB} = \frac{AE}{AC} = \frac{DE}{BC}$.

[[M11-tales]]

**Un ejemplo muy simple.** $AB = 9$, $AC = 12$, $BC = 15$ y $AD = 3$. La razón es $\frac39 = \frac13$, así que $AE = 4$ y $DE = 5$.

**Caso famoso, la base media:** si $D$ y $E$ son los puntos medios de $AB$ y $AC$, la razón es $\frac12$: $DE \parallel BC$ y $DE = \frac12 BC$.

[[M11-base-media]]

## Para qué sirve y cuál es el objetivo

Pasar de ángulos iguales a **cocientes de lados iguales**. El objetivo suele ser una igualdad de productos como $PA \cdot PB = PC \cdot PD$, que se obtiene **cruzando** una proporción: $\frac{PA}{PC} = \frac{PD}{PB}$.

## La receta

1. Escribe la igualdad que quieres como proporción. Los cuatro segmentos te dicen **qué dos triángulos** buscar.
2. Prueba que son semejantes, casi siempre por AA (con ángulos inscritos, paralelas o ángulos comunes).
3. Escribe la proporción **respetando la correspondencia** y cruza.

## Cómo saber si lo hiciste bien

- Revisa la correspondencia: los ángulos iguales deben estar en las letras en la misma posición.
- Comprueba con números en un triángulo concreto (el $3, 4, 5$ sirve mucho).

## Ejemplo 1: el teorema de la bisectriz

**Problema.** La bisectriz desde $A$ corta a $BC$ en $D$. Prueba que $\dfrac{BD}{DC} = \dfrac{AB}{AC}$.

[[M11-ej-bisectriz]]

**Paso 1, la idea.** No hay triángulos semejantes a la vista. Creamos unos con una **paralela**.

**Paso 2, la paralela.** Por $C$ traza la paralela a $AD$; corta a la recta $AB$ (prolongada más allá de $A$) en $E$.

**Paso 3, un isósceles.** Llama $\alpha = \angle BAD = \angle DAC$. Por paralelas, $\angle AEC = \angle BAD = \alpha$ (correspondientes) y $\angle ACE = \angle DAC = \alpha$ (alternos). Dos ángulos iguales: $AE = AC$.

**Paso 4, Tales.** En el triángulo $BEC$, $AD \parallel EC$, así que $\frac{BD}{DC} = \frac{BA}{AE}$.

**Paso 5, sustituir.** Con $AE = AC$: $\frac{BD}{DC} = \frac{AB}{AC}$. $\blacksquare$

> **Qué aprender:** una **paralela bien elegida** crea triángulos semejantes y a veces uno isósceles.

## Ejemplo 2: la altura en el triángulo rectángulo

**Problema.** En el triángulo $ABC$ con ángulo recto en $C$, la altura $CD$ parte la hipotenusa en $AD = p$ y $DB = q$. Prueba que $CD^2 = pq$.

[[M11-ej-altura-recta]]

**Paso 1, la meta como proporción.** $CD^2 = pq$ es $\frac{AD}{CD} = \frac{CD}{DB}$. Buscamos $\triangle ADC \sim \triangle CDB$.

**Paso 2, ángulos.** Los dos tienen un ángulo recto en $D$. Además, en $ADC$: $\angle ACD = 90^\circ - \angle A$. Y en $ABC$: $\angle B = 90^\circ - \angle A$. Así $\angle ACD = \angle B$.

**Paso 3, AA con correspondencia.** $D \to D$ (rectos), $C \to B$ (ángulo $90^\circ - A$), $A \to C$. Es decir $\triangle ADC \sim \triangle CDB$.

**Paso 4, proporción.** $\frac{AD}{CD} = \frac{DC}{DB}$; cruzando, $CD^2 = pq$. $\blacksquare$

**Comprobación.** En el $3, 4, 5$: $p = \frac95$, $q = \frac{16}5$, $CD = \frac{3 \cdot 4}{5} = \frac{12}5$, y $\frac{144}{25} = \frac{9 \cdot 16}{25}$. ✓

> **Qué aprender:** la altura a la hipotenusa parte el triángulo en **dos copias del original**. También sale $AC^2 = p(p + q)$.

## Ejemplo 3: la tangente al cuadrado

**Problema.** Desde un punto $P$ fuera de una circunferencia se traza la tangente $PT$ y una secante que la corta en $A$ y $B$ ($A$ más cerca de $P$). Prueba que $PT^2 = PA \cdot PB$.

[[M11-ej-tangente-cuadrado]]

**Paso 1, la proporción.** Queremos $\frac{PT}{PA} = \frac{PB}{PT}$: triángulos $PTA$ y $PBT$.

**Paso 2, dos ángulos.** El ángulo en $P$ es común. Y por tangente y cuerda (lección 1), $\angle PTA = \angle PBT$: los dos valen la mitad del arco $TA$.

**Paso 3, AA.** $\triangle PTA \sim \triangle PBT$ con $P \to P$, $T \to B$, $A \to T$. Así $\frac{PT}{PB} = \frac{PA}{PT}$; cruzando, $PT^2 = PA \cdot PB$. $\blacksquare$

> **Qué aprender:** este es el caso particular de la **potencia de un punto**, que verás en el próximo módulo.

## Ejemplo 4: el teorema de Ptolomeo

**Problema.** Si $ABCD$ es cíclico, prueba que $AC \cdot BD = AB \cdot CD + AD \cdot BC$.

[[M11-ej-ptolomeo]]

**Paso 1, la estrategia.** Para una **suma** de productos, parte la diagonal $AC$ en dos trozos $AK + KC$ y consigue cada producto con una semejanza.

**Paso 2, elegir $K$.** Toma $K$ en $AC$ con $\angle ABK = \angle DBC$.

**Paso 3, primera semejanza.** $\angle BAK = \angle BAC = \angle BDC$ (abarcan el arco $BC$). Con $\angle ABK = \angle DBC$: $\triangle ABK \sim \triangle DBC$. Así $\frac{AK}{DC} = \frac{AB}{DB}$, o sea $AK \cdot BD = AB \cdot CD$.

**Paso 4, segunda semejanza.** Sumando $\angle KBD$ a los dos lados de $\angle ABK = \angle DBC$ sale $\angle ABD = \angle KBC$. Además $\angle BCK = \angle BCA = \angle BDA$ (arco $AB$). Así $\triangle KBC \sim \triangle ABD$ y $\frac{KC}{AD} = \frac{BC}{BD}$: $KC \cdot BD = AD \cdot BC$.

**Paso 5, sumar.** $(AK + KC) \cdot BD = AB \cdot CD + AD \cdot BC$, y $AK + KC = AC$. $\blacksquare$

**Comprobación.** En un rectángulo de lados $3$ y $4$ (diagonales $5$): $5 \cdot 5 = 3 \cdot 3 + 4 \cdot 4$. ✓

> **Qué aprender:** para probar una **suma** de productos, parte un segmento en dos y obtén cada producto con una semejanza.

## Ejemplo 5: el baricentro

**Problema.** Prueba que dos medianas de un triángulo se cortan en un punto que divide a cada una en razón $2 : 1$, y que la tercera pasa por el mismo punto.

[[M11-medianas]]

**Paso 1, nombres.** $M$ y $N$ puntos medios de $BC$ y $CA$; $G = AM \cap BN$.

**Paso 2, base media.** $MN \parallel AB$ y $MN = \frac12 AB$.

**Paso 3, semejanza.** Por las paralelas, $\angle GMN = \angle GAB$ y $\angle GNM = \angle GBA$ (alternos). $\triangle GMN \sim \triangle GAB$ con razón $\frac12$, así que $GM = \frac12 GA$: $AG = 2GM$.

**Paso 4, la tercera.** Con la mediana desde $C$ y la de $A$ sale, igual, un punto de $AM$ con $AG = 2GM$. Solo hay un punto así: es $G$. $\blacksquare$

> **Qué aprender:** la **base media** da semejanza de razón $\frac12$. Es una homotecia de centro $G$ y razón $-\frac12$ (lo verás en el módulo de transformaciones).

## Inténtalo tú

En el triángulo con $AB = 8$, $AC = 6$ y $BC = 10$, la bisectriz desde $A$ corta a $BC$ en $D$. Calcula $BD$ y $DC$.

[[M11-try-bisectriz]]

<details><summary>Pista</summary>

Por el ejemplo 1, $\frac{BD}{DC} = \frac86 = \frac43$. Escribe $BD = 4t$, $DC = 3t$ y usa $BD + DC = 10$. Debe salir $BD = \frac{40}{7}$.

</details>

## Para profundizar

- Yufei Zhao, [Similarity](https://yufeizhao.com/olympiad/similarity.pdf) (en inglés).
- Evan Chen, [Constructions](https://web.evanchen.cc/handouts/Constructions/Constructions.pdf): cómo dibujar bien las figuras (en inglés).
