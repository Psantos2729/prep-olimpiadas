# Sustituciones: la herramienta básica

En una ecuación normal la incógnita es un **número**. En una **ecuación funcional** la incógnita es una **función** entera. Suena raro, así que empecemos por las palabras.

## Las palabras que vamos a usar

- **Función** $f$: una regla que a cada número de entrada le asigna **un** número de salida. $f(x) = x^2$ manda $3 \mapsto 9$.
- **$f: \mathbb R \to \mathbb R$:** $f$ recibe números reales (cualquier número, con decimales) y devuelve reales. $\mathbb Z$ son los enteros, $\mathbb Q$ los racionales (fracciones) y $\mathbb N_0 = \{0, 1, 2, \dots\}$.
- **Dominio:** el conjunto de entradas permitidas (lo que va antes de la flecha).
- **Ecuación funcional:** una igualdad con $f$ que debe cumplirse **para todo** $x, y$ del dominio. Ejemplo: $f(x + y) = f(x) + f(y)$.
- **Sustituir:** como la ecuación vale para **todos** los $x, y$, puedes elegir valores concretos ($x = 0$, $y = x$…) y obtener una ecuación nueva que también es cierta.
- **Necesidad:** "si $f$ cumple la ecuación, **entonces** $f$ tiene que ser tal cosa". Descarta todo lo demás.
- **Suficiencia (verificación):** comprobar que esas funciones **sí** cumplen la ecuación, sustituyéndolas.
- **Constante:** un número que no depende de $x$, como $f(0)$.

## Para qué sirve y cuál es el objetivo

El objetivo es encontrar **todas** las funciones que cumplen la ecuación. Una respuesta completa siempre tiene **dos** partes: necesidad (no hay otras) y verificación (estas sí funcionan). Las sustituciones son la forma de sacar información: cada una te da una ecuación más sencilla.

**Un ejemplo muy simple.** Halla todas las $f: \mathbb R \to \mathbb R$ con $f(x) + x = 2x + 3$ para todo $x$.
- *Necesidad:* despejando, $f(x) = x + 3$. No hay otra posibilidad.
- *Verificación:* $(x + 3) + x = 2x + 3$. ✓
- Respuesta: $f(x) = x + 3$.

Aquí no hizo falta sustituir. En problemas reales sí, porque $f$ aparece evaluada en lugares distintos ($f(x + y)$, $f(1 - x)$…).

## Qué sustituir primero

- Valores que **anulan** algo: $x = 0$, $y = 0$, $x = y$, $y = -x$, $x = 1$.
- Valores que hacen que **un lado se simplifique** o que aparezca $f(0)$, $f(1)$.
- Si aparecen $f(x)$ y $f(\text{algo de } x)$, cambia $x$ por ese algo y resuelve el **sistema**.

## La receta

1. Prueba $x = y = 0$ para conocer $f(0)$.
2. Prueba $y = 0$, $x = y$, $y = -x$: anota cada ecuación que salga.
3. Busca una ecuación donde $f(x)$ quede **despejada**.
4. Verifica cada candidato en la ecuación original.

## Cómo saber si lo hiciste bien

- ¿Verificaste la respuesta en la ecuación **original** (no en una sustitución)?
- ¿Revisaste todos los casos que salieron (por ejemplo, dos valores posibles de $f(0)$)?
- ¿No supusiste una forma ("$f$ es lineal") sin probarla?

## Ejemplo 1: un sistema con $1 - x$

**Problema.** Halla todas las $f: \mathbb R \to \mathbb R$ con $f(x) + 2f(1 - x) = 3x$ para todo $x$.

**Paso 1, el estorbo.** Aparecen $f(x)$ y $f(1 - x)$: dos "incógnitas".

**Paso 2, sustituir $x \to 1 - x$.** Como vale para todo $x$, vale para $1 - x$: $\;f(1 - x) + 2f(1 - (1 - x)) = 3(1 - x)$, o sea $f(1 - x) + 2f(x) = 3 - 3x$.

**Paso 3, sistema.** Llama $A = f(x)$ y $B = f(1 - x)$:
$$A + 2B = 3x, \qquad 2A + B = 3 - 3x.$$

**Paso 4, eliminar $B$.** Multiplica la segunda por $2$: $4A + 2B = 6 - 6x$. Resta la primera: $3A = 6 - 9x$, así que $A = 2 - 3x$.

**Paso 5, verificar.** $f(1 - x) = 2 - 3(1 - x) = 3x - 1$. Entonces $(2 - 3x) + 2(3x - 1) = 3x$. ✓ Respuesta: $f(x) = 2 - 3x$. $\blacksquare$

> **Qué aprender:** si la ecuación mezcla $f(x)$ con $f(g(x))$ y aplicar $g$ dos veces devuelve $x$, sustituye $x \to g(x)$ y resuelve un sistema.

## Ejemplo 2: restar la parte que estorba

**Problema.** Halla todas las $f: \mathbb Z \to \mathbb Z$ con $f(1) = 3$ y $f(x + y) = f(x) + f(y) + 2xy$ para todos los enteros $x, y$.

**Paso 1, $f(0)$.** Con $x = y = 0$: $f(0) = 2f(0) + 0$, así que $f(0) = 0$.

**Paso 2, el estorbo.** El término $2xy$ recuerda a $(x + y)^2 = x^2 + y^2 + 2xy$. Sospecha: $f$ tiene un "$x^2$" adentro.

**Paso 3, restarlo.** Define $g(x) = f(x) - x^2$. Entonces
$$g(x + y) = f(x + y) - (x + y)^2 = f(x) + f(y) + 2xy - x^2 - y^2 - 2xy = g(x) + g(y).$$

**Paso 4, resolver para $g$.** $g(0) = 0$ y $g(1) = 3 - 1 = 2$. Con $y = 1$: $g(x + 1) = g(x) + 2$. Desde $g(0) = 0$, subiendo de $1$ en $1$: $g(1) = 2$, $g(2) = 4$, …; bajando ($g(x) = g(x+1) - 2$): $g(-1) = -2$, … Así $g(n) = 2n$ para todo entero.

**Paso 5, volver a $f$ y verificar.** $f(n) = n^2 + 2n$. Comprobación: $(x+y)^2 + 2(x+y) = (x^2 + 2x) + (y^2 + 2y) + 2xy$. ✓ $\blacksquare$

> **Qué aprender:** adivina de dónde sale el término molesto y **réstalo**.

## Ejemplo 3: poner $y = 0$ despeja todo

**Problema.** Halla todas las $f: \mathbb R \to \mathbb R$ con $f(x)\,f(y) - f(xy) = 2x + 2y + 2$ para todo $x, y$.

**Paso 1, $f(0)$.** Con $x = y = 0$: $f(0)^2 - f(0) = 2$, o sea $(f(0) - 2)(f(0) + 1) = 0$. Dos casos: $f(0) = 2$ o $f(0) = -1$.

**Paso 2, $y = 0$.** $f(x)f(0) - f(0) = 2x + 2$, es decir $f(0)\,(f(x) - 1) = 2x + 2$.

**Paso 3, caso $f(0) = 2$.** $2(f(x) - 1) = 2x + 2$, así que $f(x) = x + 2$. Verificación: $(x+2)(y+2) - (xy + 2) = 2x + 2y + 2$. ✓

**Paso 4, caso $f(0) = -1$.** $-(f(x) - 1) = 2x + 2$, así que $f(x) = -2x - 1$. Verificación con $x = y = 1$: izquierda $(-3)(-3) - (-3) = 12$; derecha $6$. ✗ Se descarta.

**Paso 5, respuesta.** Solo $f(x) = x + 2$. $\blacksquare$

> **Qué aprender:** cada candidato se **verifica**; uno de los dos casos solo murió en la verificación.

## Ejemplo 4: la sustitución $x = y$

**Problema.** Halla todas las $f: \mathbb R \to \mathbb R$ con $f(x - y) = f(x) + f(y) - 2xy$ para todo $x, y$.

**Paso 1, $f(0)$.** Con $x = y = 0$: $f(0) = 2f(0)$, así que $f(0) = 0$.

**Paso 2, $y = x$.** El lado izquierdo es $f(0) = 0$: $\;0 = 2f(x) - 2x^2$.

**Paso 3, despejar.** $f(x) = x^2$.

**Paso 4, verificar.** $(x - y)^2 = x^2 + y^2 - 2xy$. ✓ $\blacksquare$

> **Qué aprender:** $x = y$ vuelve **constante** el lado izquierdo, y el derecho despeja $f(x)$.

## Ejemplo 5: tres sustituciones que se combinan

**Problema.** Halla todas las $f: \mathbb R \to \mathbb R$ con $f(x + y) + f(x - y) = 2f(x)\cos y$ para todo $x, y$.

**Paso 1, objetivo.** Queremos $f(t)$ para un $t$ cualquiera. Buscamos sustituciones donde aparezcan $f(t)$, $f(-t)$, $f(\pi + t)$ y se puedan combinar.

**Paso 2, $x = 0$, $y = t$.** $f(t) + f(-t) = 2f(0)\cos t$. (A)

**Paso 3, $x = \frac\pi2 + t$, $y = \frac\pi2$.** $x + y = \pi + t$, $x - y = t$, $\cos\frac\pi2 = 0$: $\;f(\pi + t) + f(t) = 0$. (B)

**Paso 4, $x = \frac\pi2$, $y = \frac\pi2 + t$.** $x + y = \pi + t$, $x - y = -t$, $\cos(\frac\pi2 + t) = -\sin t$: $\;f(\pi + t) + f(-t) = -2f(\frac\pi2)\sin t$. (C)

**Paso 5, combinar.** (A) $+$ (B) $-$ (C): los $f(-t)$ y $f(\pi + t)$ se cancelan y queda $2f(t) = 2f(0)\cos t + 2f(\frac\pi2)\sin t$.

**Paso 6, respuesta.** $f(t) = a\cos t + b\sin t$ con $a = f(0)$, $b = f(\frac\pi2)$. Verificación: usa las fórmulas de suma de ángulos, $\cos(x \pm y) = \cos x\cos y \mp \sin x\sin y$ y $\sin(x \pm y) = \sin x\cos y \pm \cos x\sin y$. Al sumar $f(x + y) + f(x - y)$, los términos con $\sin y$ se cancelan y queda $2a\cos x\cos y + 2b\sin x\cos y = 2(a\cos x + b\sin x)\cos y = 2f(x)\cos y$. ✓ $\blacksquare$

> **Qué aprender:** elige sustituciones cuyos lados **compartan términos** y combínalas como un sistema.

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
