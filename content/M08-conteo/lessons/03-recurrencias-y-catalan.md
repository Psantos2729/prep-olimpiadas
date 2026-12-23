# Recurrencias y números de Catalan

Algunas cuentas no tienen una fórmula directa a la vista. Entonces se cuenta el caso $n$ **usando los casos más chicos**, como subir una escalera escalón por escalón.

## Las palabras que vamos a usar

- **Sucesión:** una lista numerada $a_1, a_2, a_3, \dots$
- **Recurrencia:** una regla que calcula cada término con los anteriores. Ejemplo: $a_n = a_{n-1} + a_{n-2}$.
- **Condiciones iniciales:** los primeros términos, que hay que dar a mano para arrancar.
- **Fibonacci:** $F_1 = F_2 = 1$ y $F_{n+2} = F_{n+1} + F_n$: $1, 1, 2, 3, 5, 8, 13, \dots$
- **Catalan:** $C_0 = 1$ y $C_{n+1} = C_0 C_n + C_1 C_{n-1} + \cdots + C_n C_0$: $1, 1, 2, 5, 14, 42, 132, \dots$ Fórmula: $C_n = \frac{1}{n+1}\binom{2n}{n}$.
- **Desarreglo:** un reordenamiento donde **ningún** objeto queda en su lugar original.

**Un ejemplo muy simple.** Sube una escalera de $4$ escalones con pasos de $1$ o $2$. Si $e_n$ es el número de formas, el **último** paso fue de $1$ (antes estabas en el escalón $n - 1$) o de $2$ (estabas en $n - 2$): $e_n = e_{n-1} + e_{n-2}$. Con $e_1 = 1$, $e_2 = 2$: $e_3 = 3$, $e_4 = 5$. Lista para comprobar: $1111, 112, 121, 211, 22$. ✓

[[M08-escalera]]

## Para qué sirve y cuál es el objetivo

El objetivo es **clasificar** los objetos de tamaño $n$ según cómo empiezan (o terminan), de modo que cada clase sea "un objeto del mismo tipo, más chico". Eso da la recurrencia; luego se calcula término a término.

## La receta

1. Nombra $a_n$ = lo que quieres contar para tamaño $n$.
2. Mira el **primer** (o último) paso y separa en casos.
3. En cada caso, ¿qué queda? Escríbelo como $a_{\text{algo más chico}}$.
4. Calcula las condiciones iniciales a mano.
5. Calcula hasta el $n$ pedido.

## Cómo saber si lo hiciste bien

- ¿Los casos del paso 2 son **disjuntos** (no se enciman) y **cubren todo**?
- Comprueba $a_3$ o $a_4$ listando a mano.

## Ejemplo 1: dominós

**Problema.** ¿De cuántas formas se cubre un tablero de $2 \times 10$ con dominós de $2 \times 1$?

**Paso 1, nombrar.** $a_n$ = formas de cubrir un tablero de $2 \times n$.

**Paso 2, la columna de la izquierda.** O tiene **un dominó vertical**, o está cubierta por **dos dominós horizontales** apilados (que ocupan también la segunda columna).

**Paso 3, qué queda.** Vertical: queda $2 \times (n - 1)$, $a_{n-1}$ formas. Horizontales: queda $2 \times (n - 2)$, $a_{n-2}$ formas. Así $a_n = a_{n-1} + a_{n-2}$.

[[M08-ej-dominos]]

**Paso 4, iniciales.** $a_1 = 1$ (un vertical), $a_2 = 2$ (dos verticales o dos horizontales).

**Paso 5, calcular.** $1, 2, 3, 5, 8, 13, 21, 34, 55, 89$. Hay $89$. $\blacksquare$

> **Qué aprender:** clasifica por **cómo empieza** el objeto.

## Ejemplo 2: sin dos unos seguidos

**Problema.** ¿Cuántas cadenas de $10$ dígitos, cada uno $0$ o $1$, no tienen dos $1$ seguidos?

[[M08-ej-unos]]

**Paso 1, nombrar.** $b_n$ = cadenas válidas de largo $n$.

**Paso 2, primer dígito.** Si es $0$, el resto es cualquier cadena válida de largo $n - 1$. Si es $1$, el segundo **debe** ser $0$, y el resto es válida de largo $n - 2$.

**Paso 3, recurrencia.** $b_n = b_{n-1} + b_{n-2}$.

**Paso 4, iniciales.** $b_1 = 2$ ($0$, $1$). $b_2 = 3$ ($00$, $01$, $10$).

**Paso 5, calcular.** $2, 3, 5, 8, 13, 21, 34, 55, 89, 144$. Hay $144$. $\blacksquare$

> **Qué aprender:** problemas distintos con la **misma recurrencia** tienen respuestas emparentadas: aquí $b_n = F_{n+2}$.

## Ejemplo 3: paréntesis balanceados

**Problema.** ¿Cuántas formas hay de escribir $5$ pares de paréntesis bien balanceados? (Como $(())()$: cada "(" se cierra después con un ")".)

[[M08-ej-parentesis]]

**Paso 1, nombrar.** $C_n$ = formas con $n$ pares. $C_0 = 1$ (la expresión vacía).

**Paso 2, el primer paréntesis.** El primer "(" se cierra con algún ")". Entre ellos hay una expresión balanceada con $i$ pares; después del ")" hay otra con $n - 1 - i$ pares.

**Paso 3, recurrencia.** $C_n = \sum_{i=0}^{n-1} C_i C_{n-1-i}$.

**Paso 4, calcular.** $C_1 = 1$, $C_2 = 1 + 1 = 2$, $C_3 = 2 + 1 + 2 = 5$, $C_4 = 5 + 2 + 2 + 5 = 14$, $C_5 = 14 + 5 + 4 + 5 + 14 = 42$. $\blacksquare$

> **Qué aprender:** "**primer elemento + lo de adentro + lo de afuera**" es la marca de Catalan.

## Ejemplo 4: el principio de reflexión

**Problema.** Prueba que hay $\frac{1}{n+1}\binom{2n}{n}$ caminos de $(0, 0)$ a $(n, n)$ con pasos a la derecha y arriba que nunca suben por encima de la diagonal $y = x$.

**Paso 1, total.** $\binom{2n}{n}$ caminos. Los **buenos** = total $-$ **malos**.

**Paso 2, qué es malo.** Un camino malo sube por encima de la diagonal, así que **toca** la recta $y = x + 1$ alguna vez.

**Paso 3, reflejar.** Toma el primer punto donde toca $y = x + 1$, y desde ahí cambia cada paso D por A y viceversa (es reflejar la segunda parte respecto de esa recta). El final $(n, n)$ se convierte en $(n - 1, n + 1)$.

[[M08-ej-reflexion]]

**Paso 4, biyección.** Todo camino a $(n - 1, n + 1)$ cruza $y = x + 1$; reflejando desde el primer toque se recupera un camino malo. Así malos $=$ caminos a $(n - 1, n + 1) = \binom{2n}{n-1}$.

**Paso 5, restar.** $\binom{2n}{n} - \binom{2n}{n-1} = \binom{2n}{n}\left(1 - \frac{n}{n+1}\right) = \frac{1}{n+1}\binom{2n}{n}$. $\blacksquare$

> **Qué aprender:** para contar caminos que no cruzan una recta, **refleja** desde el primer cruce.

## Ejemplo 5: desarreglos

**Problema.** Cinco personas dejan sus sombreros y luego cada una toma uno. ¿De cuántas formas ninguna toma el suyo?

[[M08-ej-sombreros]]

**Paso 1, nombrar.** $D_n$ con $n$ personas. $D_1 = 0$, $D_2 = 1$.

**Paso 2, la persona $1$.** Toma el sombrero de alguien $k \ne 1$: $n - 1$ opciones.

**Paso 3, caso a: $k$ toma el de $1$.** Se intercambiaron; los otros $n - 2$ forman un desarreglo: $D_{n-2}$.

**Paso 4, caso b: $k$ no toma el de $1$.** Piensa que el sombrero de $1$ es "el de $k$": nadie de los $n - 1$ restantes toma "el suyo". Es un desarreglo de $n - 1$: $D_{n-1}$.

**Paso 5, recurrencia y cálculo.** $D_n = (n - 1)(D_{n-1} + D_{n-2})$: $D_3 = 2(1 + 0) = 2$, $D_4 = 3(2 + 1) = 9$, $D_5 = 4(9 + 2) = 44$. $\blacksquare$

> **Qué aprender:** si la recurrencia se complica, **cambia el nombre** de algo para que el caso restante se parezca al original.

## Inténtalo tú

¿De cuántas formas se sube una escalera de $10$ escalones, dando pasos de $1$ o de $2$ escalones?

<details><summary>Pista</summary>

El último paso es de $1$ o de $2$: la recurrencia es la de Fibonacci.

</details>

## Para profundizar

- Yufei Zhao, [Combinatorics problems (Winter Camp 2008)](https://yufeizhao.com/olympiad/wc08/comb.pdf) (en inglés).
- Apunte de OMA Foros: [Números de Catalan](https://omaforos.com.ar/viewtopic.php?t=770).
