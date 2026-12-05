# Qué es una demostración

En olimpiada casi nunca basta con dar la respuesta: hay que **demostrar** que es correcta. Una demostración es una cadena de pasos en la que cada uno se sigue de los anteriores, de las hipótesis o de hechos ya conocidos, hasta llegar a la conclusión.

## Hipótesis y conclusión

Casi todo enunciado tiene la forma "si $P$, entonces $Q$". $P$ es lo que te dan (la **hipótesis**) y $Q$ es lo que debes probar (la **conclusión**).

> **Ejemplo.** "Si $n$ es impar, entonces $n^2$ es impar."
> Hipótesis: $n$ es impar. Conclusión: $n^2$ es impar.

Prueba directa: como $n$ es impar, se escribe $n = 2k+1$ para algún entero $k$. Entonces
$$n^2 = 4k^2 + 4k + 1 = 2(2k^2+2k) + 1,$$
que es impar porque deja residuo 1 al dividir entre 2. $\blacksquare$

Fíjate en tres cosas: se **nombra** lo que se usa ($k$ entero), cada igualdad se puede comprobar y la última línea dice exactamente la conclusión.

## "Para todo" y "existe"

- "Para todo $n$, pasa $Q(n)$" se prueba con un $n$ **cualquiera**, sin escogerlo. Un ejemplo no basta: comprobar $n=1,2,3$ no es una prueba.
- "Existe un $n$ con $Q(n)$" se prueba mostrando **uno** y verificando que cumple.
- Para refutar "para todo", basta un **contraejemplo**: $n^2+n+41$ es primo para $n=0,1,\dots,39$, pero con $n=40$ da $41^2$.

## Probar con ejemplos sí ayuda… antes de escribir

Probar casos pequeños sirve para **descubrir** qué pasa y por qué. En el problema de $n^3-n$ de este módulo, calcula $0, 6, 24, 60, 120$ y pregúntate qué tienen en común. Pero la solución que entregas debe cubrir todos los casos.

## Para profundizar

- Evan Chen, [Intro to Proofs for the Morbidly Curious](https://web.evanchen.cc/handouts/NaturalProof/NaturalProof.pdf) (en inglés).
- Evan Chen, [guía para principiantes](https://web.evanchen.cc/wherestart.html): cómo practicar y comparar tus soluciones.
