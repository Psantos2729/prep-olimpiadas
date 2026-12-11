# Operar con astucia

En olimpiada casi nunca hay calculadora, y las cuentas "a lo bruto" son largas y fáciles de equivocar. Esta lección enseña a **reacomodar** una cuenta para que salga de cabeza. No hay nada nuevo que memorizar: son las reglas de siempre, usadas a propósito.

## Las palabras que vamos a usar

- **Conmutar:** cambiar el orden. $3 + 8 = 8 + 3$ y $4 \cdot 25 = 25 \cdot 4$. Vale para sumas y para productos, **no** para restas ni divisiones.
- **Asociar:** cambiar cómo se agrupan. $(2 \cdot 7) \cdot 5 = 7 \cdot (2 \cdot 5)$. También solo para sumas y productos.
- **Distribuir:** repartir un producto sobre una suma o resta. $3 \cdot (30 - 1) = 3 \cdot 30 - 3 \cdot 1$.
- **Fracción** $\frac ab$: $a$ partes de tamaño $\frac1b$. **Simplificar:** dividir arriba y abajo entre el mismo número. $\frac{6}{8} = \frac34$.
- **Potencia** $a^n$: $a$ multiplicado por sí mismo $n$ veces. $2^5 = 32$.
- **Raíz cuadrada** $\sqrt{x}$: el número positivo que al cuadrado da $x$. $\sqrt{49} = 7$.
- **Comparar** dos números: decidir cuál es mayor. Se escribe $a < b$ ("$a$ es menor que $b$").

## Para qué sirve y cuál es el objetivo

El objetivo es **ver la cuenta antes de hacerla**: buscar un $10$, un $100$ o un factor que se cancele. Así se ahorra tiempo y se evitan errores.

**Un ejemplo muy simple.** $4 \cdot 37 \cdot 25$. Hacerlo en orden da $148 \cdot 25$, incómodo. Conmutando, $4 \cdot 25 = 100$, y $100 \cdot 37 = 3700$. Misma respuesta, sin esfuerzo.

## La receta

1. **Mira** la cuenta entera antes de empezar. ¿Hay números que juntos dan $10$, $100$ o $1000$? ($2 \cdot 5$, $4 \cdot 25$, $8 \cdot 125$.)
2. **Redondea** con la distributiva: $29 = 30 - 1$, $102 = 100 + 2$.
3. **Simplifica** fracciones **antes** de multiplicar.
4. Para **comparar**, lleva los números a la misma forma: mismo denominador, mismo exponente o misma base.
5. **Comprueba** con una estimación: ¿el resultado tiene el tamaño esperado?

## Cómo saber si lo hiciste bien

- ¿Usaste conmutar o asociar solo con sumas y productos?
- ¿Tu resultado tiene el tamaño que esperabas? ($3 \cdot 29$ debe estar cerca de $3 \cdot 30 = 90$.)
- Al comparar potencias o raíces, ¿llevaste ambas a la misma base o al mismo exponente?

## Ejemplo 1: redondear con la distributiva

**Problema.** Calcula $7 \cdot 99$ y $12 \cdot 102$ sin escribir la multiplicación larga.

**Paso 1, redondear.** $99$ está a $1$ de $100$: $99 = 100 - 1$. Y $102 = 100 + 2$.

**Paso 2, distribuir.** $7 \cdot 99 = 7 \cdot (100 - 1) = 700 - 7 = 693$. Y $12 \cdot 102 = 12 \cdot 100 + 12 \cdot 2 = 1200 + 24 = 1224$.

**Paso 3, comprobar el tamaño.** $7 \cdot 99$ debe ser un poco menos que $700$: $693$ ✓. $12 \cdot 102$, un poco más que $1200$: $1224$ ✓.

> **Qué aprender:** un número "feo" casi siempre está cerca de uno redondo. Escríbelo como redondo más o menos un poquito.

## Ejemplo 2: fracciones que se cancelan

**Problema.** Calcula $\frac{6}{35} \cdot \frac{14}{9} \cdot \frac{15}{4}$.

**Paso 1, no multiplicar todavía.** Si multiplicas arriba y abajo salen números grandes ($1260$ y $1260$). Mejor partir cada número en factores chicos: $6 = 2 \cdot 3$, $35 = 5 \cdot 7$, $14 = 2 \cdot 7$, $9 = 3 \cdot 3$, $15 = 3 \cdot 5$, $4 = 2 \cdot 2$.

**Paso 2, escribir todo junto.**
$$\frac{2 \cdot 3 \cdot 2 \cdot 7 \cdot 3 \cdot 5}{5 \cdot 7 \cdot 3 \cdot 3 \cdot 2 \cdot 2}.$$

**Paso 3, cancelar.** Arriba hay dos $2$, dos $3$, un $5$ y un $7$. Abajo, exactamente lo mismo. Todo se cancela y queda $1$.

> **Qué aprender:** simplificar antes de multiplicar convierte una cuenta grande en una de cabeza.

## Ejemplo 3: ordenar potencias

**Problema.** Ordena de menor a mayor: $2^{30}$, $3^{20}$, $10^{10}$.

**Paso 1, misma forma.** Los exponentes $30$, $20$ y $10$ son múltiplos de $10$. Usamos la regla $(a^m)^n = a^{mn}$ al revés: $2^{30} = (2^3)^{10} = 8^{10}$ y $3^{20} = (3^2)^{10} = 9^{10}$.

**Paso 2, comparar bases.** Ahora los tres tienen exponente $10$: $8^{10}$, $9^{10}$, $10^{10}$. Con el mismo exponente, gana la base más grande.

**Paso 3, respuesta.** $2^{30} < 3^{20} < 10^{10}$.

> **Qué aprender:** para comparar potencias, iguala los exponentes (o las bases) y compara lo que queda.

## Ejemplo 4: raíces y fracciones entre dos números

**Problema.** (a) ¿Qué es mayor, $\sqrt{50}$ o $7{,}1$? (b) Escribe tres fracciones que estén entre $\frac25$ y $\frac35$.

**Paso 1, raíces: elevar al cuadrado.** Comparar raíces es incómodo; comparar sus cuadrados es fácil. $(\sqrt{50})^2 = 50$ y $7{,}1^2 = 50{,}41$. Como $50 < 50{,}41$ y los dos son positivos, $\sqrt{50} < 7{,}1$.

**Paso 2, fracciones: agrandar el denominador.** Entre $\frac25$ y $\frac35$ no hay otra fracción con denominador $5$. Multiplicamos arriba y abajo por $4$: $\frac25 = \frac{8}{20}$ y $\frac35 = \frac{12}{20}$.

**Paso 3, leer las de en medio.** Entre $8$ y $12$ están $9$, $10$ y $11$: las fracciones $\frac{9}{20}$, $\frac{10}{20} = \frac12$ y $\frac{11}{20}$.

> **Qué aprender:** para comparar raíces, compara cuadrados. Para meter fracciones entre otras dos, agranda el denominador hasta que quepan.

## Ejemplo 5: el truco del telescopio

**Problema.** Calcula $\left(1 + \frac11\right)\left(1 + \frac12\right)\left(1 + \frac13\right) \cdots \left(1 + \frac19\right)$.

**Paso 1, escribir cada factor como fracción.** $1 + \frac11 = \frac21$, $1 + \frac12 = \frac32$, $1 + \frac13 = \frac43$, …, $1 + \frac19 = \frac{10}{9}$.

**Paso 2, ver el patrón.**
$$\frac21 \cdot \frac32 \cdot \frac43 \cdots \frac{10}{9}.$$
El $2$ de arriba del primero se cancela con el $2$ de abajo del segundo; el $3$ de arriba del segundo con el $3$ de abajo del tercero; y así.

**Paso 3, lo que sobra.** Solo sobreviven el $10$ de arriba del último y el $1$ de abajo del primero: el producto vale $10$.

> **Qué aprender:** cuando cada término "deshace" parte del anterior, casi todo se cancela. A eso se le llama **telescópico**, como un catalejo que se cierra.

## Inténtalo tú

Calcula $\left(1 - \frac12\right)\left(1 - \frac13\right)\left(1 - \frac14\right) \cdots \left(1 - \frac{1}{100}\right)$.

<details><summary>Pista</summary>

Cada factor es $\frac{k - 1}{k}$: $\frac12 \cdot \frac23 \cdot \frac34 \cdots \frac{99}{100}$. ¿Qué sobrevive?

</details>

## Para profundizar

- Apuntes de teoría de OMA Foros: [Teoría de números](https://omaforos.com.ar/viewforum.php?f=7).
- El mini proyecto clásico de **los cuatro cuatros**: escribe los números del $1$ al $20$ usando exactamente cuatro veces el $4$ y operaciones.
