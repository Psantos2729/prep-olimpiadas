# Geometría con complejos

El plan B para un problema de geometría: poner los puntos como números complejos y **calcular**. Funciona mejor cuando hay **una circunferencia principal**: se toma como la circunferencia de radio $1$ centrada en $0$ (la **circunferencia unitaria**).

## Las palabras que vamos a usar

- **Punto = complejo.** Escribimos cada punto con minúscula: el punto $A$ es el complejo $a$. El vector de $B$ a $A$ es $a - b$.
- **El truco de la circunferencia unitaria:** si $|a| = 1$, entonces $a\bar a = |a|^2 = 1$, así que $\bar a = \frac1a$. Conjugar un punto de la circunferencia es **invertirlo**.
  [[M14-unitaria]]
- **Conjugar respeta las operaciones:** $\overline{z + w} = \bar z + \bar w$, $\overline{zw} = \bar z\,\bar w$, $\overline{z / w} = \bar z / \bar w$.
- **Real:** $z$ es real si $\bar z = z$. **Imaginario puro:** $\bar z = -z$.

**Un ejemplo muy simple.** $a = i$ está en la circunferencia unitaria: $\bar a = -i$ y $\frac1i = \frac{i}{i^2} = -i$. ✓

## El kit básico (con $|a| = |b| = |c| = 1$)

- **Centros:** circuncentro $0$, baricentro $\frac{a+b+c}{3}$, ortocentro $h = a + b + c$ (ejemplo 1).
- **Alineados:** $z$, $w$, $u$ están alineados si y solo si $\frac{z - u}{w - u}$ es **real**. Por qué: el cociente de dos vectores tiene como argumento el ángulo entre ellos, y es real cuando ese ángulo es $0^\circ$ o $180^\circ$.
  [[M14-alineados]]
- **Perpendiculares:** $zw \perp uv$ si y solo si $\frac{z - w}{u - v}$ es **imaginario puro** (ángulo de $\pm 90^\circ$).
- **Restar en la circunferencia:** $\overline{a - b} = \frac1a - \frac1b = \frac{b - a}{ab}$.
- **Pie de la perpendicular** desde $p$ a la cuerda $ab$: $\frac12\left(a + b + p - ab\,\bar p\right)$. (Se obtiene resolviendo las dos condiciones "está en la recta $ab$" y "$p$ menos el pie es perpendicular a $ab$".)
  [[M14-pie]]

**Un ejemplo muy simple.** ¿Están alineados $0$, $1 + i$ y $3 + 3i$? $\frac{3 + 3i}{1 + i} = 3$, real: sí. ¿Es $1 + i$ perpendicular a $1 - i$ (como vectores desde $0$)? $\frac{1 + i}{1 - i} = \frac{(1+i)^2}{2} = i$, imaginario puro: sí.

## Para qué sirve y cuál es el objetivo

Cambiar ingenio por cuentas cuando no ves una solución sintética. El objetivo es convertir lo pedido (alineación, perpendicularidad, distancia) en "esta expresión es real" o "es imaginaria pura" y comprobarlo.

## La receta

1. Pon la circunferencia principal como la unitaria: sus puntos cumplen $\bar a = \frac1a$.
2. Escribe cada punto pedido con fórmulas del kit.
3. Forma el cociente que corresponde, conjúgalo con $\bar a = \frac1a$ y compara.

## Cómo saber si lo hiciste bien

- Prueba con un triángulo concreto, como $1$, $i$, $-1$.
- Cada expresión debe ser **simétrica** cuando el problema lo es (intercambiar $b$ y $c$ no debería romperla).

## Ejemplo 1: la recta de Euler, en una línea

**Problema.** Con la circunscrita como unitaria, prueba que $h = a + b + c$ es el ortocentro y que $O$, $G$, $H$ están alineados.

[[M12-euler]]

**Paso 1, la altura desde $A$.** $h - a = b + c$, y el lado es $b - c$. Hay que ver que $\frac{b + c}{b - c}$ es imaginario puro.

**Paso 2, conjugar.** $\overline{\left(\frac{b + c}{b - c}\right)} = \frac{\frac1b + \frac1c}{\frac1b - \frac1c}$. Multiplica arriba y abajo por $bc$: $\frac{c + b}{c - b} = -\frac{b + c}{b - c}$. Imaginario puro: $AH \perp BC$.

**Paso 3, las otras.** Igual con los otros lados: $h$ está en las tres alturas.

**Paso 4, alineados.** $g = \frac h3$ y $o = 0$: los tres están en la recta por $0$ y $h$. $\blacksquare$

> **Qué aprender:** el truco $\bar a = \frac1a$ convierte cada comprobación en álgebra con fracciones.

## Ejemplo 2: el reflejo del ortocentro

**Problema.** Prueba que el reflejo de $H$ respecto a la recta $BC$ está en la circunferencia circunscrita.

[[M11-ej-reflejo-h]]

**Paso 1, reflejar.** El reflejo de $p$ es "ir al pie y avanzar lo mismo": $2 \cdot \text{pie} - p = b + c - bc\,\bar p$.

**Paso 2, $\bar h$.** $\bar h = \bar a + \bar b + \bar c = \frac1a + \frac1b + \frac1c$.

**Paso 3, sustituir.** $b + c - bc\left(\frac1a + \frac1b + \frac1c\right) = b + c - \frac{bc}{a} - c - b = -\frac{bc}{a}$.

**Paso 4, módulo.** $\left|-\frac{bc}{a}\right| = \frac{1 \cdot 1}{1} = 1$: está en la circunferencia. $\blacksquare$

> **Qué aprender:** $-\frac{bc}{a}$ es el segundo corte de la altura desde $A$ con la circunscrita. Aprende a reconocer estas expresiones.

## Ejemplo 3: cuerdas perpendiculares

**Problema.** Si $a$, $b$, $c$, $d$ están en la circunferencia unitaria, prueba que $AB \perp CD$ si y solo si $ab + cd = 0$.

[[M14-ej-perpendiculares]]

**Paso 1, el cociente.** $AB \perp CD$ si y solo si $q = \frac{a - b}{c - d}$ es imaginario puro.

**Paso 2, conjugar.** Con la regla de restar: $\bar q = \frac{(b - a)/(ab)}{(d - c)/(cd)} = \frac{cd}{ab} \cdot \frac{a - b}{c - d} = \frac{cd}{ab}\,q$.

**Paso 3, comparar.** $q$ es imaginario puro si y solo si $\bar q = -q$, o sea $\frac{cd}{ab} = -1$: $ab + cd = 0$. $\blacksquare$

> **Qué aprender:** del mismo modo, $AB \parallel CD$ si y solo si $ab = cd$.

## Ejemplo 4: la recta de Simson

**Problema.** Sea $P$ un punto de la circunscrita de $ABC$. Prueba que los pies de las perpendiculares desde $P$ a $BC$, $CA$ y $AB$ están alineados.

[[M14-ej-simson]]

**Paso 1, los pies.** Con $\bar p = \frac1p$: el pie sobre $BC$ es $x = \frac12\left(b + c + p - \frac{bc}{p}\right)$; sobre $CA$, $y = \frac12\left(c + a + p - \frac{ca}{p}\right)$; sobre $AB$, $z = \frac12\left(a + b + p - \frac{ab}{p}\right)$.

**Paso 2, diferencias.** $2(x - y) = b - a - \frac{c(b - a)}{p} = \frac{(b - a)(p - c)}{p}$. Igual, $2(x - z) = \frac{(c - a)(p - b)}{p}$.

**Paso 3, el cociente.** $\frac{x - y}{x - z} = \frac{(b - a)(p - c)}{(c - a)(p - b)}$. Hay que ver que es real.

**Paso 4, conjugar.** Cada factor $u - v$ pasa a $\frac{v - u}{uv}$:
$$\frac{\frac{a - b}{ab}\cdot\frac{c - p}{cp}}{\frac{a - c}{ac}\cdot\frac{b - p}{bp}} = \frac{(a - b)(c - p)}{(a - c)(b - p)} \cdot \frac{ac \cdot bp}{ab \cdot cp} = \frac{(b - a)(p - c)}{(c - a)(p - b)}.$$
Es el mismo número: es real, y los tres pies están alineados. $\blacksquare$

> **Qué aprender:** la regla "$\overline{u - v} = \frac{v - u}{uv}$" para puntos de la circunferencia unitaria hace que estas cuentas cierren solas.

## Ejemplo 5: raíces en una circunferencia

**Problema** (guía de complejos de Jóvenes Talento). Sean $a$, $b$, $c$, $d$ complejos no nulos con $ad - bc \ne 0$ y $|a| \ne |c|$. Prueba que todas las raíces de $(az + b)^n + (cz + d)^n = 0$ están en una circunferencia y halla su radio.

**Paso 1, módulos.** Si $z$ es raíz, $\left(\frac{az + b}{cz + d}\right)^n = -1$, que tiene módulo $1$. Así $|az + b| = |cz + d|$.

**Paso 2, distancias.** Con $p = -\frac ba$ y $q = -\frac dc$: $|a|\,|z - p| = |c|\,|z - q|$, o sea $|z - p| = k\,|z - q|$ con $k = \frac{|c|}{|a|} \ne 1$.

**Paso 3, Apolonio.** Los puntos cuya distancia a $p$ es $k$ veces la distancia a $q$ forman una circunferencia. Su diámetro está en la recta $pq$, entre los dos puntos de esa recta que cumplen la razón: $z_1 = \frac{p + kq}{1 + k}$ y $z_2 = \frac{p - kq}{1 - k}$. *Ejemplo:* $p = 0$, $q = 3$, $k = 2$ da $z_1 = 2$, $z_2 = 6$: centro $4$, radio $2$.

[[M14-ej-apolonio]]

**Paso 4, el radio.** $z_1 - z_2 = \frac{(p + kq)(1 - k) - (p - kq)(1 + k)}{1 - k^2} = \frac{2k(q - p)}{1 - k^2}$. La mitad: $\frac{k\,|p - q|}{|1 - k^2|}$.

**Paso 5, sustituir.** $|p - q| = \frac{|ad - bc|}{|a|\,|c|}$ y $k = \frac{|c|}{|a|}$:
$$\frac{|ad - bc|}{\big|\,|a|^2 - |c|^2\,\big|}. \;\blacksquare$$

> **Qué aprender:** "módulos iguales" es mediatriz; "módulos en razón fija" es circunferencia de Apolonio. Si $|a| = |c|$, las raíces están en una recta.

## Inténtalo tú

Los vértices de un triángulo son $1$, $i$ y $-1$. ¿Cuál es su ortocentro?

<details><summary>Pista</summary>

Los tres están en la circunferencia unitaria, así que $h = a + b + c$. Comprueba que tiene sentido mirando el ángulo en $i$.

</details>

## Para profundizar

- Evan Chen, [Bashing Geometry with Complex Numbers](https://web.evanchen.cc/handouts/cmplx/en-cmplx.pdf) (en inglés).
- Evan Chen, [EGMO](https://web.evanchen.cc/geombook.html), capítulo 6 (en inglés).
