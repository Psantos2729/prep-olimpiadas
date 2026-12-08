# Inyectividad y sobreyectividad

Muchas ecuaciones funcionales no salen solo con sustituciones: hace falta saber algo de **cómo se comporta** $f$. Dos propiedades son las más útiles.

## Las palabras que vamos a usar

- **Inyectiva:** $f$ nunca repite salidas: si $f(a) = f(b)$, entonces $a = b$. $f(x) = 2x$ es inyectiva; $f(x) = x^2$ no ($f(2) = f(-2)$).
- **Sobreyectiva:** $f$ alcanza **todos** los valores: para cada número $t$ hay algún $x$ con $f(x) = t$. $f(x) = x + 5$ lo es; $f(x) = x^2$ no (nunca da $-1$).
- **Biyectiva:** inyectiva y sobreyectiva a la vez.
- **$f(f(x))$** (también $f \circ f$): aplicar $f$ dos veces. Si $f(x) = x + 1$, $f(f(x)) = x + 2$.
- **Creciente:** si $x < y$ entonces $f(x) \le f(y)$.
- **"Recorre todos los reales":** una expresión como $2x + 5$ toma cualquier valor real eligiendo bien $x$ (despejando: para obtener $t$, toma $x = \frac{t - 5}{2}$).

## Para qué sirve cada una

- **Inyectiva → cancelar la $f$.** De $f(\text{algo}) = f(\text{otra cosa})$ pasas a $\text{algo} = \text{otra cosa}$.
- **Sobreyectiva → elegir un valor.** Puedes decir "sea $a$ tal que $f(a) = 0$" (o igual a lo que convenga) y sustituirlo.

**Un ejemplo muy simple de inyectividad.** Si $f$ es inyectiva y $f(x + 1) = f(3)$, entonces $x + 1 = 3$, o sea $x = 2$. Sin inyectividad no podrías concluirlo: con $f(x) = x^2$, también $x = -4$ cumple $f(x + 1) = f(3)$.

**Un ejemplo muy simple de sobreyectividad.** Si $f(x + 1) = 2x$ para todo $x$, entonces $f$ es sobreyectiva: para obtener el valor $t$, toma $x = \frac t2$, y $f(\frac t2 + 1) = t$.

## Cómo se prueban

- **Inyectiva:** supón $f(a) = f(b)$. Mete $a$ y $b$ en la ecuación en un lugar donde aparezca dentro de $f$. Si del otro lado aparece $a$ "suelto", sale $a = b$.
- **Sobreyectiva:** busca una sustitución donde un lado sea $f(\text{algo})$ y el otro sea una expresión que recorre todos los reales.

## Cómo saber si lo hiciste bien

- ¿Probaste la inyectividad **antes** de cancelar alguna $f$?
- ¿Probaste la sobreyectividad (o al menos que existe el valor) **antes** de decir "sea $a$ con $f(a) = 0$"?
- ¿Verificaste la respuesta final?

## Ejemplo 1: la $f$ se cancela

**Problema.** $f: \mathbb R \to \mathbb R$ cumple $f(f(x)) = 2x - 1$ para todo $x$. Prueba que $f$ es biyectiva.

**Paso 1, inyectiva.** Supón $f(a) = f(b)$. Aplicando $f$ a ambos lados: $f(f(a)) = f(f(b))$. Por la ecuación: $2a - 1 = 2b - 1$. Así $a = b$. ✓

**Paso 2, sobreyectiva.** Queremos: para todo $t$ existe un valor de $f$ igual a $t$. El lado $2x - 1$ recorre todos los reales: con $x = \frac{t + 1}{2}$ da $t$. Entonces $f(f(x)) = t$, es decir, $f$ evaluada en el número $f(x)$ da $t$. ✓ $\blacksquare$

> **Qué aprender:** si $f \circ f$ es biyectiva, $f$ también. Es lo primero que se mira cuando aparece $f(f(x))$.

## Ejemplo 2: encontrar el cero

**Problema.** Halla todas las $f: \mathbb R \to \mathbb R$ **crecientes** con $f(x + f(y)) = f(x) + y$ para todo $x, y$.

**Paso 1, $x = 0$.** $f(f(y)) = f(0) + y$. El lado derecho recorre todos los reales, así que $f$ es biyectiva, con el mismo razonamiento del ejemplo 1: si $f(a) = f(b)$, aplicando $f$ sale $f(0) + a = f(0) + b$, o sea $a = b$ (inyectiva); y para cada $t$, tomando $y = t - f(0)$ queda $f(f(y)) = t$, así que $t$ es un valor de $f$ (sobreyectiva).

**Paso 2, elegir el cero.** Por sobreyectividad existe $a$ con $f(a) = 0$. Con $y = a$ en la ecuación original: $f(x + 0) = f(x) + a$, así que $a = 0$. Es decir, $f(0) = 0$.

**Paso 3, simplificar.** Del paso 1: $f(f(y)) = y$.

**Paso 4, aparece Cauchy.** En la ecuación original cambia $y$ por $f(y)$: $f(x + f(f(y))) = f(x) + f(y)$, y como $f(f(y)) = y$: $\;f(x + y) = f(x) + f(y)$.

**Paso 5, usar que es creciente.** Usamos un hecho que se prueba en la lección siguiente («Cauchy», ejemplo 2): una $f$ creciente con $f(x + y) = f(x) + f(y)$ es $f(x) = cx$ para alguna constante $c$. Entonces $f(f(x)) = c^2 x = x$, así que $c^2 = 1$, y como es creciente, $c = 1$.

**Paso 6, verificar.** $f(x) = x$: $\;x + y = x + y$. ✓ $\blacksquare$

> **Qué aprender:** con sobreyectividad, **elige el $a$ con $f(a) = 0$** y sustitúyelo.

## Ejemplo 3: sobreyectividad que sale de la nada

**Problema.** Halla todas las $f: \mathbb R \to \mathbb R$ con $f(f(x) + y) = 2x + f(f(y) - x)$ para todo $x, y$.

**Paso 1, hacer que el izquierdo sea constante.** Con $y = -f(x)$: $f(0) = 2x + f(f(-f(x)) - x)$.

**Paso 2, sobreyectiva.** Despejando: $f(\text{algo}) = f(0) - 2x$. Como $f(0) - 2x$ recorre todos los reales, $f$ es sobreyectiva.

**Paso 3, el cero.** Sea $a$ con $f(a) = 0$. Con $x = a$ en la original: $f(0 + y) = 2a + f(f(y) - a)$, o sea $f(y) = 2a + f(f(y) - a)$.

**Paso 4, cambiar de variable.** Como $f(y)$ toma cualquier valor, $z = f(y) - a$ también. Reescribe: $f(y) = z + a$, así que $z + a = 2a + f(z)$, es decir $f(z) = z - a$.

**Paso 5, forma y verificación.** $f(x) = x + c$ (con $c = -a$). Izquierda: $(x + c + y) + c = x + y + 2c$. Derecha: $2x + (y + c - x) + c = x + y + 2c$. ✓ Todas las $f(x) = x + c$ funcionan. $\blacksquare$

> **Qué aprender:** $y = -f(x)$ deja $f(0)$ de un lado y algo **lineal en $x$** del otro: eso prueba sobreyectividad.

## Ejemplo 4: en los naturales, con cuidado

**Problema.** Halla todas las $f: \mathbb N_0 \to \mathbb N_0$ con $f(f(n)) = n + 2$ para todo $n \ge 0$.

**Paso 1, aplicar $f$ otra vez.** $f(f(f(n)))$ se puede leer de dos formas: $f$ aplicada a $f(f(n)) = n + 2$, o $f(f(\cdot))$ aplicada a $f(n)$. Así $f(n + 2) = f(n) + 2$.

**Paso 2, todo depende de dos valores.** Con $a = f(0)$ y $b = f(1)$, subiendo de $2$ en $2$: $f(2m) = a + 2m$ y $f(2m + 1) = b + 2m$.

**Paso 3, $a$ par.** Si $a = 2k$: $f(a) = f(2k) = a + 2k = 4k$. Pero $f(a) = f(f(0)) = 2$, y $4k = 2$ no tiene solución entera. ✗

**Paso 4, $a$ impar.** Si $a = 2k + 1$: $f(a) = b + 2k = 2$. Con $b, k \ge 0$: o bien $k = 0, b = 2$, o bien $k = 1, b = 0$.

**Paso 5, las dos funciones.** $k = 0$: $f(2m) = 2m + 1$, $f(2m + 1) = 2m + 2$, o sea $f(n) = n + 1$. $\;k = 1$: $f(2m) = 2m + 3$, $f(2m + 1) = 2m$.

**Paso 6, verificar la segunda.** $f(f(2m)) = f(2m + 3) = 2m + 2$ ✓ y $f(f(2m+1)) = f(2m) = 2m + 3$ ✓. Las dos funcionan. $\blacksquare$

> **Qué aprender:** en los enteros la respuesta puede depender de la **paridad**. No supongas que es lineal.

## Errores típicos

- Cancelar $f$ sin haber probado inyectividad.
- Usar "existe $a$ con $f(a) = 0$" sin haber probado sobreyectividad.
- Probar inyectividad con un argumento que ya usa la respuesta.

## Inténtalo tú

$f: \mathbb R \to \mathbb R$ cumple $f(f(x)) = x + 1$ para todo $x$. Prueba que $f(x + 1) = f(x) + 1$ y calcula $f(0) + f(1)$ sabiendo que $f(0) = \frac12$.

<details><summary>Pista</summary>

Calcula $f(f(f(x)))$ de dos formas. Luego $f(1) = f(0) + 1$.

</details>

## Para profundizar

- Evan Chen, [Introduction to Functional Equations](https://web.evanchen.cc/handouts/FuncEq-Intro/FuncEq-Intro.pdf), secciones sobre inyectividad (en inglés).
- Evan Chen, [Monsters](https://web.evanchen.cc/handouts/Monsters/Monsters.pdf): qué pasa sin hipótesis de regularidad (en inglés).
