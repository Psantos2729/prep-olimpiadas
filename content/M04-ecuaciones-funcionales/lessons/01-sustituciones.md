# Sustituciones: la herramienta básica

Una **ecuación funcional** pide todas las funciones que cumplen una igualdad "para todo $x, y$". La respuesta tiene dos partes que no se pueden saltar:

1. **Necesidad:** si $f$ cumple la ecuación, entonces $f$ es tal cosa.
2. **Suficiencia:** esas funciones sí cumplen la ecuación (se verifica sustituyendo).

## Qué sustituir primero

- Valores que **anulan** algo: $x = 0$, $y = 0$, $x = y$, $y = -x$, $x = 1$.
- Valores que hacen que **un lado se simplifique** o que aparezca $f(0)$, $f(1)$.
- **Intercambiar** $x$ y $y$ cuando la ecuación no es simétrica: compara las dos versiones.
- Si aparecen $f(x)$ y $f(\text{algo de } x)$, cambia $x$ por ese algo y resuelve el **sistema**.

## Ejemplo 1: un sistema con $1 - x$

**Problema.** Halla todas las $f: \mathbb R \to \mathbb R$ con $f(x) + 2f(1 - x) = 3x$ para todo $x$.

**Solución.** Cambiando $x$ por $1 - x$: $f(1 - x) + 2f(x) = 3 - 3x$. Ahora hay dos ecuaciones con "incógnitas" $f(x)$ y $f(1-x)$. Multiplicando la segunda por $2$ y restando la primera: $3f(x) = 6 - 6x - 3x$, así que $f(x) = 2 - 3x$.

**Verificación.** $(2 - 3x) + 2(2 - 3(1 - x)) = 2 - 3x - 2 + 6x = 3x$. ✓ $\blacksquare$

> **Qué aprender:** cuando la ecuación mezcla $f(x)$ con $f(g(x))$ y $g(g(x)) = x$, sustituye $x \to g(x)$ y resuelve un sistema lineal.

## Ejemplo 2: restar la parte que estorba

**Problema.** Halla todas las $f: \mathbb Z \to \mathbb Z$ con $f(1) = 3$ y $f(x + y) = f(x) + f(y) + 2xy$ para todos los enteros $x, y$.

**Solución.** Con $x = y = 0$: $f(0) = 2f(0)$, así que $f(0) = 0$. La parte $2xy$ recuerda a $(x + y)^2 = x^2 + y^2 + 2xy$, así que miramos $g(x) = f(x) - x^2$:
$$g(x + y) = f(x) + f(y) + 2xy - (x + y)^2 = g(x) + g(y).$$
Con $y = 1$: $g(x + 1) = g(x) + g(1) = g(x) + 2$, y por inducción (hacia arriba y hacia abajo desde $g(0) = 0$) $g(n) = 2n$. Así $f(n) = n^2 + 2n$.

**Verificación.** $(x+y)^2 + 2(x+y) = x^2 + 2x + y^2 + 2y + 2xy$. ✓ $\blacksquare$

> **Qué aprender:** adivina de dónde sale el término molesto y **réstalo**: la diferencia cumple una ecuación más simple (aquí, la de Cauchy).

## Ejemplo 3: poner $y = 0$ despeja todo

**Problema.** Halla todas las $f: \mathbb R \to \mathbb R$ con $f(x)\,f(y) - f(xy) = 2x + 2y + 2$ para todo $x, y$.

**Solución.** Con $x = y = 0$: $f(0)^2 - f(0) = 2$, así que $f(0) = 2$ o $f(0) = -1$. Con $y = 0$: $f(x)f(0) - f(0) = 2x + 2$, o sea $f(0)\,(f(x) - 1) = 2x + 2$.

- Si $f(0) = 2$: $f(x) = x + 2$. Verificación: $(x+2)(y+2) - (xy + 2) = 2x + 2y + 2$. ✓
- Si $f(0) = -1$: $f(x) = -2x - 1$. Con $x = y = 1$: $f(1)^2 - f(1) = 9 + 3 = 12$, pero debería ser $6$. ✗

La única solución es $f(x) = x + 2$. $\blacksquare$

> **Qué aprender:** cada candidato se **verifica**: uno de los dos casos solo murió en la verificación.

## Ejemplo 4: la sustitución $x = y$

**Problema.** Halla todas las $f: \mathbb R \to \mathbb R$ con $f(x - y) = f(x) + f(y) - 2xy$ para todo $x, y$.

**Solución.** Con $x = y = 0$: $f(0) = 2f(0)$, así que $f(0) = 0$. Con $y = x$: $f(0) = 2f(x) - 2x^2$, así que $f(x) = x^2$.

**Verificación.** $(x - y)^2 = x^2 + y^2 - 2xy$. ✓ $\blacksquare$

> **Qué aprender:** $x = y$ hace que el lado izquierdo sea **constante** ($f(0)$), y entonces el derecho despeja $f(x)$.

## Ejemplo 5: dos sustituciones que chocan

**Problema.** Halla todas las $f: \mathbb R \to \mathbb R$ con $f(x + y) + f(x - y) = 2f(x)\cos y$ para todo $x, y$.

**Solución.** Hacemos tres sustituciones con $t$ cualquiera:
- $x = 0$, $y = t$: $\;f(t) + f(-t) = 2f(0)\cos t$.
- $x = \frac\pi2 + t$, $y = \frac\pi2$: $\;f(\pi + t) + f(t) = 0$.
- $x = \frac\pi2$, $y = \frac\pi2 + t$: $\;f(\pi + t) + f(-t) = -2f(\frac\pi2)\sin t$.

Sumando las dos primeras y restando la tercera: $2f(t) = 2f(0)\cos t + 2f(\frac\pi2)\sin t$. Así $f(t) = a\cos t + b\sin t$, y se verifica que todas esas funciones cumplen (por las fórmulas de suma de ángulos). $\blacksquare$

> **Qué aprender:** elige sustituciones cuyos lados **compartan términos**, y combina las ecuaciones como en un sistema lineal hasta aislar $f(t)$.

## Errores típicos

- Concluir sin **verificar** la respuesta.
- Dividir entre $f(0)$ o entre $x$ sin revisar el caso $0$.
- "Adivinar" $f(x) = ax + b$ y resolver solo para esa forma: eso no prueba que no haya otras.

## Inténtalo tú

Halla todas las $f: \mathbb R \setminus \{0\} \to \mathbb R$ con $f(x) + 2f\!\left(\frac1x\right) = x$.

<details><summary>Pista</summary>

Cambia $x$ por $\frac1x$ y resuelve el sistema. Debe salir $f(x) = \frac{2 - x^2}{3x}$.

</details>

## Para profundizar

- Evan Chen, [Introduction to Functional Equations](https://web.evanchen.cc/handouts/FuncEq-Intro/FuncEq-Intro.pdf) (en inglés).
- Apunte de OMA Foros: [Ecuaciones funcionales](https://omaforos.com.ar/viewtopic.php?t=3742).
