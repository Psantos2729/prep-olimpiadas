# Fermat, Euler y Wilson

Escribimos $a \equiv b \pmod m$ si $m \mid a - b$. Las congruencias se suman, restan, multiplican y elevan a potencias como igualdades. Dividir solo se puede por números **primos con** $m$.

- **Pequeño teorema de Fermat.** Si $p$ es primo y $p \nmid a$, entonces $a^{p-1} \equiv 1 \pmod p$. Para todo $a$: $a^p \equiv a \pmod p$.
- **Teorema de Euler.** Si $\gcd(a, m) = 1$, entonces $a^{\varphi(m)} \equiv 1 \pmod m$, donde $\varphi(m)$ cuenta los números de $1$ a $m$ primos con $m$. Para $m = p^k$: $\varphi(m) = p^k - p^{k-1}$, y $\varphi$ es multiplicativa.
- **Teorema de Wilson.** $p$ es primo si y solo si $(p - 1)! \equiv -1 \pmod p$.

## Ejemplo 1: reducir el exponente

**Problema.** Halla el resto de $3^{100}$ al dividir entre $7$.

**Solución.** Por Fermat, $3^6 \equiv 1 \pmod 7$. Como $100 = 6 \cdot 16 + 4$, $3^{100} \equiv 3^4 = 81 \equiv 4 \pmod 7$. $\blacksquare$

> **Qué aprender:** el exponente solo importa **módulo $p - 1$** (o módulo $\varphi(m)$).

## Ejemplo 2: las dos últimas cifras

**Problema.** Halla las dos últimas cifras de $13^{2026}$.

**Solución.** $\varphi(100) = \varphi(4)\varphi(25) = 2 \cdot 20 = 40$, así que $13^{40} \equiv 1 \pmod{100}$ y $13^{2026} \equiv 13^{26}$. Por cuadrados sucesivos: $13^2 = 169 \equiv 69$, $13^4 \equiv 69^2 = 4761 \equiv 61$, $13^8 \equiv 61^2 = 3721 \equiv 21$, $13^{16} \equiv 21^2 = 441 \equiv 41$. Así $13^{26} = 13^{16} \cdot 13^8 \cdot 13^2 \equiv 41 \cdot 21 \cdot 69 \equiv 61 \cdot 69 = 4209 \equiv 9$. Las dos últimas cifras son $09$. $\blacksquare$

> **Qué aprender:** con Euler se reduce el exponente y con **cuadrados sucesivos** se calcula rápido cualquier potencia.

## Ejemplo 3: por qué vale Wilson

**Problema.** Explica por qué $(p - 1)! \equiv -1 \pmod p$ si $p$ es primo.

**Solución.** Cada $a \in \{1, \dots, p - 1\}$ tiene un **inverso** $b$ en ese conjunto con $ab \equiv 1$. El inverso es él mismo solo si $a^2 \equiv 1$, es decir $p \mid (a - 1)(a + 1)$: $a = 1$ o $a = p - 1$. Los demás se agrupan en parejas $\{a, b\}$ de producto $1$. Así $(p-1)! \equiv 1 \cdot (p - 1) \equiv -1$. $\blacksquare$

> **Qué aprender:** **emparejar con inversos** es la idea detrás de muchas identidades módulo $p$.

## Ejemplo 4: varios primos a la vez

**Problema.** Prueba que $n^7 - n$ es múltiplo de $42$ para todo entero $n$.

**Solución.** $42 = 2 \cdot 3 \cdot 7$. Por Fermat, $n^7 \equiv n \pmod 7$. Además $n^3 \equiv n \pmod 3$, así que $n^7 = (n^3)^2 n \equiv n^3 \equiv n$. Y $n^2 \equiv n \pmod 2$ da $n^7 \equiv n$. Como $2, 3, 7$ son primos distintos, $42 \mid n^7 - n$. $\blacksquare$

> **Qué aprender:** para un módulo compuesto, **prueba con cada primo** y junta (porque son primos entre sí).

## Ejemplo 5: un primo que se divide a sí mismo

**Problema.** Halla todos los primos $p$ tales que $p \mid 2^p + 1$.

**Solución.** Por Fermat, $2^p \equiv 2 \pmod p$, así que $2^p + 1 \equiv 3$. Entonces $p \mid 3$, y $p = 3$, que funciona ($2^3 + 1 = 9$). $\blacksquare$

> **Qué aprender:** cuando aparece $a^p$ con $p$ primo, **reemplázalo por $a$** antes de pensar.

## Inténtalo tú

Sea $p$ primo. Prueba que $1^{p-1} + 2^{p-1} + \cdots + (p - 1)^{p-1} \equiv -1 \pmod p$.

<details><summary>Pista</summary>

Cada término es $\equiv 1$ por Fermat, y hay $p - 1$ términos.

</details>

## Para profundizar

- Yufei Zhao, [Modular Arithmetic](https://yufeizhao.com/olympiad/mod2.pdf) (en inglés).
- Apuntes de OMA Foros: [Congruencias](https://omaforos.com.ar/viewtopic.php?t=811) y [Teorema de Wilson](https://omaforos.com.ar/viewtopic.php?t=2380).
