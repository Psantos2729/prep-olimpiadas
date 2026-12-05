export interface Section { title: string; body: string }

/**
 * Parte una lección en secciones `## ...`. Las que empiezan con "Ejemplo" van juntas en pestañas,
 * en el lugar del primer ejemplo; el resto queda en su orden. `intro` es el texto antes del primer `##`.
 */
export function splitLesson(body: string) {
  const [intro, ...chunks] = body.split(/^## /m);
  const sections: Section[] = chunks.map((c) => {
    const nl = c.indexOf('\n');
    return nl < 0 ? { title: c.trim(), body: '' } : { title: c.slice(0, nl).trim(), body: c.slice(nl + 1).trim() };
  });
  const isEx = (s: Section) => /^Ejemplo\b/i.test(s.title);
  const first = sections.findIndex(isEx);
  return {
    intro: intro.trim(),
    before: first < 0 ? sections : sections.slice(0, first),
    examples: sections.filter(isEx),
    after: first < 0 ? [] : sections.slice(first).filter((s) => !isEx(s)),
  };
}
