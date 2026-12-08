# Qué es una demostración

En la escuela casi siempre basta con dar la respuesta. En olimpiada no: hay que **convencer** a quien califica de que la respuesta es correcta **siempre**, sin dejar huecos. Ese texto que convence se llama **demostración** (o **prueba**). Esta lección explica qué es, con qué palabras se escribe y cómo revisar la tuya.

## Las palabras que vamos a usar

- **Afirmación (o enunciado):** una frase que es verdadera o falsa, sin término medio. "$7$ es primo" es una afirmación; "calcula $7^2$" no lo es.
- **Demostración:** una cadena de pasos en la que **cada paso** se justifica con algo que ya sabemos: lo que dice el problema, un paso anterior o un hecho conocido (por ejemplo, "un número par más uno es impar"). Termina cuando llegas exactamente a lo que te pidieron.
- **Hipótesis:** lo que el problema te **da** como cierto. Es tu material de trabajo.
- **Conclusión:** lo que debes **probar**. Es tu meta.
- **Entero:** un número sin decimales: $\dots, -2, -1, 0, 1, 2, \dots$
- **Par / impar:** $n$ es **par** si $n = 2k$ para algún entero $k$; es **impar** si $n = 2k + 1$. Escribirlo así convierte una palabra en algo con qué hacer cuentas.
- **Para todo** (se escribe a veces $\forall$): la afirmación debe cumplirse **sin importar** qué valor elijas. Se prueba trabajando con un valor **cualquiera**, sin escoger uno concreto.
- **Existe** ($\exists$): basta con que haya **al menos un** valor que funcione. Se prueba mostrando uno y comprobándolo.
- **Contraejemplo:** un caso concreto donde un "para todo" falla. Uno solo basta para mostrar que es falso.
- **$a \mid b$** se lee "$a$ divide a $b$": $b$ es múltiplo de $a$. Por ejemplo $3 \mid 12$.
- **$\blacksquare$** se pone al final de una demostración: "listo, queda probado".

## Para qué sirve y cuál es el objetivo

Probar casos sueltos ($n = 1, 2, 3$) te da **ideas**, pero no certeza: el caso $n = 1000$ podría fallar. Una demostración trabaja con un $n$ cualquiera, así que vale para **todos** a la vez.

**Un ejemplo muy simple.** "La suma de dos pares es par". Probar $2 + 4 = 6$ no basta: es un solo caso. Una demostración dice: "sean $2a$ y $2b$ dos pares cualesquiera; su suma es $2a + 2b = 2(a + b)$, que es $2$ por un entero, o sea par". Como $a$ y $b$ eran **cualesquiera**, vale para todos los pares a la vez.

**El objetivo** siempre es el mismo: llegar desde la hipótesis hasta la conclusión con pasos que nadie pueda discutir.

## La receta

1. **Separa** hipótesis y conclusión, y escríbelas aparte.
2. **Traduce** palabras a ecuaciones: "impar" → $2k+1$, "múltiplo de $5$" → $5m$.
3. **Explora** con números pequeños para entender qué pasa (esto va en tu borrador, no en la prueba).
4. **Conecta:** haz cuentas desde la hipótesis buscando que aparezca la conclusión.
5. **Escribe** limpio: cada renglón con su porqué, y termina diciendo la conclusión con las mismas palabras del problema.

## Cómo saber si lo hiciste bien

- ¿Cada paso se puede justificar si alguien pregunta "¿por qué?"?
- ¿Nombraste todo lo que usaste? (Por ejemplo "sea $k$ un entero tal que…".)
- ¿Trabajaste con un valor **cualquiera** y no con ejemplos?
- ¿El último renglón dice **exactamente** la conclusión?
- Si pedían "hallar todos", ¿probaste **las dos** cosas: que tus valores funcionan y que ningún otro funciona?

## Ejemplo 1: el cuadrado de un impar

**Problema.** Prueba que si $n$ es impar, entonces $n^2$ es impar.

**Paso 1, separar.** Hipótesis: $n$ es impar. Conclusión: $n^2$ es impar.

**Paso 2, traducir.** "Impar" significa $n = 2k + 1$ para algún entero $k$. Para la meta, necesitamos escribir $n^2$ como $2 \cdot (\text{entero}) + 1$.

**Paso 3, conectar.** Elevamos al cuadrado: $n^2 = (2k+1)^2 = 4k^2 + 4k + 1$. Sacamos $2$ de factor común en los dos primeros términos:
$$n^2 = 2(2k^2 + 2k) + 1.$$

**Paso 4, comprobar la forma.** $2k^2 + 2k$ es un entero (se arma con enteros sumando y multiplicando). Así $n^2 = 2 \cdot (\text{entero}) + 1$, que es la definición de impar. $\blacksquare$

> **Qué aprender:** la palabra "impar" no sirve para calcular; $2k+1$ sí. Traducir es la mitad del trabajo.

## Ejemplo 2: sumas de dos cuadrados

**Problema.** Prueba que si $m$ y $n$ son sumas de dos cuadrados de enteros, entonces $mn$ también lo es.

**Paso 1, entender.** "Suma de dos cuadrados" significa algo como $5 = 1^2 + 2^2$. Hipótesis: $m = a^2 + b^2$ y $n = c^2 + d^2$ con $a, b, c, d$ enteros. Meta: encontrar enteros $x, y$ con $mn = x^2 + y^2$.

**Paso 2, explorar.** $5 = 1^2 + 2^2$ y $13 = 2^2 + 3^2$. Su producto es $65$, y $65 = 4^2 + 7^2$. ¿Se pueden armar $4$ y $7$ con $a=1, b=2, c=2, d=3$? Probando combinaciones: $ad + bc = 3 + 4 = 7$ y $ac - bd = 2 - 6 = -4$. ¡Salen los dos! (El signo no importa al elevar al cuadrado.)

**Paso 3, conjetura.** $(a^2+b^2)(c^2+d^2) = (ac - bd)^2 + (ad + bc)^2$.

**Paso 4, comprobar la identidad.** Lado izquierdo: $a^2c^2 + a^2d^2 + b^2c^2 + b^2d^2$. Lado derecho: $(a^2c^2 - 2abcd + b^2d^2) + (a^2d^2 + 2abcd + b^2c^2)$. Los $2abcd$ se cancelan y quedan los mismos cuatro términos. ✓

**Paso 5, cerrar.** $x = ac - bd$ e $y = ad + bc$ son enteros, y $mn = x^2 + y^2$. $\blacksquare$

> **Qué aprender:** los casos pequeños sirven para **encontrar** la idea; la prueba es la identidad general.

## Ejemplo 3: existe, aunque no sepamos cuál

**Problema.** Prueba que existen números irracionales $a$ y $b$ tales que $a^b$ es racional.

**Paso 1, palabras.** **Racional** = se puede escribir como fracción de enteros ($\frac{3}{4}$, $2$). **Irracional** = no se puede ($\sqrt2$, $\pi$). Es un "existe": basta un par $a, b$.

**Paso 2, el candidato.** Considera $x = \sqrt2^{\sqrt2}$. No sabemos si $x$ es racional o no, pero **una** de las dos cosas es cierta. Revisamos ambas.

**Paso 3, caso A: $x$ racional.** Entonces $a = \sqrt2$, $b = \sqrt2$ funcionan: ambos irracionales y $a^b = x$ racional.

**Paso 4, caso B: $x$ irracional.** Toma $a = x$, $b = \sqrt2$. Usando $(u^v)^w = u^{vw}$: $\;a^b = \sqrt2^{\sqrt2 \cdot \sqrt2} = \sqrt2^{\,2} = 2$, racional.

**Paso 5, cerrar.** En cualquiera de los dos casos existe el par buscado. $\blacksquare$

> **Qué aprender:** para un "existe" a veces basta probar que **alguno de dos candidatos** funciona, sin saber cuál.

## Ejemplo 4: un contraejemplo

**Afirmación (falsa).** Si $p$ es primo, entonces $2^p - 1$ es primo.

**Paso 1, explorar.** $p = 2, 3, 5, 7$ dan $3, 7, 31, 127$: todos primos. Parece cierta…

**Paso 2, seguir buscando.** $p = 11$: $2^{11} - 1 = 2047$. Probamos dividir entre primos: $2047 = 23 \cdot 89$. No es primo.

**Paso 3, conclusión.** Un solo caso que falla basta para mostrar que el "para todo" es falso. $\blacksquare$

> **Qué aprender:** que muchos casos funcionen **no** prueba nada. Otro clásico: $n^2 + n + 41$ es primo para $n = 0, \dots, 39$, pero con $n = 40$ da $41^2$.

## Ejemplo 5: explorar, adivinar y probar las dos direcciones

**Problema.** Halla todos los enteros positivos $n$ tales que $n^4 + 4$ es primo.

**Paso 1, explorar.** $n = 1, 2, 3, 4, 5$ dan $5, 20, 85, 260, 629 = 17 \cdot 37$. Solo $n = 1$ da primo. Conjetura: la respuesta es $n = 1$.

**Paso 2, idea.** Si casi nunca es primo, quizá se **factoriza**. Truco: sumar y restar $4n^2$ para formar un cuadrado perfecto:
$$n^4 + 4 = n^4 + 4n^2 + 4 - 4n^2 = (n^2 + 2)^2 - (2n)^2.$$

**Paso 3, diferencia de cuadrados.** $u^2 - v^2 = (u - v)(u + v)$, así que $n^4 + 4 = (n^2 - 2n + 2)(n^2 + 2n + 2)$. Revisa con $n = 3$: $5 \cdot 17 = 85$. ✓

**Paso 4, ningún otro funciona.** Para $n \ge 2$, el factor chico es $n^2 - 2n + 2 = (n-1)^2 + 1 \ge 2$, y el grande es aún mayor. Un número que es producto de dos enteros mayores que $1$ no es primo.

**Paso 5, $n = 1$ sí funciona.** $1 + 4 = 5$, primo. Respuesta: $n = 1$. $\blacksquare$

> **Qué aprender:** "hallar todos" son **dos** pruebas: que tus valores funcionan y que ningún otro funciona.

## Ejemplo 6: un "para todo" con un $n$ cualquiera

**Problema.** Prueba que para todo entero $n$, el número $n^2 + 3n + 5$ no es múltiplo de $121$.

**Paso 1, preparar un cuadrado.** $121 = 11 \cdot 11$, un cuadrado. Nos conviene que en la expresión también aparezca un cuadrado. Multiplicamos por $4$ (así el $n^2$ pasa a ser $4n^2 = (2n)^2$) y acomodamos:
$$4(n^2 + 3n + 5) = 4n^2 + 12n + 20 = \underbrace{4n^2 + 12n + 9}_{(2n+3)^2} + 11 = (2n + 3)^2 + 11.$$
Comprueba el binomio: $(2n+3)^2 = 4n^2 + 12n + 9$. Guarda esta igualdad: la usaremos en los pasos 2, 3 y 4.

**Una regla que vamos a usar dos veces.** Si un número $d$ divide a $A$ y también divide a $B$, entonces divide a su resta $A - B$. Razón: si $A = d \cdot a$ y $B = d \cdot b$, entonces $A - B = d\,(a - b)$, que es múltiplo de $d$.

**Paso 2, suponer lo contrario.** Supón que $121 \mid n^2 + 3n + 5$. Si $121$ divide a un número, divide también a $4$ veces ese número. Por el paso 1, $4(n^2 + 3n + 5)$ es lo mismo que $(2n+3)^2 + 11$. Así obtenemos el dato central:
$$121 \mid (2n+3)^2 + 11. \qquad (\star)$$

**Paso 3, bajar a $11$.** Como $121 = 11 \cdot 11$, todo múltiplo de $121$ es múltiplo de $11$; de $(\star)$ sale $11 \mid (2n+3)^2 + 11$. También $11 \mid 11$. Por la regla de la resta, $11$ divide a $\big((2n+3)^2 + 11\big) - 11 = (2n+3)^2$. Ahora usa el hecho de la lección «Antes de empezar» (su ejemplo 4): si un primo divide a un producto, divide a uno de los factores. Aquí el producto es $(2n+3) \cdot (2n+3)$ y $11$ es primo, así que $11 \mid 2n + 3$.

**Paso 4, volver a $121$.** Que $11 \mid 2n + 3$ (paso 3) significa que $2n + 3 = 11t$ para algún entero $t$. Elevando al cuadrado: $(2n+3)^2 = 121\,t^2$, así que $121 \mid (2n+3)^2$. Junta esto con $(\star)$ del paso 2, que dice $121 \mid (2n+3)^2 + 11$. Por la regla de la resta, $121$ divide a
$$\big((2n+3)^2 + 11\big) - (2n+3)^2 = 11.$$
Pero $121$ no puede dividir a $11$, que es más chico y positivo. Es falso.

**Paso 5, cerrar.** Suponer lo contrario llevó a algo falso, así que $121$ nunca divide a $n^2 + 3n + 5$. $\blacksquare$

> **Qué aprender:** trabajaste con un $n$ **arbitrario**. El truco fue pasar por $11$ y luego volver a $121$, usando dos veces el mismo dato $(\star)$. Y usaste "suponer lo contrario", el tema de la lección siguiente.

## Inténtalo tú

Prueba que $n^4 + 4^n$ no es primo para ningún entero $n > 1$.

<details><summary>Pista</summary>

Si $n$ es par, $n^4$ y $4^n$ son pares, así que la suma es par y mayor que $2$. Si $n = 2k+1$, escribe $4^n = 4 \cdot 4^{2k} = 4\,(2^k)^4$ y llama $b = 2^k$. El ejemplo 5 sumó y restó $4n^2$ para $n^4 + 4$, que es el caso $b = 1$. Con $b$ cualquiera, suma y resta $4n^2b^2$:
$$n^4 + 4b^4 = (n^2 + 2b^2)^2 - (2nb)^2 = (n^2 - 2nb + 2b^2)(n^2 + 2nb + 2b^2).$$
Falta ver que el factor chico, $(n - b)^2 + b^2$, es mayor que $1$.

</details>

## Para profundizar

- Evan Chen, [Intro to Proofs for the Morbidly Curious](https://web.evanchen.cc/handouts/NaturalProof/NaturalProof.pdf) (en inglés).
- Evan Chen, [guía para principiantes](https://web.evanchen.cc/wherestart.html): cómo practicar y comparar tus soluciones.
