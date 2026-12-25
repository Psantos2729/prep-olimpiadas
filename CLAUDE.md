# Reglas del proyecto prep-olimpiadas

App personal para prepararse para olimpiadas de matemática. Hermana de Estudio-Labs, sin base de datos.

## Reglas que no se rompen

1. **Ningún archivo de más de 250 líneas.** `npm run check-lines` lo verifica (también CI).
2. **Sin servidor.** Todo el avance vive en `localStorage` (`src/state/progress.ts`), con exportar e
   importar respaldo en `/respaldo`. Si cambias la forma de los datos, sube `version` y migra.
3. **No copiar material ajeno.** Lecciones con texto propio que enlazan a los handouts; los problemas
   de competencia llevan su fuente en `source`. Nada de PDFs ni soluciones copiadas de foros.
4. **Todo en español** (interfaz, contenido, commits y documentación).
5. Programar con la skill ponytail.

## Contenido

- `content/MXX-slug/module.json`: módulo (isla, requisitos, fuentes del catálogo, examen).
- `lessons/NN-nombre.md`: primera línea `# Título`; fórmulas con `$...$` y `$$...$$`.
- Diagramas: cada término de geometría o difícil de imaginar lleva uno sencillo, que solo ejemplifique lo explicado.
  También los ejemplos resueltos. En los problemas por resolver, ninguno, salvo que solo aclare el enunciado.
  Se ponen con `[[M17-angulo]]` en el `.md` y se dibujan en `src/content/figures/` (piezas en `draw.ts`).
- `problems/ENN.json`: práctica. `problems/XNN.json`: solo examen de dominio.
  Tipos: `numeric` (con `answerHash`), `choice` (`options`, `answer`), `proof` (`rubric` que suma 7).
- Hash de una respuesta numérica: `npm run hash -- M00-E01 "2^10"`.
- `content/teoremas.json`: teoremas (nombre, lección donde se ven, enunciado corto) del buscador y del cuaderno. Al agregar
  una lección, suma ahí sus teoremas; `content/cuaderno.json` lleva los conceptos.
- `src/content/content.test.ts` valida todo: fórmulas que compilan, rúbricas de 7, ids; `figures.test.ts`, los diagramas.

## Comandos

- `npm run dev`: servidor local
- `npm run verify`: líneas + lint + tipos + pruebas
