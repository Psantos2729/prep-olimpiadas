# Números complejos y raíces de la unidad

Los números complejos son puntos del plano con los que se puede **multiplicar**. Multiplicar resulta ser **girar y estirar**, y eso los vuelve una herramienta para geometría, trigonometría y conteo a la vez.

## Las palabras que vamos a usar

- **Unidad imaginaria** $i$: un número con $i^2 = -1$.
- **Complejo:** $z = x + yi$ con $x$, $y$ reales. Lo dibujamos como el punto $(x, y)$. $x$ es la **parte real**, $y$ la **parte imaginaria**. Si $x = 0$, es **imaginario puro**.
- Se suman coordenada a coordenada y se multiplican con la distributiva usando $i^2 = -1$.
- **Módulo** $|z| = \sqrt{x^2 + y^2}$: la distancia al origen. **Argumento** $\theta$: el ángulo que forma con el eje $x$ positivo.
  [[M14-complejo]]
- **Conjugado** $\bar z = x - yi$: el reflejo sobre el eje $x$. Cumple $z\bar z = x^2 + y^2 = |z|^2$, y $z$ es real si y solo si $z = \bar z$.
  [[M14-conjugado]]
- **Radianes:** otra unidad de ángulos, con $\pi$ radianes $= 180^\circ$. Así $2\pi = 360^\circ$ y $\frac{\pi}{3} = 60^\circ$.
- **Producto** $\prod_{k=1}^{n} a_k = a_1 a_2 \cdots a_n$ (como $\sum$, pero multiplicando).

**Un ejemplo muy simple.** $(1 + 2i)(3 - i) = 3 - i + 6i - 2i^2 = 3 + 5i + 2 = 5 + 5i$. Y $|3 + 4i| = 5$, $\overline{3 + 4i} = 3 - 4i$, $(3 + 4i)(3 - 4i) = 9 + 16 = 25$. ✓

## Forma polar: multiplicar es girar

Con módulo $r$ y argumento $\theta$, $z = r(\cos\theta + i\sin\theta)$, que se abrevia $re^{i\theta}$. La regla clave:
$$re^{i\alpha} \cdot se^{i\beta} = rs\,e^{i(\alpha + \beta)}:$$
**se multiplican los módulos y se suman los ángulos**. En particular, multiplicar por $i = e^{i\pi/2}$ es **girar $90^\circ$**.

**Un ejemplo muy simple.** $i \cdot (3 + 4i) = 3i + 4i^2 = -4 + 3i$: el punto $(3, 4)$ girado $90^\circ$ queda en $(-4, 3)$. Y $(e^{i\pi/4})^2 = e^{i\pi/2} = i$.

[[M14-girar]]

## Raíces de la unidad

Las **raíces $n$-ésimas de la unidad** son los $z$ con $z^n = 1$. Por la regla de los ángulos, son $1, \omega, \omega^2, \dots, \omega^{n-1}$ con $\omega = e^{2\pi i/n}$: los vértices de un $n$-ágono regular en la circunferencia de radio $1$. Cumplen:

- $x^n - 1 = (x - 1)(x - \omega)\cdots(x - \omega^{n-1})$ (son las $n$ raíces del polinomio).
- $1 + \omega^k + \omega^{2k} + \dots + \omega^{(n-1)k}$ vale $n$ si $n \mid k$ y $0$ si no.
- Si $\gcd(k, n) = 1$, las potencias de $\omega^k$ recorren **todas** las raíces (solo las reordenan).
  [[M14-raices]]

**Un ejemplo muy simple.** Para $n = 4$: $\omega = i$ y las raíces son $1, i, -1, -i$ (un cuadrado). Su suma es $0$. ✓ Y $(x-1)(x-i)(x+1)(x+i) = (x^2 - 1)(x^2 + 1) = x^4 - 1$. ✓

## Para qué sirve y cuál es el objetivo

Convertir giros en multiplicaciones, y sumas o productos sobre un polígono regular en factorizaciones de $x^n - 1$. El objetivo es pasar un problema de ángulos o de conteo a álgebra.

## La receta

1. Si aparece un $n$-ágono regular, $\cos\frac{2\pi}{n}$ o múltiplos de $n$, usa $\omega = e^{2\pi i/n}$.
2. Escribe lo pedido como suma o producto sobre las raíces.
3. Usa la factorización de $x^n - 1$ o la suma que vale $0$ o $n$.

## Cómo saber si lo hiciste bien

- Prueba con $n = 2$ ($\omega = -1$) o $n = 4$ ($\omega = i$), donde todo se calcula a mano.
- Un resultado que debería ser real debe salir igual a su conjugado.

## Ejemplo 1: el producto de las distancias

**Problema.** Prueba que $\prod_{k=1}^{n-1}(1 - \omega^k) = n$, con $\omega = e^{2\pi i/n}$.

[[M14-ej-distancias]]

**Paso 1, factorizar.** $x^n - 1 = (x - 1)\prod_{k=1}^{n-1}(x - \omega^k)$.

**Paso 2, dividir.** También $x^n - 1 = (x - 1)(1 + x + \dots + x^{n-1})$. Para $x \ne 1$, cancelando $x - 1$: $\prod_{k=1}^{n-1}(x - \omega^k) = 1 + x + \dots + x^{n-1}$, y como son polinomios iguales, vale también en $x = 1$.

**Paso 3, evaluar en $x = 1$.** El lado derecho es $n$ unos: $n$. $\blacksquare$

**Comprobación.** $n = 2$: $1 - (-1) = 2$. ✓

> **Qué aprender:** tomando módulos, el producto de las distancias de un vértice de un $n$-ágono regular de radio $1$ a los otros $n - 1$ vértices es $n$.

## Ejemplo 2: el coseno de 72°

**Problema.** Calcula $\cos 72^\circ$.

[[M14-ej-cosenos]]

**Paso 1, la suma.** Con $\omega = e^{2\pi i/5}$ (ángulo $72^\circ$): $1 + \omega + \omega^2 + \omega^3 + \omega^4 = 0$.

**Paso 2, parte real.** La parte real de $\omega^k$ es $\cos(72^\circ k)$. Como $\cos 216^\circ = \cos 144^\circ$ y $\cos 288^\circ = \cos 72^\circ$ (son reflejos sobre el eje $x$): $1 + 2\cos 72^\circ + 2\cos 144^\circ = 0$.

**Paso 3, ángulo doble.** De $(e^{i\theta})^2 = e^{2i\theta}$, mirando la parte real, sale $\cos 2\theta = \cos^2\theta - \sin^2\theta = 2\cos^2\theta - 1$. Con $c = \cos 72^\circ$: $\cos 144^\circ = 2c^2 - 1$.

**Paso 4, resolver.** $1 + 2c + 4c^2 - 2 = 0$, es decir $4c^2 + 2c - 1 = 0$. Como $c > 0$: $c = \frac{-2 + \sqrt{4 + 16}}{8} = \frac{\sqrt5 - 1}{4}$. $\blacksquare$

> **Qué aprender:** sumar raíces de la unidad y tomar partes reales da valores trigonométricos exactos.

## Ejemplo 3: filtrar coeficientes

**Problema.** Calcula $\binom{n}{0} + \binom{n}{3} + \binom{n}{6} + \cdots$ en términos de $n$.

[[M14-ej-filtro]]

**Paso 1, el filtro.** Con $\omega = e^{2\pi i/3}$, la suma $1 + \omega^k + \omega^{2k}$ es $3$ si $3 \mid k$ y $0$ si no. Queremos multiplicar cada $\binom nk$ por eso.

**Paso 2, binomio tres veces.** $(1 + x)^n = \sum_k \binom nk x^k$. Sumando con $x = 1$, $x = \omega$ y $x = \omega^2$, el término $\binom nk$ queda multiplicado por $1 + \omega^k + \omega^{2k}$. Así la suma pedida es $\frac{2^n + (1+\omega)^n + (1+\omega^2)^n}{3}$.

**Paso 3, simplificar.** $\omega = -\frac12 + \frac{\sqrt3}{2}i$, así que $1 + \omega = \frac12 + \frac{\sqrt3}{2}i = e^{i\pi/3}$, y $1 + \omega^2$ es su conjugado. Así $(1+\omega)^n + (1+\omega^2)^n = e^{in\pi/3} + e^{-in\pi/3} = 2\cos\frac{n\pi}{3}$.

**Paso 4, resultado.** $\frac{2^n + 2\cos\frac{n\pi}{3}}{3}$. $\blacksquare$

**Comprobación.** $n = 3$: $\binom30 + \binom33 = 2$, y $\frac{8 + 2\cos\pi}{3} = \frac{6}{3} = 2$. ✓

> **Qué aprender:** para quedarte con los términos cuyo índice es múltiplo de $m$, promedia sobre las raíces $m$-ésimas.

## Ejemplo 4: un producto con cuadrados de raíces

**Problema** (guía de complejos de Jóvenes Talento). Sean $e_0, \dots, e_{n-1}$ las raíces $n$-ésimas de la unidad, con $n$ impar. Prueba que $\prod_{k=0}^{n-1}(a + b\,e_k^2) = a^n + b^n$.

**Paso 1, reordenar.** $n$ impar da $\gcd(2, n) = 1$, así que $e_k^2$ recorre todas las raíces. El producto es $\prod_k (a + b\,e_k)$.

**Paso 2, sacar $b$.** Si $b = 0$, ambos lados son $a^n$. Si no: $\prod_k (a + b e_k) = \prod_k (-b)\left(-\frac ab - e_k\right) = (-b)^n \prod_k \left(x - e_k\right)$ con $x = -\frac ab$.

**Paso 3, factorización.** $\prod_k (x - e_k) = x^n - 1$. Así queda $(-b)^n\left(\left(-\frac ab\right)^n - 1\right)$.

**Paso 4, $n$ impar.** $(-b)^n = -b^n$ y $\left(-\frac ab\right)^n = -\frac{a^n}{b^n}$: $-b^n\left(-\frac{a^n}{b^n} - 1\right) = a^n + b^n$. $\blacksquare$

> **Qué aprender:** si un exponente es coprimo con $n$, elevar a esa potencia solo reordena las raíces.

## Ejemplo 5: una rotación

**Problema.** Sobre los lados $AB$ y $AC$ de un triángulo se construyen hacia afuera los cuadrados $ABDE$ y $ACFG$ (con $E$ y $G$ junto a $A$). Prueba que $BG = CE$ y que $BG \perp CE$.

[[M14-ej-cuadrados]]

**Paso 1, coordenadas.** Pon $A = 0$ y llama $b$, $c$, $e$, $g$ a los puntos. $AE$ es $AB$ girado $90^\circ$ y $AG$ es $AC$ girado $90^\circ$ en el sentido contrario. Con la orientación adecuada: $e = ib$ y $g = -ic$.

**Paso 2, los dos segmentos.** $e - c = ib - c$ y $g - b = -ic - b$.

**Paso 3, comparar.** $-i(g - b) = -i(-ic - b) = i^2 c + ib = -c + ib = e - c$.

**Paso 4, leer.** $e - c$ es $g - b$ multiplicado por $-i$: girado $90^\circ$ con el mismo módulo. Así $CE = BG$ y son perpendiculares. $\blacksquare$

> **Qué aprender:** "girar $90^\circ$ alrededor de $p$" es $z \mapsto p + i(z - p)$. Con eso los cuadrados y equiláteros salen en una línea.

## Inténtalo tú

Sea $\omega = e^{2\pi i/7}$. Calcula $\prod_{k=1}^{6}(2 - \omega^k)$.

<details><summary>Pista</summary>

En el ejemplo 1 (pasos 1 y 2, ahora con $n = 7$) vimos que $\prod_{k=1}^{6}(x - \omega^k) = 1 + x + \dots + x^6$, porque los dos lados multiplicados por $x - 1$ dan $x^7 - 1$. Evalúa en $x = 2$.

</details>

## Para profundizar

- Evan Chen, [Bashing Geometry with Complex Numbers](https://web.evanchen.cc/handouts/cmplx/en-cmplx.pdf) (en inglés).
