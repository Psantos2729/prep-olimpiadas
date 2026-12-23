import type { Figures } from './draw';
import { m01 } from './m01';
import { m02 } from './m02';
import { m08 } from './m08';
import { m09 } from './m09';
import { m10 } from './m10';
import { m11a } from './m11a';
import { m11b } from './m11b';
import { m12a } from './m12a';
import { m12b } from './m12b';
import { m13a } from './m13a';
import { m13b } from './m13b';
import { m14 } from './m14';
import { m17a } from './m17a';
import { m17b } from './m17b';
import { m18 } from './m18';

/** Diagramas de las lecciones por id: en el .md se ponen con `[[M17-angulo]]`. */
export const figures: Figures = {
  ...m01, ...m02, ...m08, ...m09, ...m10, ...m11a, ...m11b, ...m12a, ...m12b, ...m13a, ...m13b, ...m14, ...m17a, ...m17b, ...m18,
};
