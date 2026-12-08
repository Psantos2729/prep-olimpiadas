# Cómo redactar y cómo se puntúa

En olimpiada cada problema vale **7 puntos**. Una solución completa y bien escrita saca 7; una idea correcta pero incompleta suele sacar entre 0 y 2. La diferencia casi siempre está en la redacción.

## Las palabras que vamos a usar

- **Corrector:** la persona que lee y califica tu solución. Solo sabe lo que **escribiste**, no lo que pensaste.
- **Rúbrica:** la lista de avances que da puntos, con cuántos vale cada uno. Siempre suma $7$.
- **Lema:** un resultado pequeño que pruebas aparte para usarlo dentro de la prueba principal (como una "función auxiliar").
- **"Hallar todos":** pide **dos** cosas: (1) que los valores que das funcionan y (2) que no hay otros.
- **Divisor propio:** un divisor de $n$ distinto de $1$ y de $n$. Un número con divisor propio no es primo.
- **$n \in \{a, b, c\}$:** "$n$ es uno de los valores $a$, $b$ o $c$".

## Qué buscan los correctores

1. **La respuesta**, si el problema la pide, dicha al principio.
2. **Cada afirmación justificada.** "Es fácil ver que…" no justifica nada.
3. **Todos los casos.** Si divides en casos, di por qué no falta ninguno.
4. **Las dos direcciones.** Si piden "hallar todos los $n$ tales que…", hay que probar que esos $n$ funcionan **y** que no hay otros.
5. **Nada de más.** Lo que no se usa distrae y puede tener errores que restan.

## Una estructura que funciona

- **Respuesta** (si aplica).
- **Notación:** nombra lo que vas a usar.
- **Pasos** con su porqué, en orden. Si un paso es un resultado aparte, escríbelo como **lema** y pruébalo.
- **Conclusión:** repite lo que se pedía y di que quedó probado.

## Ejemplo 1: una solución floja y su arreglo

**Problema.** Halla todos los primos $p$ tales que $p + 2$ y $p + 4$ también son primos.

**Versión floja.** "Probando, $p = 3$ da $3, 5, 7$. Con otros no sale porque siempre hay uno divisible entre $3$. Respuesta: $3$."

**Qué le falta.** El "siempre hay uno divisible entre $3$" no está justificado, y tampoco que ese número no sea el propio $3$.

**Versión completa, paso a paso.**

*Paso 1, respuesta.* $p = 3$.

*Paso 2, funciona.* Con $p = 3$ salen $3, 5, 7$, los tres primos. ✓

*Paso 3, no hay otros.* Sea $p \ne 3$ un primo que funcione. Como $p + 4 = (p + 1) + 3$, los números $p$, $p+2$, $p+4$ dejan entre $3$ los mismos residuos que $p$, $p+2$, $p+1$: tres consecutivos (desordenados), que siempre son los residuos $0, 1, 2$. Así que **uno** de los tres es múltiplo de $3$.

*Paso 4, cuál.* Un primo que es múltiplo de $3$ tiene que ser $3$. No puede ser $p$ (supusimos $p \ne 3$). Si fuera $p + 2 = 3$, $p = 1$, que no es primo. Si fuera $p + 4 = 3$, $p = -1$, tampoco. Contradicción en todos los casos.

*Paso 5, cerrar.* El único primo es $p = 3$. $\blacksquare$

> **Qué aprender:** la idea era la misma en las dos versiones. Lo que da los 7 puntos es **justificar cada "siempre"** y cerrar todos los casos.

## Ejemplo 2: las dos direcciones

**Problema.** Halla todos los enteros $n$ tales que $n + 1$ divide a $n^2 + 1$.

**Solución.** *Respuesta: $n \in \{-3, -2, 0, 1\}$.*

*Solo pueden ser esos.* Queremos separar de $n^2 + 1$ un múltiplo de $n + 1$. Como $(n+1)(n-1) = n^2 - 1$, se tiene $n^2 + 1 = (n+1)(n-1) + 2$. Si $n + 1$ divide a $n^2 + 1$ y divide a $(n+1)(n-1)$, también divide a la **diferencia**, que es $2$. Los divisores de $2$ son $\pm 1, \pm 2$, así que $n + 1 \in \{1, -1, 2, -2\}$, o sea $n \in \{0, -2, 1, -3\}$.

*Todos funcionan.* $n = 0$: $1 \mid 1$. $\;n = -2$: $-1 \mid 5$. $\;n = 1$: $2 \mid 2$. $\;n = -3$: $-2 \mid 10$. $\blacksquare$

> **Qué aprender:** la primera parte solo dice que **no hay otros**. Sin la verificación, la solución está incompleta y pierde puntos, aunque aquí todos los candidatos funcionaran.

## Ejemplo 3: califica una solución con la rúbrica

**Problema.** Prueba que si $p \ge 5$ es primo, entonces $24 \mid p^2 - 1$.

**Rúbrica.** Factorizar $p^2 - 1 = (p-1)(p+1)$: 1 punto. Probar $8 \mid (p-1)(p+1)$: 3 puntos. Probar $3 \mid (p-1)(p+1)$: 2 puntos. Concluir $24$ porque $\gcd(3, 8) = 1$: 1 punto.

**Solución de un alumno.** "$p^2 - 1 = (p-1)(p+1)$. Como $p$ es impar, $p - 1$ y $p + 1$ son pares consecutivos, y uno de ellos es múltiplo de $4$, así que el producto es múltiplo de $8$. También es múltiplo de $3$. Como $8 \cdot 3 = 24$, listo."

**Calificación, criterio por criterio.**
- Factorizar: lo hizo. **1 de 1**.
- El factor $8$: "pares consecutivos, uno múltiplo de $4$" da $2 \cdot 4 = 8$. Justificado. **3 de 3**.
- El factor $3$: solo dice "también es múltiplo de $3$", sin porqué. **0 de 2**.
- Concluir: multiplicar $8 \cdot 3$ está bien porque $3$ y $8$ no comparten factores (convenía decirlo). **1 de 1**.
- Total: **5 de 7**.

**El arreglo.** "Entre $p-1$, $p$, $p+1$ hay un múltiplo de $3$ y no es $p$, porque $p \ge 5$ es primo."

> **Qué aprender:** un criterio cuenta solo si **lo que escribiste** lo justifica, no si "lo tenías en la cabeza". Así se califica en olimpiada, y así debes calificarte aquí.

## Ejemplo 4: separar un lema

**Problema.** Prueba que si $a^2 + b^2$ es múltiplo de $3$, entonces $a$ y $b$ lo son.

**Solución.** *Lema: un cuadrado deja residuo $0$ o $1$ entre $3$, y deja $0$ solo si el número es múltiplo de $3$.* (Se prueba con los casos de la lección «Casos y paridad», ejemplo 2: $(3k)^2 = 3(3k^2)$ deja residuo $0$; $(3k+1)^2 = 3(3k^2+2k)+1$ y $(3k+2)^2 = 3(3k^2+4k+1)+1$ dejan residuo $1$. Así el residuo es $0$ justo cuando el número es $3k$.)

*Paso 1, combinaciones.* Por el lema, $a^2$ y $b^2$ dejan residuo $0$ o $1$ cada uno. Las cuatro combinaciones dan para $a^2 + b^2$ los residuos $0 + 0 = 0$, $0 + 1 = 1$, $1 + 0 = 1$ y $1 + 1 = 2$.

*Paso 2, filtrar.* "Múltiplo de $3$" es residuo $0$, y solo la primera combinación lo da. Entonces $a^2$ y $b^2$ dejan residuo $0$.

*Paso 3, volver a $a$ y $b$.* Por la segunda parte del lema, $3 \mid a$ y $3 \mid b$. $\blacksquare$

> **Qué aprender:** sacar el lema aparte hace la prueba principal **corta y fácil de revisar**, y el corrector puede darte sus puntos aunque falle otra parte.

## Cómo se reparten los puntos

Los correctores usan una **rúbrica**: una lista de avances con sus puntos, como la del ejemplo 3. En esta app calificas tus demostraciones con rúbricas así. **Sé estricto contigo.**

## Después de resolver

Compara tu solución con la modelo o con las del foro (OMA Foros o AoPS), y reescríbela si hace falta. Es la forma más rápida de mejorar.

## Inténtalo tú

Escribe una solución completa, con la estructura de arriba, para: *halla todos los primos $p$ tales que $p^2 + 2$ también es primo.* Luego compárala con el ejemplo 1: ¿justificaste los dos sentidos?

<details><summary>Pista</summary>

Mira los residuos entre $3$. ¿Qué pasa con $p^2 + 2$ si $p \ne 3$?

</details>

## Para profundizar

- Evan Chen, [Remarks on English](https://web.evanchen.cc/handouts/english/english.pdf): consejos de estilo para soluciones.
- AoPS, [How to write a solution](https://aops.com/news/articles/how-to-write-a-solution).
- Rúbrica real de la [USAMO 2003](https://web.evanchen.cc/upload/usamo-2003-rubric.pdf).
