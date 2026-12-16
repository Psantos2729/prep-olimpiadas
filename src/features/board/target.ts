// A qué pertenece cada pizarra: su id es el de un problema de la ruta, del banco o una lección.
import { BANK, COMPETITIONS } from '@/content/bank';
import { getLesson, getModule, getProblem } from '@/content/load';
import { GUIDED } from '@/content/guided';
import { isExamOnly } from '@/content/types';

export interface BoardTarget { title: string; path: string; kind: string; statement?: string }

export function boardTarget(id: string): BoardTarget {
  const lesson = getLesson(id);
  if (lesson) return { title: lesson.title, path: `/leccion/${id}`, kind: `Lección · ${lesson.moduleId}` };
  const p = getProblem(id);
  if (p && isExamOnly(p)) return { title: p.title, path: `/examen/${id.slice(0, 3)}`, kind: `Examen · ${id.slice(0, 3)}`, statement: p.statement };
  if (p) return { title: p.title, path: `/problema/${id}`, kind: `Problema · ${id}`, statement: p.statement };
  const b = BANK.find((x) => x.id === id);
  if (b) return { title: `${COMPETITIONS[b.competition] ?? b.competition} ${b.year} · P${b.number}`, path: `/banco?abrir=${id}`, kind: 'Banco', statement: b.statement };
  const g = GUIDED.find((x) => x.id === id);
  if (g) return { title: g.title, path: `/guiadas/${id}`, kind: 'Guiada', statement: g.statement };
  const [scope, m] = id.split(':'); // pizarras de página: modulo:M00, examen:M00, repaso:M00
  const mod = m ? getModule(m) : undefined;
  if (mod && scope === 'modulo') return { title: mod.title, path: `/modulo/${m}`, kind: `Módulo · ${m}` };
  if (mod && scope === 'examen') return { title: `Examen de ${mod.title}`, path: `/examen/${m}`, kind: `Examen · ${m}` };
  if (mod && scope === 'repaso') return { title: `Repaso de ${mod.title}`, path: `/repaso/${m}`, kind: `Repaso · ${m}` };
  return { title: id === 'libre' ? 'Pizarra libre' : id, path: '/pizarras', kind: 'Pizarra' };
}

/** La pizarra de la página que estás viendo: la de esa lección, problema o guiada, o la libre. */
export function boardForPath(path: string): string {
  const [, page, id] = path.split('/');
  if (!id) return 'libre';
  if (['leccion', 'problema', 'frio', 'guiadas'].includes(page)) return decodeURIComponent(id);
  if (['modulo', 'examen', 'repaso'].includes(page)) return `${page}:${id}`;
  return 'libre';
}

/** Abre la pizarra en su propia ventana; si ya estaba abierta, la trae al frente. */
export const openBoardWindow = (id: string) => {
  const w = Math.round(screen.availWidth * 0.96), h = Math.round(screen.availHeight * 0.94); // casi toda la pantalla
  window.open(`${import.meta.env.BASE_URL}pizarra/${encodeURIComponent(id)}`, `pizarra-${id}`, `popup,width=${w},height=${h},left=0,top=0`)?.focus();
};
