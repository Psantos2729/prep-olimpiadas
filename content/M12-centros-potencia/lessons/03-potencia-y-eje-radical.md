# Potencia de un punto y eje radical

Cuando una recta por un punto $P$ corta a una circunferencia, el producto de las dos distancias desde $P$ **no depende de la recta**. Ese número fijo se llama potencia, y con él se prueban igualdades de productos, puntos medios y rectas que concurren.

## Las palabras que vamos a usar

- **Secante:** una recta que corta a la circunferencia en dos puntos. **Tangente:** la toca en uno solo.
  [[M12-secante]]
- **Potencia** de un punto $P$ respecto a la circunferencia de centro $O$ y radio $r$:
$$\operatorname{pot}(P) = OP^2 - r^2.$$
  Es **positiva** si $P$ está fuera, **cero** si está sobre la circunferencia y **negativa** si está dentro.
  [[M12-signo]]
- **Eje radical** de dos circunferencias con centros distintos: todos los puntos que tienen **la misma potencia** respecto a las dos.
- **Concurrentes:** tres o más rectas que pasan por un mismo punto.
- **Distancia en coordenadas:** entre $(x_1, y_1)$ y $(x_2, y_2)$, al cuadrado, es $(x_1 - x_2)^2 + (y_1 - y_2)^2$ (Pitágoras).

**Un ejemplo muy simple.** Circunferencia de centro $O$ y radio $3$; un punto $P$ con $OP = 5$ tiene $\operatorname{pot}(P) = 25 - 9 = 16$. El centro mismo tiene potencia $0 - 9 = -9$.

## El teorema

> Para **cualquier** recta por $P$ que corte a la circunferencia en $X$ e $Y$: $PX \cdot PY = |\operatorname{pot}(P)|$. Si la recta es tangente en $T$: $PT^2 = \operatorname{pot}(P)$.

[[M12-potencia]]

**Por qué el producto es fijo.** Toma dos rectas por $P$ que cortan en $A$, $B$ y en $C$, $D$. Los triángulos $PAC$ y $PDB$ tienen el ángulo en $P$ común (o opuesto por el vértice, si $P$ está dentro) y $\angle PAC = \angle PDB$ por ángulos inscritos. Son semejantes: $\frac{PA}{PD} = \frac{PC}{PB}$, o sea $PA \cdot PB = PC \cdot PD$. Para obtener el valor $|OP^2 - r^2|$, usa la recta que pasa por $O$: corta en puntos a distancias $OP - r$ y $OP + r$ de $P$ (con valor absoluto si $P$ está dentro), y su producto es $|OP^2 - r^2|$.

**Un ejemplo muy simple.** Con $OP = 5$ y $r = 3$: la tangente mide $\sqrt{16} = 4$, y una secante que entra a distancia $2$ sale a distancia $\frac{16}{2} = 8$.

## El eje radical es una recta

Si las circunferencias se cortan en dos puntos, esos puntos tienen potencia $0$ respecto a ambas: el eje radical es la recta por ellos. En general es una **recta perpendicular** a la recta de los centros (ejemplo 2).

[[M12-eje]]

**Un ejemplo muy simple.** Dos circunferencias de radio $5$ con centros $(0, 0)$ y $(6, 0)$ se cortan en $(3, 4)$ y $(3, -4)$. El eje radical es la recta vertical $x = 3$.

## Para qué sirve y cuál es el objetivo

Igualar productos de segmentos sin buscar triángulos semejantes cada vez, y probar que **tres rectas concurren** viéndolas como ejes radicales.

## La receta

1. ¿Hay dos segmentos que se cortan y quieres igualar productos? Busca una circunferencia por sus cuatro extremos.
2. ¿Hay un punto en la recta común de dos circunferencias? Tiene la misma potencia a las dos: sus tangentes miden igual.
3. ¿Tres rectas deben concurrir? Mira si son ejes radicales de tres circunferencias.

## Cómo saber si lo hiciste bien

- Revisa que los dos puntos de cada producto estén **en la misma recta** que $P$ y en la **misma** circunferencia.
- Con números: los productos deben dar igual.

## Ejemplo 1: cuerdas que se cortan

**Problema.** Las cuerdas $AB$ y $CD$ se cortan en $P$, con $AP = 4$, $PB = 6$ y $CP = 3$. Calcula $PD$.

[[M12-ej-cuerdas]]

**Paso 1, el teorema.** Las dos cuerdas pasan por $P$: $PA \cdot PB = PC \cdot PD$.

**Paso 2, sustituir.** $4 \cdot 6 = 3 \cdot PD$, así que $PD = 8$. $\blacksquare$

> **Qué aprender:** el producto es el mismo para **todas** las cuerdas por $P$.

## Ejemplo 2: el eje radical es una recta

**Problema.** Dos circunferencias tienen centros $O_1 = (0, 0)$ y $O_2 = (d, 0)$ con $d \ne 0$, y radios $r_1$, $r_2$. Prueba que los puntos de igual potencia forman la recta $x = \frac{d^2 + r_1^2 - r_2^2}{2d}$.

[[M12-ej-eje-recta]]

**Paso 1, las potencias.** Para $P = (x, y)$: $\operatorname{pot}_1 = x^2 + y^2 - r_1^2$ y $\operatorname{pot}_2 = (x - d)^2 + y^2 - r_2^2$.

**Paso 2, igualar.** $x^2 + y^2 - r_1^2 = x^2 - 2dx + d^2 + y^2 - r_2^2$.

**Paso 3, cancelar.** Se van $x^2$ y $y^2$: $2dx = d^2 + r_1^2 - r_2^2$. Divide entre $2d$. $\blacksquare$

**Comprobación.** Con $d = 6$, $r_1 = r_2 = 5$: $x = \frac{36}{12} = 3$, igual que en el ejemplo muy simple de arriba, donde las dos circunferencias se cortaban en $(3, \pm 4)$ y el eje era $x = 3$. ✓

> **Qué aprender:** la $y$ y los cuadrados se **cancelan**: por eso el eje radical es siempre una recta perpendicular a $O_1O_2$.

## Ejemplo 3: el centro radical

**Problema.** Tres circunferencias se cortan dos a dos. Prueba que las tres cuerdas comunes son concurrentes (o paralelas).

[[M12-ej-centro-radical]]

**Paso 1, nombres.** Llama $\omega_1$, $\omega_2$, $\omega_3$ a las circunferencias. La cuerda común de $\omega_1$ y $\omega_2$ es su eje radical; igual las otras.

**Paso 2, cortar dos.** Si los ejes de $(\omega_1, \omega_2)$ y $(\omega_2, \omega_3)$ se cortan en $P$: $\operatorname{pot}_1(P) = \operatorname{pot}_2(P)$ y $\operatorname{pot}_2(P) = \operatorname{pot}_3(P)$.

**Paso 3, la tercera.** Entonces $\operatorname{pot}_1(P) = \operatorname{pot}_3(P)$: $P$ está en el eje de $(\omega_1, \omega_3)$. Si no se cortan, son paralelas. $\blacksquare$

> **Qué aprender:** para probar que **tres rectas concurren**, intenta verlas como ejes radicales.

## Ejemplo 4: la cuerda común biseca la tangente

**Problema.** Dos circunferencias se cortan en $P$ y $Q$. Una tangente común las toca en $X$ e $Y$. Prueba que la recta $PQ$ pasa por el punto medio de $XY$.

[[M12-ej-tangente-comun]]

**Paso 1, el punto.** Sea $M = PQ \cap XY$.

**Paso 2, eje radical.** $M$ está en la recta $PQ$, que es el eje radical: tiene la misma potencia respecto a las dos.

**Paso 3, tangentes.** Respecto a la primera, $\operatorname{pot}(M) = MX^2$; respecto a la segunda, $MY^2$. Así $MX = MY$. $\blacksquare$

> **Qué aprender:** en el eje radical, las **tangentes** a las dos circunferencias miden lo mismo.

## Ejemplo 5: potencia del ortocentro

**Problema.** Sea $H$ el ortocentro de $ABC$ acutángulo, con alturas $AD$, $BE$, $CF$. Prueba que $AH \cdot HD = BH \cdot HE$.

[[M12-ej-ortocentro]]

**Paso 1, la circunferencia.** $\angle ADB = \angle AEB = 90^\circ$: $D$ y $E$ están en la circunferencia de diámetro $AB$ (Tales).

**Paso 2, dos cuerdas.** $AD$ y $BE$ son cuerdas de esa circunferencia y se cortan en $H$.

**Paso 3, el teorema.** $HA \cdot HD = HB \cdot HE$. $\blacksquare$

> **Qué aprender:** cuando dos segmentos se cortan y quieres igualar productos, **busca una circunferencia** que pase por sus cuatro extremos.

## Inténtalo tú

Desde un punto $P$ se traza una tangente $PT$ de longitud $6$ y una secante que corta a la circunferencia en $A$ y $B$ con $PA = 4$. Calcula $PB$.

<details><summary>Pista</summary>

$PT^2 = PA \cdot PB$: $36 = 4 \cdot PB$.

</details>

## Para profundizar

- Yufei Zhao, [Power of a Point](https://yufeizhao.com/olympiad/power_of_a_point.pdf) (en inglés).
- Apuntes de OMA Foros: [Potencia de un punto](https://omaforos.com.ar/viewtopic.php?t=2641) y [Eje radical](https://omaforos.com.ar/viewtopic.php?t=4100).
