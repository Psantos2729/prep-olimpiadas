import type { GridVisual } from '@/features/visual/types';

const marked = (cells: number[][]) => cells.flat().filter(Boolean).length;

export const boards: Record<string, GridVisual> = {
  'M09-E02': {
    kind: 'grid', note: 'Toca casillas para poner reyes. Te aviso si dos se atacan. Pista para pensar: parte el tablero en bloques.',
    rows: 10, cols: 10, colors: 1,
    check: (cells) => {
      const at = (r: number, c: number) => cells[r]?.[c] === 1;
      let fights = 0;
      cells.forEach((row, r) => row.forEach((x, c) => {
        if (x) for (const [dr, dc] of [[0, 1], [1, -1], [1, 0], [1, 1]]) if (at(r + dr, c + dc)) fights++;
      }));
      return `${marked(cells)} reyes. ${fights ? `${fights} ${fights === 1 ? 'pareja se ataca' : 'parejas se atacan'}.` : 'Ninguno se ataca.'}`;
    },
  },
  'M09-E04': {
    kind: 'grid', note: 'Pinta el tablero con los botones y cuenta cuántas casillas hay de cada color. Toda ficha 1 × 3 cubre una de cada color.',
    rows: 8, cols: 8, colors: 3,
    presets: [
      { label: 'Colorear (fila + columna) mod 3', fill: (r, c) => ((r + c) % 3) + 1 },
      { label: 'Colorear (fila − columna) mod 3', fill: (r, c) => ((((r - c) % 3) + 3) % 3) + 1 },
    ],
    check: (cells) => {
      const n = [1, 2, 3].map((k) => cells.flat().filter((x) => x === k).length);
      return `Amarillo: ${n[0]} · Verde: ${n[1]} · Rojo: ${n[2]}`;
    },
  },
  'M09-E07': {
    kind: 'grid', note: 'Marca casillas. Te digo si alguna ficha 1 × 3 todavía cabe sin tocar ninguna marcada.',
    rows: 6, cols: 6, colors: 1,
    check: (cells) => {
      const free = (r: number, c: number, dr: number, dc: number) => [0, 1, 2].every((k) => cells[r + k * dr]?.[c + k * dc] === 0);
      for (let r = 0; r < 6; r++)
        for (let c = 0; c < 6; c++) {
          if (c <= 3 && free(r, c, 0, 1)) return `${marked(cells)} marcadas. Todavía cabe una ficha en la fila ${r + 1}, columnas ${c + 1} a ${c + 3}.`;
          if (r <= 3 && free(r, c, 1, 0)) return `${marked(cells)} marcadas. Todavía cabe una ficha en la columna ${c + 1}, filas ${r + 1} a ${r + 3}.`;
        }
      return `${marked(cells)} marcadas y ninguna ficha cabe libre. ¿Se puede con menos?`;
    },
  },
};
