# La fórmula de De Moivre

Si multiplicar complejos es sumar ángulos, elevar a la potencia $n$ es multiplicar el ángulo por $n$. Esa idea, la fórmula de De Moivre, calcula potencias enormes en una línea, da las fórmulas del ángulo triple y quíntuple, y resuelve ecuaciones como $z^n = a$.

## Las palabras que vamos a usar

- **Forma polar:** $z = r(\cos\theta + i\sin\theta) = re^{i\theta}$, con $r = |z|$ y $\theta$ el argumento (lección de números complejos).
- **$\operatorname{Re}(z)$ e $\operatorname{Im}(z)$:** la parte real y la parte imaginaria de $z$.
- **Binomio de Newton:** $(a + b)^n = \sum_{k=0}^{n} \binom{n}{k} a^{n-k} b^k$ (módulo de conteo).
- **Raíces $n$-ésimas de $a$:** los $z$ con $z^n = a$.

## La fórmula

$$(\cos\theta + i\sin\theta)^n = \cos(n\theta) + i\sin(n\theta) \quad \text{para todo entero } n.$$

En forma corta: $(re^{i\theta})^n = r^n e^{in\theta}$. Se ve multiplicando $n$ veces: los módulos se multiplican ($r^n$) y los ángulos se suman ($n\theta$).

**Un ejemplo muy simple.** $\left(\cos 20^\circ + i\sin 20^\circ\right)^9 = \cos 180^\circ + i\sin 180^\circ = -1$.

[[M14-potencias]]

## Para qué sirve y cuál es el objetivo

1. **Potencias:** pasar a forma polar, elevar y volver.
2. **Fórmulas trigonométricas:** desarrollar $(\cos\theta + i\sin\theta)^n$ con el binomio e igualar partes reales e imaginarias con De Moivre.
3. **Ecuaciones $z^n = a$:** el módulo es $\sqrt[n]{|a|}$ y los ángulos son $\frac{\arg a + 360^\circ k}{n}$, $k = 0, \dots, n - 1$.

El objetivo es elegir la forma (cartesiana $x + yi$ o polar) que hace fácil cada paso.

## La receta

1. Para elevar: halla $r$ y $\theta$, eleva con De Moivre, vuelve a $x + yi$.
2. Para una fórmula de $\cos n\theta$: desarrolla con el binomio, quédate con la parte real y usa $\sin^2 = 1 - \cos^2$.
3. Para $z^n = a$: escribe $a$ en polar y reparte el ángulo; las soluciones forman un $n$-ágono regular.

## Cómo saber si lo hiciste bien

- Prueba tu fórmula trigonométrica con un ángulo conocido ($0^\circ$, $60^\circ$, $90^\circ$).
- Las $n$ soluciones de $z^n = a$ deben estar todas a la misma distancia del origen, separadas por $\frac{360^\circ}{n}$.
- Una potencia de un número real tiene que salir real.

## Ejemplo 1: una potencia grande

**Problema.** Calcula $(1 + i)^{10}$.

[[M14-ej-espiral]]

**Paso 1, polar.** $|1 + i| = \sqrt2$ y el ángulo es $45^\circ$: $1 + i = \sqrt2\, e^{i \cdot 45^\circ}$.

**Paso 2, De Moivre.** $(\sqrt2)^{10} e^{i \cdot 450^\circ} = 32\, e^{i \cdot 90^\circ}$ (porque $450^\circ = 360^\circ + 90^\circ$).

**Paso 3, volver.** $32(\cos 90^\circ + i\sin 90^\circ) = 32i$.

**Comprobación.** $(1 + i)^2 = 2i$, así que $(1 + i)^{10} = (2i)^5 = 32 i^5 = 32i$. ✓

> **Qué aprender:** potencias grandes se hacen en polar; los ángulos se reducen restando vueltas de $360^\circ$.

## Ejemplo 2: el ángulo triple

**Problema.** Escribe $\cos 3\theta$ usando solo $\cos\theta$.

**Paso 1, De Moivre.** $\cos 3\theta + i\sin 3\theta = (c + is)^3$ con $c = \cos\theta$, $s = \sin\theta$.

**Paso 2, binomio.** $(c + is)^3 = c^3 + 3c^2(is) + 3c(is)^2 + (is)^3 = c^3 - 3cs^2 + i(3c^2 s - s^3)$.

**Paso 3, parte real.** $\cos 3\theta = c^3 - 3cs^2 = c^3 - 3c(1 - c^2) = 4c^3 - 3c$.

**Paso 4, comprobar.** $\theta = 60^\circ$: $\cos 180^\circ = -1$ y $4 \cdot \frac18 - \frac32 = -1$. ✓

> **Qué aprender:** De Moivre más binomio da todas las fórmulas de ángulo múltiple.

## Ejemplo 3: un coseno exacto

**Problema.** Halla un polinomio entero que tenga a $\cos 20^\circ$ como raíz.

**Paso 1, el ángulo triple.** Con $\theta = 20^\circ$: $\cos 60^\circ = 4c^3 - 3c$, es decir $\frac12 = 4c^3 - 3c$.

**Paso 2, limpiar.** $8c^3 - 6c - 1 = 0$. El polinomio $8x^3 - 6x - 1$ tiene a $\cos 20^\circ$ como raíz.

> **Qué aprender:** un ángulo cuyo múltiplo es "conocido" satisface una ecuación polinómica.

## Ejemplo 4: resolver $z^3 = 8i$

**Problema.** Halla todas las soluciones de $z^3 = 8i$.

[[M14-ej-cubicas]]

**Paso 1, polar de $8i$.** Módulo $8$, ángulo $90^\circ$.

**Paso 2, el módulo de $z$.** $|z|^3 = 8$, así que $|z| = 2$.

**Paso 3, los ángulos.** $3\theta = 90^\circ + 360^\circ k$: $\theta = 30^\circ, 150^\circ, 270^\circ$.

**Paso 4, volver.** $2e^{i30^\circ} = \sqrt3 + i$; $2e^{i150^\circ} = -\sqrt3 + i$; $2e^{i270^\circ} = -2i$.

**Paso 5, comprobar.** $(-2i)^3 = -8i^3 = 8i$. ✓

> **Qué aprender:** las raíces de $z^n = a$ son los vértices de un $n$-ágono regular.

## Ejemplo 5: una suma de cosenos

**Problema.** Calcula $\cos 0^\circ + \cos 72^\circ + \cos 144^\circ + \cos 216^\circ + \cos 288^\circ$.

[[M14-ej-cosenos]]

**Paso 1, los complejos.** Son las partes reales de $1, \omega, \omega^2, \omega^3, \omega^4$ con $\omega = e^{i \cdot 72^\circ}$ (por De Moivre, $\omega^k = \cos 72k^\circ + i\sin 72k^\circ$).

**Paso 2, la suma.** $1 + \omega + \cdots + \omega^4 = \frac{\omega^5 - 1}{\omega - 1} = 0$, porque $\omega^5 = e^{i \cdot 360^\circ} = 1$ y $\omega \ne 1$.

**Paso 3, parte real.** La suma de cosenos es la parte real de $0$: vale $0$.

> **Qué aprender:** una suma de cosenos de ángulos en progresión es la parte real de una suma geométrica de complejos.

## Inténtalo tú

Calcula $\left(\frac{1 + i\sqrt3}{2}\right)^{2025}$.

<details><summary>Pista</summary>

El número tiene módulo $1$ y ángulo $60^\circ$. ¿Qué es $2025 \cdot 60^\circ$ en vueltas?

</details>

## Para profundizar

- Evan Chen, [Bashing Geometry with Complex Numbers](https://web.evanchen.cc/handouts/cmplx/en-cmplx.pdf) (en inglés).
