// Estrategias para cuando te trabas: preguntas que se hace quien resuelve, no pistas del problema.
import type { Topic } from './bank';

const BY_MODULE: Record<string, Topic> = {
  M02: 'algebra', M03: 'algebra', M04: 'algebra', M05: 'algebra',
  M06: 'numeros', M07: 'numeros', M16: 'numeros',
  M08: 'combinatoria', M09: 'combinatoria', M10: 'combinatoria', M18: 'combinatoria',
  M11: 'geometria', M12: 'geometria', M13: 'geometria', M14: 'geometria', M17: 'geometria',
};

/** Tema de un problema de la ruta por su módulo; null en los generales (M00, M01, M15). */
export const topicOfModule = (moduleId: string): Topic | null => BY_MODULE[moduleId] ?? null;

export const GENERAL = [
  'Prueba casos pequeños (n = 1, 2, 3, 4) y escribe lo que ves en una tabla.',
  '¿Qué pasaría en el caso extremo: el más grande, el más chico, todos iguales?',
  'Trabaja hacia atrás: ¿qué tendría que ser cierto justo antes de la conclusión?',
  'Resuelve una versión más fácil: quita una condición o cambia un número.',
  '¿Usaste todas las hipótesis? La que no usaste suele ser la clave.',
  'Supón lo contrario y busca la contradicción.',
];

export const BY_TOPIC: Record<Topic, string[]> = {
  algebra: [
    '¿Cuándo se da la igualdad? Eso dice qué desigualdad usar (AM-GM, Cauchy, reordenamiento).',
    '¿Es simétrica u homogénea? Normaliza (por ejemplo a + b + c = 1) o supón un orden.',
    'Sustituye valores concretos (0, 1, x = y) para sacar información.',
    'Cambia de variable para que se vea más limpio (x = a/b, a = x², …).',
  ],
  numeros: [
    'Mira la expresión módulo algo pequeño: 2, 3, 4, 8, 9 o un primo que aparezca.',
    'Factoriza: diferencia de cuadrados, sacar factor común, Simon (xy + x + y + 1).',
    'Acota: si un lado crece mucho más rápido que el otro, solo quedan casos pequeños.',
    'Piensa en el mcd, en la paridad o en el exponente de un primo (p-ádico).',
  ],
  combinatoria: [
    'Busca un invariante o un monovariante: algo que no cambia o que siempre baja.',
    'Cuenta lo mismo de dos maneras.',
    'Palomar: ¿qué son los nidos y qué las palomas?',
    'Colorea el tablero o modela con un grafo.',
  ],
  geometria: [
    'Dibuja la figura grande y con regla y compás: a veces salta a la vista un cíclico.',
    'Persigue ángulos y busca cuadriláteros cíclicos.',
    'Busca triángulos semejantes o la potencia de un punto.',
    'Si nada sale, pon coordenadas o complejos y calcula.',
  ],
};

export const TOPIC_NAMES: Record<Topic, string> = { algebra: 'Álgebra', numeros: 'Números', combinatoria: 'Combinatoria', geometria: 'Geometría' };
