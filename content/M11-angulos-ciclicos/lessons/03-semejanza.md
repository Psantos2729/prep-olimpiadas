# Semejanza

Dos triángulos son **semejantes** si tienen los mismos ángulos; entonces sus lados son proporcionales. Criterios: dos ángulos iguales (AA), dos lados proporcionales con el ángulo entre ellos igual (LAL), o los tres lados proporcionales (LLL).

La semejanza es el puente entre **ángulos** (que se persiguen con circunferencias) y **longitudes** (que es lo que piden muchos problemas).

## Ejemplo 1: el teorema de la bisectriz

**Problema.** La bisectriz desde $A$ corta a $BC$ en $D$. Prueba que $\dfrac{BD}{DC} = \dfrac{AB}{AC}$.

**Solución.** Por $C$ traza la paralela a $AD$, que corta a la recta $AB$ en $E$. Entonces $\angle AEC = \angle BAD = \angle DAC = \angle ACE$, así que $AE = AC$. Por Tales (triángulos $BAD$ y $BEC$ semejantes), $\frac{BD}{DC} = \frac{BA}{AE} = \frac{AB}{AC}$. $\blacksquare$

> **Qué aprender:** una **paralela bien elegida** crea triángulos semejantes y a veces uno isósceles.

## Ejemplo 2: la altura en el triángulo rectángulo

**Problema.** En el triángulo rectángulo $ABC$ con ángulo recto en $C$, la altura $CD$ parte la hipotenusa en $AD = p$ y $DB = q$. Prueba que $CD^2 = pq$.

**Solución.** $\angle ACD = 90^\circ - \angle A = \angle B$, así que los triángulos $ADC$ y $CDB$ son semejantes (AA). Entonces $\frac{AD}{CD} = \frac{CD}{DB}$, es decir $CD^2 = pq$. $\blacksquare$

> **Qué aprender:** la altura a la hipotenusa parte el triángulo en **dos copias del original**. También sale $AC^2 = p(p + q)$.

## Ejemplo 3: el teorema de Ptolomeo

**Problema.** Si $ABCD$ es cíclico, prueba que $AC \cdot BD = AB \cdot CD + AD \cdot BC$.

**Solución.** Toma $K$ en $AC$ con $\angle ABK = \angle DBC$. Como $\angle BAK = \angle BAC = \angle BDC$, los triángulos $ABK$ y $DBC$ son semejantes: $AK \cdot BD = AB \cdot CD$. También $\angle KBC = \angle ABD$ y $\angle BCK = \angle BCA = \angle BDA$, así que $KBC$ y $ABD$ son semejantes: $KC \cdot BD = AD \cdot BC$. Sumando, $AC \cdot BD = AB \cdot CD + AD \cdot BC$. $\blacksquare$

> **Qué aprender:** para probar una **suma** de productos, parte un segmento en dos y obtén cada producto con una semejanza.

## Ejemplo 4: la tangente al cuadrado

**Problema.** Desde un punto $P$ fuera de una circunferencia se traza la tangente $PT$ y una secante que la corta en $A$ y $B$. Prueba que $PT^2 = PA \cdot PB$.

**Solución.** Por el ángulo semiinscrito, $\angle PTA = \angle PBT$. Con el ángulo común en $P$, los triángulos $PTA$ y $PBT$ son semejantes, así que $\frac{PT}{PA} = \frac{PB}{PT}$. $\blacksquare$

> **Qué aprender:** este es el caso particular de la **potencia de un punto**, que verás en el próximo módulo.

## Ejemplo 5: el baricentro

**Problema.** Prueba que las medianas de un triángulo se cortan en un punto que las divide en razón $2 : 1$.

**Solución.** Sean $M$ y $N$ los puntos medios de $BC$ y $CA$, y $G = AM \cap BN$. $MN$ es paralela a $AB$ y mide la mitad (base media), así que los triángulos $GMN$ y $GAB$ son semejantes con razón $\frac12$: $AG = 2GM$. La tercera mediana también corta a $AM$ en el punto que la divide $2 : 1$, que es el mismo $G$. $\blacksquare$

> **Qué aprender:** la **base media** da semejanza de razón $\frac12$. Es una homotecia de centro $G$ y razón $-\frac12$.

## Inténtalo tú

En el triángulo con $AB = 8$, $AC = 6$ y $BC = 10$, la bisectriz desde $A$ corta a $BC$ en $D$. Calcula $BD$ y $DC$.

<details><summary>Pista</summary>

$\frac{BD}{DC} = \frac86$ y $BD + DC = 10$. Debe salir $BD = \frac{40}{7}$.

</details>

## Para profundizar

- Yufei Zhao, [Similarity](https://yufeizhao.com/olympiad/similarity.pdf) (en inglés).
- Evan Chen, [Constructions](https://web.evanchen.cc/handouts/Constructions/Constructions.pdf): cómo dibujar bien las figuras (en inglés).
