# División sintética, raíces racionales y la regla de Descartes

Dividir un polinomio entre $x - r$ es tan común que existe una forma rápida de hacerlo, la división sintética (o regla de Ruffini). Junto con la lista de raíces racionales posibles y la regla de los signos de Descartes, permite encontrar raíces de polinomios de grado $3$ o $4$ sin adivinar a ciegas.

## Las palabras que vamos a usar

- **División sintética:** una tabla para dividir $P(x)$ entre $x - r$ usando solo los coeficientes. Da el cociente y el resto (que es $P(r)$).
- **Raíz racional:** una raíz que es una fracción $\frac{p}{q}$ de enteros.
- **Cambio de signo:** al leer los coeficientes de $P$ en orden (saltando los ceros), dos vecinos con signos opuestos. En $x^3 - 2x^2 - x + 2$ los signos son $+, -, -, +$: hay $2$ cambios.
- **Raíz positiva / negativa:** raíz real mayor / menor que $0$.

## Las tres herramientas

1. **Ruffini.** Escribe los coeficientes (con ceros donde falte una potencia). Baja el primero. Multiplícalo por $r$, súmalo al siguiente, y repite. El último número es el resto; los anteriores, el cociente.
2. **Raíces racionales.** Si $P$ tiene coeficientes enteros y $\frac{p}{q}$ (simplificada) es raíz, entonces $p$ divide al término independiente y $q$ al coeficiente principal.
3. **Descartes.** El número de raíces positivas (contando repeticiones) es igual al número de cambios de signo de $P(x)$, o es menor que él en un número par. Para las negativas, cuenta los cambios de $P(-x)$.

**Un ejemplo muy simple.** Divide $x^3 - 6x^2 + 11x - 6$ entre $x - 1$. Coeficientes $1, -6, 11, -6$. Baja $1$; $1 \cdot 1 = 1$, $-6 + 1 = -5$; $-5 \cdot 1 = -5$, $11 - 5 = 6$; $6 \cdot 1 = 6$, $-6 + 6 = 0$. Resto $0$ y cociente $x^2 - 5x + 6$. Así $1$ es raíz y $P(x) = (x - 1)(x - 2)(x - 3)$.

## Para qué sirve y cuál es el objetivo

Con un cúbico de coeficientes enteros, la lista de raíces racionales es corta; Descartes te dice de qué signo buscar; y Ruffini prueba cada candidato en segundos y, si funciona, te deja una cuadrática. El objetivo es **bajar el grado** hasta llegar a algo que sabes resolver.

## La receta

1. Haz la lista de candidatos $\pm \frac{p}{q}$.
2. Usa Descartes para descartar signos.
3. Prueba candidatos con Ruffini (o evaluando). Cuando uno da resto $0$, quédate con el cociente.
4. Repite con el cociente o usa la fórmula cuadrática.

## Cómo saber si lo hiciste bien

- El resto de Ruffini debe ser igual a $P(r)$ calculado directamente.
- Multiplica $(x - r)$ por el cociente: debe dar $P(x)$.
- El número de raíces que encontraste no puede contradecir a Descartes.

## Ejemplo 1: Ruffini con un hueco

**Problema.** Halla el cociente y el resto de dividir $2x^4 - 3x^2 + x - 5$ entre $x + 2$.

**Paso 1, $r$.** $x + 2 = x - (-2)$, así que $r = -2$.

**Paso 2, coeficientes con hueco.** Falta $x^3$: $2, 0, -3, 1, -5$.

**Paso 3, la tabla.** Baja $2$. $2 \cdot (-2) = -4$, $0 - 4 = -4$. $-4 \cdot (-2) = 8$, $-3 + 8 = 5$. $5 \cdot (-2) = -10$, $1 - 10 = -9$. $-9 \cdot (-2) = 18$, $-5 + 18 = 13$.

**Paso 4, leer.** Cociente $2x^3 - 4x^2 + 5x - 9$, resto $13$. Comprobación: $P(-2) = 32 - 12 - 2 - 5 = 13$. ✓

> **Qué aprender:** nunca olvides los ceros de las potencias que faltan.

## Ejemplo 2: la lista de candidatos

**Problema.** Halla las raíces racionales de $2x^3 - 3x^2 - 11x + 6$.

**Paso 1, candidatos.** $p$ divide a $6$: $1, 2, 3, 6$. $q$ divide a $2$: $1, 2$. Candidatos: $\pm 1, \pm 2, \pm 3, \pm 6, \pm \frac12, \pm \frac32$.

**Paso 2, probar.** $P(3) = 54 - 27 - 33 + 6 = 0$. ✓

**Paso 3, bajar el grado.** Ruffini con $3$: $2, 3, -2, 0$. Cociente $2x^2 + 3x - 2 = (2x - 1)(x + 2)$.

**Paso 4, respuesta.** Raíces $3$, $\frac12$, $-2$.

> **Qué aprender:** basta encontrar una raíz; el cociente ya es una cuadrática.

## Ejemplo 3: Descartes para no buscar

**Problema.** ¿Cuántas raíces positivas y negativas puede tener $x^5 + x^3 + 2x - 7$?

**Paso 1, signos de $P(x)$.** $+, +, +, -$: un cambio. Hay exactamente $1$ raíz positiva (no se puede restar $2$ a $1$).

**Paso 2, signos de $P(-x)$.** $P(-x) = -x^5 - x^3 - 2x - 7$: $-, -, -, -$, ningún cambio. No hay raíces negativas.

**Paso 3, conclusión.** Una sola raíz real, y es positiva. Además $x = 0$ no es raíz porque $P(0) = -7$.

> **Qué aprender:** Descartes cuenta raíces sin encontrarlas.

## Ejemplo 4: sin raíces racionales

**Problema.** Prueba que $x^3 - 3x + 1$ no tiene raíces racionales.

**Paso 1, candidatos.** Coeficiente principal $1$ y término independiente $1$: solo $\pm 1$.

**Paso 2, probar.** $P(1) = -1$ y $P(-1) = 3$. Ninguno es $0$.

**Paso 3, conclusión.** Ninguna raíz racional. (Sí tiene raíces reales: $P(0) = 1 > 0$ y $P(1) < 0$, así que cruza el $0$ entre ellos, pero son irracionales.)

> **Qué aprender:** el teorema de raíces racionales sirve también para probar que **no** hay.

## Ejemplo 5: una ecuación de grado 4

**Problema.** Resuelve $x^4 - x^3 - 7x^2 + x + 6 = 0$.

**Paso 1, candidatos.** Divisores de $6$: $\pm 1, \pm 2, \pm 3, \pm 6$.

**Paso 2, primera raíz.** $P(1) = 1 - 1 - 7 + 1 + 6 = 0$. Ruffini con $1$: $1, 0, -7, -6$. Cociente $x^3 - 7x - 6$.

**Paso 3, segunda raíz.** En el cociente, $(-1)^3 + 7 - 6 = 0$. Ruffini con $-1$: $1, -1, -6$. Cociente $x^2 - x - 6 = (x - 3)(x + 2)$.

**Paso 4, respuesta.** Raíces $1, -1, 3, -2$. Descartes en $P(x)$: signos $+, -, -, +, +$, dos cambios; y hay dos positivas. ✓

> **Qué aprender:** baja el grado de a uno; cada raíz encontrada simplifica la búsqueda siguiente.

## Inténtalo tú

Halla todas las raíces de $x^3 - 4x^2 + x + 6$.

<details><summary>Pista</summary>

Prueba los divisores de $6$. $P(-1) = 0$.

</details>

## Para profundizar

- Apuntes de OMA Foros: [Teorema del resto](https://omaforos.com.ar/viewtopic.php?t=736).
