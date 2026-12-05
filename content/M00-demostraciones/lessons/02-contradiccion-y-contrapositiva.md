# Contradicción y contrapositiva

Hay enunciados que no se dejan probar de frente. Dos herramientas los rodean.

## Contrapositiva

"Si $P$, entonces $Q$" es **equivalente** a "si no $Q$, entonces no $P$". Probar una es probar la otra.

> **Ejemplo.** "Si $n^2$ es par, entonces $n$ es par."
> De frente cuesta: ¿qué haces con "$n^2$ es par"? La contrapositiva es "si $n$ es impar, entonces $n^2$ es impar", y esa ya la probamos en la lección 1.

Cuidado: "si $Q$, entonces $P$" (la **recíproca**) **no** es equivalente. "Si llueve, el suelo se moja" es cierto; "si el suelo está mojado, llovió" no tiene por qué serlo.

## Reducción al absurdo

Supones que la conclusión es **falsa** y deduces algo imposible. Entonces la conclusión era verdadera.

> **Teorema.** $\sqrt{2}$ es irracional.

Supón que no: $\sqrt{2} = \frac{a}{b}$ con $a, b$ enteros positivos y la fracción **simplificada** ($\gcd(a,b)=1$). Entonces $a^2 = 2b^2$, así que $a^2$ es par y, por la contrapositiva de arriba, $a$ es par: $a = 2c$. Sustituyendo, $4c^2 = 2b^2$, o sea $b^2 = 2c^2$, y $b$ también es par. Pero entonces $2$ divide a $a$ y a $b$, contra $\gcd(a,b)=1$. $\blacksquare$

> **Teorema (Euclides).** Hay infinitos primos.

Supón que solo hay finitos: $p_1, p_2, \dots, p_k$. Considera $N = p_1 p_2 \cdots p_k + 1$. Al dividir $N$ entre cualquier $p_i$ sobra $1$, así que ningún $p_i$ divide a $N$. Pero $N > 1$ tiene algún factor primo, que no está en la lista. Contradicción. $\blacksquare$

## Cuándo usar cada una

- La **contrapositiva** sirve cuando "no $Q$" te da algo concreto con qué trabajar (como $n = 2k+1$).
- El **absurdo** sirve cuando la conclusión dice que algo **no existe** o **no pasa** ("es irracional", "no hay solución", "no se puede").
- Al redactar, di desde la primera línea qué estás suponiendo: "Supongamos, por contradicción, que…".

## Para profundizar

- Evan Chen, [Intro to Proofs for the Morbidly Curious](https://web.evanchen.cc/handouts/NaturalProof/NaturalProof.pdf).
