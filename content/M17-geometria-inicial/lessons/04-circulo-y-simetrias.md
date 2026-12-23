# El círculo y las simetrías

El círculo es la figura más simétrica que hay: todos sus puntos están a la misma distancia del centro. De esa sola propiedad salen sus fórmulas y sus ángulos. Al final vemos cómo mover figuras (reflejar, girar, trasladar) sin cambiarles el tamaño, una idea que resuelve problemas de caminos más cortos.

## Las palabras que vamos a usar

- **Circunferencia:** los puntos a distancia $r$ (el **radio**) de un punto $O$ (el **centro**). El **círculo** es la región de adentro.
- **Diámetro:** cuerda que pasa por el centro; mide $2r$. **Cuerda:** segmento entre dos puntos de la circunferencia.
  [[M17-circulo]]
- **Arco:** pedazo de circunferencia entre dos puntos.
  [[M17-arco]]
- **Ángulo central:** con vértice en el centro. **Ángulo inscrito:** con vértice sobre la circunferencia y lados que son cuerdas.
  [[M17-central]] [[M17-inscrito]]
- **Tangente:** recta que toca la circunferencia en un solo punto.
  [[M17-tangente]]
- **$\pi$:** el número $3{,}14159\ldots$, lo que mide la circunferencia dividida entre su diámetro.
- **Reflexión** en una recta: mover cada punto al otro lado, a la misma distancia, como un espejo. **Rotación:** girar alrededor de un punto. **Traslación:** deslizar todo en la misma dirección.
  [[M17-reflexion]] [[M17-rotacion]] [[M17-traslacion]]

## Las reglas

1. Longitud de la circunferencia: $2\pi r$. Área del círculo: $\pi r^2$.
2. Un ángulo inscrito mide **la mitad** del ángulo central que abarca el mismo arco.
   [[M17-mitad]]
3. Un ángulo inscrito que abarca un diámetro mide $90^\circ$.
   [[M17-semicirculo]]
4. La tangente es perpendicular al radio en el punto de contacto.
5. Reflexiones, rotaciones y traslaciones **no cambian** longitudes, ángulos ni áreas.

**Un ejemplo muy simple.** Un círculo de radio $3$ tiene circunferencia $6\pi$ y área $9\pi$. Si un ángulo central mide $80^\circ$, el inscrito sobre el mismo arco mide $40^\circ$.

## Para qué sirve y cuál es el objetivo

Los círculos aparecen en problemas de áreas sombreadas y, sobre todo, como fábrica de ángulos iguales. Las transformaciones sirven para llevar un pedazo de la figura a un lugar más cómodo. El objetivo es reconocer **qué regla** pide el dibujo.

## La receta

1. Si hay un centro, une el centro con los puntos importantes: aparecen radios iguales y triángulos isósceles.
2. Si hay un diámetro, busca el ángulo recto inscrito.
3. Si hay áreas sombreadas, súmalas o réstalas de figuras completas.
4. Si piden el camino más corto que toca una recta, refleja un extremo en esa recta.

## Cómo saber si lo hiciste bien

- El área de un pedazo de círculo debe ser menor que la del círculo completo.
- Un ángulo inscrito siempre es menor que $180^\circ$.
- Después de reflejar, la distancia del punto reflejado a la recta debe ser la misma que la del original.

## Ejemplo 1: por qué el inscrito es la mitad

**Problema.** $A$, $B$, $C$ están en una circunferencia de centro $O$, y $O$ está sobre la cuerda $AC$ (es decir, $AC$ es diámetro). Prueba que $\angle BOC = 2\angle BAC$.

[[M17-inscrito-prueba]]

**Paso 1, radios.** $OA = OB$ porque los dos son radios. El triángulo $OAB$ es isósceles: $\angle OBA = \angle OAB = x$.

**Paso 2, exterior.** $\angle BOC$ es el ángulo exterior del triángulo $OAB$ en $O$ (porque $A$, $O$, $C$ están en línea). Vale $x + x = 2x$.

**Paso 3, conclusión.** $\angle BAC = x$ y $\angle BOC = 2x$. Cuando $O$ no está sobre una cuerda se traza el diámetro por $A$ y se suma o resta este mismo argumento.

> **Qué aprender:** dos radios forman un isósceles. Es la herramienta número uno con círculos.

## Ejemplo 2: el ángulo recto sobre el diámetro

**Problema.** $AB$ es diámetro de una circunferencia de radio $5$ y $C$ un punto de ella con $AC = 6$. Halla $BC$ y el área de $ABC$.

[[M17-ej-diametro]]

**Paso 1, ángulo recto.** $\angle ACB$ abarca el diámetro: mide $90^\circ$ (regla 3; es la mitad del ángulo llano central).

**Paso 2, Pitágoras.** Hipotenusa $AB = 10$: $BC^2 = 100 - 36 = 64$, $BC = 8$.

**Paso 3, área.** $\frac{6 \cdot 8}{2} = 24$.

> **Qué aprender:** un diámetro y un punto de la circunferencia dan un triángulo rectángulo gratis.

## Ejemplo 3: un área sombreada

**Problema.** Un cuadrado de lado $4$. Con centro en cada vértice se dibuja un cuarto de círculo de radio $2$ dentro del cuadrado. ¿Qué área del cuadrado queda sin cubrir?

[[M17-ej-sombreada]]

**Paso 1, las piezas.** Cada cuarto de círculo tiene área $\frac{\pi \cdot 2^2}{4} = \pi$. No se enciman: cada uno llega solo hasta la mitad de los lados.

**Paso 2, restar.** $16 - 4\pi \approx 3{,}43$.

> **Qué aprender:** cuatro cuartos son un círculo entero. Junta las piezas antes de calcular.

## Ejemplo 4: la tangente

**Problema.** Desde un punto $P$ a distancia $13$ del centro $O$ de una circunferencia de radio $5$ se traza una tangente que toca en $T$. Halla $PT$.

[[M17-ej-tangente]]

**Paso 1, el ángulo recto.** El radio $OT$ es perpendicular a la tangente: $\angle OTP = 90^\circ$.

**Paso 2, Pitágoras.** $PT^2 = 13^2 - 5^2 = 144$, $PT = 12$.

> **Qué aprender:** radio al punto de tangencia = ángulo recto. Úsalo para tener Pitágoras.

## Ejemplo 5: el camino más corto (reflexión)

**Problema.** Un río corre en línea recta. Tu casa $A$ está a $3$ km del río y el pozo $B$ a $5$ km, del mismo lado; sus pies sobre el río están a $6$ km uno del otro. Vas de $A$ al río por agua y luego a $B$. ¿Cuánto mide el camino más corto?

**Paso 1, reflejar.** Refleja $B$ en el río: $B'$ queda al otro lado, a $5$ km. Para cualquier punto $R$ del río, $RB = RB'$ (la reflexión no cambia distancias).

[[M17-ej-rio]]

**Paso 2, convertir.** El camino $AR + RB$ mide lo mismo que $AR + RB'$. Entre $A$ y $B'$ el camino más corto es la recta, y la recta $AB'$ cruza el río: ese cruce es el mejor $R$.

**Paso 3, medir.** De $A$ a $B'$ hay $6$ km a lo largo del río y $3 + 5 = 8$ km de lado a lado. Pitágoras: $\sqrt{36 + 64} = 10$ km.

> **Qué aprender:** reflejar convierte un camino quebrado en uno recto. La recta es el camino más corto.

## Inténtalo tú

$A$, $B$, $C$ están en una circunferencia de centro $O$ y $\angle AOB = 130^\circ$, con $C$ en el arco grande. ¿Cuánto mide $\angle ACB$?

[[M17-try4]]

<details><summary>Pista</summary>

Regla 2: el inscrito sobre el mismo arco es la mitad del central.

</details>

## Para profundizar

- Apuntes de geometría en [OMA Foros](https://omaforos.com.ar/viewforum.php?f=6).
