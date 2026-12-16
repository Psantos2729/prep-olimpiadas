// A qué pertenece cada pizarra: su id es el de un problema de la ruta, del banco o una lección.
import { BANK, COMPETITIONS } from '@/content/bank';
import { getLesson, getProblem } from '@/content/load';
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
  return { title: id, path: '/', kind: 'Pizarra' };
}

/** Abre la pizarra en su propia ventana; si ya estaba abierta, la trae al frente. */
export const openBoardWindow = (id: string) => {
  const w = Math.round(screen.availWidth * 0.96), h = Math.round(screen.availHeight * 0.94); // casi toda la pantalla
  window.open(`${import.meta.env.BASE_URL}pizarra/${encodeURIComponent(id)}`, `pizarra-${id}`, `popup,width=${w},height=${h},left=0,top=0`)?.focus();
};
