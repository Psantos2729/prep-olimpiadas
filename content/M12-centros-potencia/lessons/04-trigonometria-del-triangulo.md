# Trigonometría del triángulo

A veces perseguir ángulos no alcanza y hace falta calcular. Tres fórmulas, la ley de senos, la ley de cosenos y la del área, convierten cualquier triángulo en cuentas. Con ellas salen también el teorema de Stewart y el de Viviani.

## Las palabras que vamos a usar

- En el triángulo $ABC$: $a = BC$, $b = CA$, $c = AB$ (cada lado se nombra con la letra del vértice opuesto), y $A, B, C$ también nombran a los ángulos.
- **Seno y coseno** de un ángulo agudo $\theta$ en un triángulo rectángulo: $\sin\theta = \frac{\text{opuesto}}{\text{hipotenusa}}$, $\cos\theta = \frac{\text{adyacente}}{\text{hipotenusa}}$. Para ángulos obtusos: $\sin(180^\circ - \theta) = \sin\theta$ y $\cos(180^\circ - \theta) = -\cos\theta$.
  [[M12-seno]]
- **$R$:** el radio de la circunferencia circunscrita. **$r$:** el radio inscrito. **$s$:** el semiperímetro.
- **Ceviana:** segmento de un vértice a un punto del lado opuesto.

## Las fórmulas

1. **Ley de senos:** $\dfrac{a}{\sin A} = \dfrac{b}{\sin B} = \dfrac{c}{\sin C} = 2R$.
   [[M11-senos]]
2. **Ley de cosenos:** $a^2 = b^2 + c^2 - 2bc\cos A$. (Con $A = 90^\circ$ es Pitágoras.)
3. **Área:** $[ABC] = \frac12 bc\sin A = rs = \frac{abc}{4R} = \sqrt{s(s-a)(s-b)(s-c)}$ (Herón).
4. **Stewart:** si $D$ está en $BC$ con $BD = m$, $DC = n$ y $AD = d$, entonces $b^2 m + c^2 n = a(d^2 + mn)$.
   [[M12-stewart]]

**Un ejemplo muy simple.** Triángulo $3, 4, 5$: $\cos C = \frac{9 + 16 - 25}{24} = 0$, así que $C = 90^\circ$ ✓. Área $6$; $R = \frac{3 \cdot 4 \cdot 5}{24} = \frac52$ (la mitad de la hipotenusa) ✓; $r = \frac{6}{6} = 1$.

## Para qué sirve y cuál es el objetivo

Para calcular longitudes y ángulos cuando la figura no tiene ángulos "bonitos", y para convertir una condición geométrica en una ecuación. El objetivo es elegir la fórmula que use los datos que tienes: senos si tienes ángulos y un lado; cosenos si tienes los tres lados o dos lados y el ángulo entre ellos.

## La receta

1. Anota qué datos tienes (lados, ángulos).
2. Dos ángulos y un lado: ley de senos. Tres lados, o dos lados y su ángulo: ley de cosenos.
3. Para una ceviana: Stewart, o ley de cosenos en los dos triángulos con el ángulo común en $D$ (sus cosenos son opuestos).
4. Para $R$ o $r$: fórmulas del área.

## Cómo saber si lo hiciste bien

- Un coseno debe estar entre $-1$ y $1$.
- El lado mayor está frente al ángulo mayor.
- Comprueba con un triángulo conocido (equilátero, $3$-$4$-$5$).

## Ejemplo 1: ley de cosenos

**Problema.** En el triángulo $ABC$, $b = 5$, $c = 8$ y $A = 60^\circ$. Halla $a$.

[[M12-ej-cosenos]]

**Paso 1, la fórmula.** $a^2 = 25 + 64 - 2 \cdot 5 \cdot 8 \cos 60^\circ = 89 - 40 = 49$.

**Paso 2, respuesta.** $a = 7$.

> **Qué aprender:** con dos lados y el ángulo entre ellos, la ley de cosenos da el tercer lado.

## Ejemplo 2: ley de senos y $R$

**Problema.** En un triángulo con $A = 30^\circ$ y $a = 6$, ¿cuánto mide $R$?

[[M12-ej-seno-r]]

**Paso 1, ley de senos.** $\frac{a}{\sin A} = 2R$: $\frac{6}{1/2} = 12 = 2R$.

**Paso 2, respuesta.** $R = 6$.

> **Qué aprender:** un lado y su ángulo opuesto ya determinan el circunradio.

## Ejemplo 3: los radios del $13$-$14$-$15$

**Problema.** Halla $r$ y $R$ del triángulo de lados $13$, $14$, $15$.

[[M12-ej-dos-radios]]

**Paso 1, área.** Herón: $s = 21$ y $\sqrt{21 \cdot 8 \cdot 7 \cdot 6} = 84$.

**Paso 2, $r$.** $84 = r \cdot 21$, $r = 4$.

**Paso 3, $R$.** $84 = \frac{13 \cdot 14 \cdot 15}{4R} = \frac{2730}{4R}$, así que $R = \frac{2730}{336} = \frac{65}{8}$.

> **Qué aprender:** el área conecta los lados con los dos radios.

## Ejemplo 4: la mediana con Stewart

**Problema.** Prueba que la mediana desde $A$ mide $m_a = \frac12\sqrt{2b^2 + 2c^2 - a^2}$.

[[M12-ej-mediana]]

**Paso 1, Stewart.** $D$ es el punto medio: $m = n = \frac a2$, $d = m_a$.

**Paso 2, sustituir.** $b^2 \cdot \frac a2 + c^2 \cdot \frac a2 = a\left(m_a^2 + \frac{a^2}{4}\right)$.

**Paso 3, despejar.** Dividiendo entre $a$: $\frac{b^2 + c^2}{2} = m_a^2 + \frac{a^2}{4}$, así que $m_a^2 = \frac{2b^2 + 2c^2 - a^2}{4}$.

**Paso 4, comprobar.** Triángulo $3$-$4$-$5$, mediana a la hipotenusa: $\frac12\sqrt{18 + 32 - 25} = \frac52$, la mitad de la hipotenusa. ✓

> **Qué aprender:** Stewart da cualquier ceviana; la mediana es el caso más usado.

## Ejemplo 5: el teorema de Viviani

**Problema.** Prueba que en un triángulo equilátero, la suma de las distancias de un punto interior $P$ a los tres lados no depende de $P$.

[[M12-ej-viviani]]

**Paso 1, partir.** Une $P$ con los tres vértices: el triángulo queda partido en tres triángulos con alturas $d_1, d_2, d_3$ (las distancias a los lados) y bases iguales a $\ell$.

**Paso 2, sumar áreas.** $[ABC] = \frac12\ell d_1 + \frac12\ell d_2 + \frac12\ell d_3$.

**Paso 3, despejar.** $d_1 + d_2 + d_3 = \frac{2[ABC]}{\ell}$, que es la altura del equilátero: no depende de $P$.

> **Qué aprender:** partir en triángulos desde un punto y sumar áreas da relaciones entre distancias.

## Inténtalo tú

En el triángulo de lados $5$, $7$, $8$, halla el ángulo opuesto al lado $7$.

<details><summary>Pista</summary>

$49 = 25 + 64 - 80\cos\theta$. Despeja $\cos\theta$.

</details>

## Para profundizar

- Evan Chen, [Euclidean Geometry in Mathematical Olympiads](https://web.evanchen.cc/geombook.html), capítulo de trigonometría (en inglés).
