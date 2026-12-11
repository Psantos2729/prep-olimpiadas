# Residuos cuadráticos y el símbolo de Legendre

¿Cuándo tiene solución $x^2 \equiv a \pmod p$? La pregunta parece técnica, pero decide muchísimos problemas: si $n^2 + 1$ puede ser múltiplo de $7$, si una ecuación tiene soluciones enteras, qué primos dividen a una expresión. Esta lección da el lenguaje y las tres herramientas para contestarla.

## Las palabras que vamos a usar

- **Residuo cuadrático módulo $p$** ($p$ primo impar): un número $a$, no múltiplo de $p$, para el que existe $x$ con $x^2 \equiv a \pmod p$. Si no existe, $a$ es **no residuo**.
- **Símbolo de Legendre** $\left(\frac{a}{p}\right)$: vale $1$ si $a$ es residuo, $-1$ si es no residuo y $0$ si $p \mid a$. Es solo una notación; no es una fracción.
- **Cuadrados módulo $m$:** la lista de restos que dejan $x^2$ al dividir entre $m$. Módulo $4$ son $\{0, 1\}$; módulo $8$ (para impares) solo $1$.

## Las tres herramientas

1. **La mitad.** Módulo un primo impar $p$ hay exactamente $\frac{p-1}{2}$ residuos y $\frac{p-1}{2}$ no residuos entre $1, \dots, p - 1$. (Porque $x^2 \equiv (-x)^2$: los cuadrados vienen en parejas.)
2. **Criterio de Euler.** $\left(\frac{a}{p}\right) \equiv a^{\frac{p-1}{2}} \pmod p$. Consecuencias: el símbolo es **multiplicativo**, $\left(\frac{ab}{p}\right) = \left(\frac{a}{p}\right)\left(\frac{b}{p}\right)$, y $\left(\frac{-1}{p}\right) = 1$ exactamente cuando $p \equiv 1 \pmod 4$.
3. **Reciprocidad cuadrática.** Para primos impares distintos $p$, $q$: $\left(\frac{p}{q}\right)\left(\frac{q}{p}\right) = (-1)^{\frac{p-1}{2}\cdot\frac{q-1}{2}}$. Es decir, los dos símbolos son iguales salvo cuando $p \equiv q \equiv 3 \pmod 4$, y entonces son opuestos. Además $\left(\frac{2}{p}\right) = 1$ exactamente cuando $p \equiv \pm 1 \pmod 8$.

**Un ejemplo muy simple.** Módulo $7$: $1^2 = 1$, $2^2 = 4$, $3^2 = 9 \equiv 2$, y $4, 5, 6$ repiten ($4^2 \equiv 2$, $5^2 \equiv 4$, $6^2 \equiv 1$). Residuos: $\{1, 2, 4\}$, justo $\frac{7-1}{2} = 3$. No residuos: $\{3, 5, 6\}$. Euler con $a = 3$: $3^3 = 27 \equiv -1$. ✓

## Para qué sirve y cuál es el objetivo

Para decidir si una congruencia cuadrática tiene solución **sin probar todos los casos**, y para probar que ciertos primos no dividen a $x^2 + k$. El objetivo es reducir todo a símbolos de $-1$, de $2$ y de primos, y calcularlos con Euler o con reciprocidad.

## La receta

1. Para módulos chicos, haz la tabla de cuadrados.
2. Para un primo grande, factoriza $a$ y usa que el símbolo es multiplicativo.
3. Calcula $\left(\frac{-1}{p}\right)$ y $\left(\frac{2}{p}\right)$ con sus reglas, y los primos impares con reciprocidad (dando vuelta el símbolo y reduciendo).
4. Para "$p \mid x^2 + k$", traduce: $-k$ es residuo módulo $p$.

## Cómo saber si lo hiciste bien

- El resultado de un símbolo es $1$, $-1$ o $0$.
- Comprueba con un cuadrado concreto: si dices que $a$ es residuo, busca el $x$.
- En una tabla módulo $p$ debe haber exactamente $\frac{p-1}{2}$ residuos no nulos.

## Ejemplo 1: cuadrados módulo 8

**Problema.** Prueba que ningún número de la forma $8k + 7$ es suma de tres cuadrados.

**Paso 1, tabla.** $x^2 \bmod 8$ para $x = 0, \dots, 7$: $0, 1, 4, 1, 0, 1, 4, 1$. Solo salen $0$, $1$, $4$.

**Paso 2, sumas de tres.** Clasifica por cuántos $4$ usas. Sin ningún $4$: tres sumandos de $\{0, 1\}$ dan $0, 1, 2, 3$. Con un $4$: $4 + \{0, 1, 2\}$ da $4, 5, 6$. Con dos $4$: $8 + \{0, 1\} \equiv 0, 1$. Con tres: $12 \equiv 4$. En total salen $0, 1, 2, 3, 4, 5, 6$: nunca $7$.

**Paso 3, conclusión.** Un número $\equiv 7 \pmod 8$ no es suma de tres cuadrados.

> **Qué aprender:** con módulos chicos, una tabla de cuadrados decide.

## Ejemplo 2: el criterio de Euler

**Problema.** ¿Es $5$ residuo cuadrático módulo $11$?

**Paso 1, Euler.** $5^{\frac{11-1}{2}} = 5^5 \pmod{11}$.

**Paso 2, calcular.** $5^2 = 25 \equiv 3$, $5^4 \equiv 9$, $5^5 \equiv 45 \equiv 1$.

**Paso 3, conclusión.** Es residuo. De hecho $4^2 = 16 \equiv 5$. ✓

> **Qué aprender:** Euler convierte la pregunta en una potencia, que sabes calcular.

## Ejemplo 3: el $-1$

**Problema.** ¿Para qué primos $p$ hay un $n$ con $p \mid n^2 + 1$?

**Paso 1, traducir.** $n^2 \equiv -1 \pmod p$: $-1$ debe ser residuo.

**Paso 2, Euler.** $(-1)^{\frac{p-1}{2}}$ es $1$ si $\frac{p-1}{2}$ es par, es decir si $p \equiv 1 \pmod 4$.

**Paso 3, el caso $p = 2$.** $2 \mid 1^2 + 1$. Así: $p = 2$ o $p \equiv 1 \pmod 4$.

> **Qué aprender:** "$p$ divide a $n^2 + k$" es "$-k$ es residuo módulo $p$".

## Ejemplo 4: reciprocidad

**Problema.** Calcula $\left(\frac{3}{13}\right)$ y $\left(\frac{7}{19}\right)$.

**Paso 1, $3$ y $13$.** $13 \equiv 1 \pmod 4$: los símbolos son iguales. $\left(\frac{3}{13}\right) = \left(\frac{13}{3}\right) = \left(\frac{1}{3}\right) = 1$. (Comprobación: $4^2 = 16 \equiv 3$.)

**Paso 2, $7$ y $19$.** Los dos son $\equiv 3 \pmod 4$: los símbolos son opuestos. $\left(\frac{7}{19}\right) = -\left(\frac{19}{7}\right) = -\left(\frac{5}{7}\right)$. Y $5$ no está en $\{1, 2, 4\}$: $\left(\frac57\right) = -1$. Así $\left(\frac{7}{19}\right) = 1$.

**Paso 3, comprobar.** $8^2 = 64 = 3 \cdot 19 + 7$. ✓

> **Qué aprender:** reciprocidad cambia un módulo grande por uno chico.

## Ejemplo 5: una ecuación sin soluciones

**Problema.** Prueba que $x^2 - 3y^2 = 2$ no tiene soluciones enteras.

**Paso 1, mirar módulo 3.** $x^2 \equiv 2 \pmod 3$.

**Paso 2, cuadrados módulo 3.** Solo $0$ y $1$. El $2$ no aparece.

**Paso 3, conclusión.** No hay soluciones.

> **Qué aprender:** elige el módulo que hace desaparecer un término ($3y^2$ aquí).

## Inténtalo tú

¿Existe $n$ con $n^2 \equiv 2 \pmod{17}$? ¿Y módulo $13$?

<details><summary>Pista</summary>

$\left(\frac{2}{p}\right) = 1$ cuando $p \equiv \pm 1 \pmod 8$. $17 \equiv 1$ y $13 \equiv 5 \pmod 8$.

</details>

## Para profundizar

- Apunte de OMA Foros: [Primos $4k+1$ y $4k+3$](https://omaforos.com.ar/viewtopic.php?t=5227).
- Yufei Zhao, [Modular Arithmetic](https://yufeizhao.com/olympiad/mod2.pdf) (en inglés).
