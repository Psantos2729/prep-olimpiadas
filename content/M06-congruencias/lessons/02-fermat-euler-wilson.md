# Fermat, Euler y Wilson

¿Cuál es el resto de $3^{100}$ al dividir entre $7$? Calcular $3^{100}$ es imposible a mano, pero el resto sale en dos renglones. Esta lección explica cómo, empezando por la notación de **congruencias**.

## Las palabras que vamos a usar

- **$a \equiv b \pmod m$** (se lee "$a$ es congruente con $b$ módulo $m$"): $a$ y $b$ dejan el **mismo resto** al dividir entre $m$. Equivale a $m \mid a - b$. Ejemplo: $17 \equiv 2 \pmod 5$, porque los dos dejan resto $2$ (y $5 \mid 15$).
- **Reducir módulo $m$:** cambiar un número por su resto. $100 \equiv 2 \pmod 7$ porque $100 = 14 \cdot 7 + 2$.
- **Operar con congruencias:** si $a \equiv b$ y $c \equiv d \pmod m$, entonces $a + c \equiv b + d$, $\;ac \equiv bd$ y $a^k \equiv b^k$. Es decir, **puedes reducir en cualquier momento**.
- **Dividir** solo se puede entre números **primos con** $m$. ($2 \cdot 3 \equiv 2 \cdot 0 \pmod 6$, pero $3 \not\equiv 0$.)
- **Inverso** de $a$ módulo $m$: un número $b$ con $ab \equiv 1 \pmod m$. Ejemplo: $3 \cdot 5 = 15 \equiv 1 \pmod 7$, así que $5$ es el inverso de $3$ módulo $7$.
- **$\varphi(m)$** (función de Euler): cuántos números de $1$ a $m$ son primos con $m$. $\varphi(10) = 4$ (son $1, 3, 7, 9$). Si $p$ es primo, $\varphi(p) = p - 1$.

**Un ejemplo muy simple de operar.** ¿Resto de $23 \cdot 45$ entre $7$? $23 \equiv 2$ y $45 \equiv 3$, así que $23 \cdot 45 \equiv 2 \cdot 3 = 6 \pmod 7$. Comprobación: $1035 = 147 \cdot 7 + 6$. ✓

## Los tres teoremas

- **Pequeño teorema de Fermat.** Si $p$ es primo y $p \nmid a$: $\;a^{p-1} \equiv 1 \pmod p$. Para todo $a$: $a^p \equiv a \pmod p$.
- **Teorema de Euler.** Si $\gcd(a, m) = 1$: $\;a^{\varphi(m)} \equiv 1 \pmod m$. Para calcular $\varphi$: si $m = p^k$, $\varphi(m) = p^k - p^{k-1}$; y si $m = rs$ con $\gcd(r, s) = 1$, $\varphi(m) = \varphi(r)\varphi(s)$.
- **Teorema de Wilson.** $p$ es primo si y solo si $(p - 1)! \equiv -1 \pmod p$.

**Un ejemplo muy simple de Fermat.** Con $p = 5$, $a = 2$: $2^4 = 16 = 3 \cdot 5 + 1 \equiv 1 \pmod 5$. ✓ **De Wilson:** con $p = 5$, $4! = 24 = 5 \cdot 5 - 1 \equiv -1$. ✓

## Para qué sirve y cuál es el objetivo

Fermat y Euler dicen que las potencias **se repiten en ciclos**: el exponente solo importa módulo $p - 1$ (o módulo $\varphi(m)$). El objetivo es bajar exponentes enormes a exponentes chicos.

## La receta

1. Reduce la base módulo $m$.
2. Calcula $p - 1$ (o $\varphi(m)$) y reduce el exponente: divide y quédate con el resto.
3. Calcula la potencia chica que queda, reduciendo en cada paso.

## Cómo saber si lo hiciste bien

- ¿La base es prima con el módulo? Si no, Fermat/Euler no se aplican directo.
- ¿Reduciste el exponente módulo $p - 1$ (no módulo $p$)?
- Comprueba con una potencia chica que el ciclo es el que dices.

## Ejemplo 1: reducir el exponente

**Problema.** Halla el resto de $3^{100}$ al dividir entre $7$.

**Paso 1, Fermat.** $7$ es primo y $7 \nmid 3$: $\;3^6 \equiv 1 \pmod 7$.

**Paso 2, partir el exponente.** $100 = 6 \cdot 16 + 4$, así que $3^{100} = (3^6)^{16} \cdot 3^4$.

**Paso 3, reducir.** $(3^6)^{16} \equiv 1^{16} = 1$. Queda $3^4 = 81 = 11 \cdot 7 + 4 \equiv 4$.

**Paso 4, respuesta.** El resto es $4$. $\blacksquare$

> **Qué aprender:** el exponente solo importa **módulo $p - 1$**.

## Ejemplo 2: las dos últimas cifras

**Problema.** Halla las dos últimas cifras de $13^{2026}$.

**Paso 1, traducir.** Las dos últimas cifras son el resto al dividir entre $100$.

**Paso 2, $\varphi(100)$.** $100 = 4 \cdot 25$ con $\gcd(4, 25) = 1$. $\varphi(4) = 4 - 2 = 2$, $\varphi(25) = 25 - 5 = 20$. Así $\varphi(100) = 40$.

**Paso 3, Euler.** $\gcd(13, 100) = 1$, así que $13^{40} \equiv 1$. Como $2026 = 40 \cdot 50 + 26$: $13^{2026} \equiv 13^{26}$.

**Paso 4, cuadrados sucesivos** (cada uno es el cuadrado del anterior, reducido):
- $13^2 = 169 \equiv 69$
- $13^4 \equiv 69^2 = 4761 \equiv 61$
- $13^8 \equiv 61^2 = 3721 \equiv 21$
- $13^{16} \equiv 21^2 = 441 \equiv 41$

**Paso 5, juntar.** $26 = 16 + 8 + 2$: $\;13^{26} \equiv 41 \cdot 21 \cdot 69$. Primero $41 \cdot 21 = 861 \equiv 61$; luego $61 \cdot 69 = 4209 \equiv 9$.

**Paso 6, respuesta.** Las dos últimas cifras son $09$. $\blacksquare$

> **Qué aprender:** Euler reduce el exponente; los **cuadrados sucesivos** calculan rápido lo que queda.

## Ejemplo 3: por qué vale Wilson

**Problema.** Explica por qué $(p - 1)! \equiv -1 \pmod p$ si $p$ es primo.

**Paso 1, inversos.** Cada $a \in \{1, \dots, p - 1\}$ tiene un inverso $b$ en ese mismo conjunto (como $\gcd(a, p) = 1$, Bézout da enteros $x, y$ con $ax + py = 1$; entonces $ax \equiv 1 \pmod p$, y el resto de $x$ entre $p$ es el inverso $b$).

**Paso 2, ¿quién es su propio inverso?** $a \cdot a \equiv 1$ significa $p \mid a^2 - 1 = (a - 1)(a + 1)$. Como $p$ es primo, $p \mid a - 1$ o $p \mid a + 1$: $a = 1$ o $a = p - 1$.

**Paso 3, emparejar.** Los demás números ($2, \dots, p - 2$) se agrupan en parejas $\{a, b\}$ con $ab \equiv 1$. Su producto total es $\equiv 1$.

**Paso 4, multiplicar todo.** $(p - 1)! \equiv 1 \cdot (\text{parejas}) \cdot (p - 1) \equiv 1 \cdot 1 \cdot (-1) = -1$. $\blacksquare$

> **Qué aprender:** **emparejar con inversos** es la idea detrás de muchas identidades módulo $p$.

## Ejemplo 4: varios primos a la vez

**Problema.** Prueba que $n^7 - n$ es múltiplo de $42$ para todo entero $n$.

**Paso 1, partir.** $42 = 2 \cdot 3 \cdot 7$. Basta ver que $2$, $3$ y $7$ dividen a $n^7 - n$ (son primos distintos, así que su producto también divide).

**Paso 2, módulo $7$.** Fermat: $n^7 \equiv n$. ✓

**Paso 3, módulo $3$.** Fermat: $n^3 \equiv n$. Entonces $n^7 = (n^3)^2 \cdot n \equiv n^2 \cdot n = n^3 \equiv n$. ✓

**Paso 4, módulo $2$.** $n^2 \equiv n$ (par al cuadrado es par, impar al cuadrado es impar). Repitiendo, $n^7 \equiv n$. ✓ $\blacksquare$

> **Qué aprender:** para un módulo compuesto, prueba con cada primo y junta.

## Ejemplo 5: un primo que se divide a sí mismo

**Problema.** Halla todos los primos $p$ tales que $p \mid 2^p + 1$.

**Paso 1, Fermat.** $2^p \equiv 2 \pmod p$.

**Paso 2, sustituir.** $2^p + 1 \equiv 3 \pmod p$. Si $p \mid 2^p + 1$, entonces $p \mid 3$.

**Paso 3, candidato.** $p = 3$. Comprobación: $2^3 + 1 = 9$, y $3 \mid 9$. ✓ $\blacksquare$

> **Qué aprender:** cuando aparece $a^p$ con $p$ primo, **reemplázalo por $a$** antes de pensar.

## Inténtalo tú

Sea $p$ primo. Prueba que $1^{p-1} + 2^{p-1} + \cdots + (p - 1)^{p-1} \equiv -1 \pmod p$.

<details><summary>Pista</summary>

Cada término es $\equiv 1$ por Fermat, y hay $p - 1$ términos.

</details>

## Para profundizar

- Yufei Zhao, [Modular Arithmetic](https://yufeizhao.com/olympiad/mod2.pdf) (en inglés).
- Apuntes de OMA Foros: [Congruencias](https://omaforos.com.ar/viewtopic.php?t=811) y [Teorema de Wilson](https://omaforos.com.ar/viewtopic.php?t=2380).
