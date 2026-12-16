import type { ReactNode } from 'react';

export const COLORS = ['#ece6d4', '#ffd166', '#8be08b', '#ff6b6b'];
export type Tool = 'lapiz' | 'recta' | 'circulo' | 'texto' | 'goma';
export type Grid = 'nada' | 'cuadricula' | 'ejes';

const TOOLS: [Tool, string, string][] = [
  ['lapiz', '✎', 'Lápiz'], ['recta', '／', 'Regla: arrastra de un punto a otro'], ['circulo', '◯', 'Compás: toca el centro y arrastra'],
  ['texto', 'Aa', 'Texto: toca donde quieras escribir'], ['goma', '⌫', 'Goma'],
];

/** Menú desplegable con <details>: se cierra solo al elegir una opción. */
export function Menu({ label, children, className = '' }: { label: ReactNode; children: ReactNode; className?: string }) {
  return (
    <details className={`menu ${className}`}>
      <summary className="bt" aria-label={typeof label === 'string' ? label : undefined}>{label}</summary>
      <div className="menu__list" onClick={(e) => ((e.currentTarget.parentElement as HTMLDetailsElement).open = false)}>{children}</div>
    </details>
  );
}

/** Barra compacta de la pizarra: herramientas, colores, fondo y más opciones en una sola fila. */
export function BoardBar({ tool, setTool, color, setColor, grid, setGrid, clear, zoom, step }: {
  tool: Tool; setTool: (t: Tool) => void; color: string; setColor: (c: string) => void;
  grid: Grid; setGrid: (g: Grid) => void; clear: () => void; zoom: number; step: (d: 1 | -1) => void;
}) {
  return (
    <div className="board-bar" role="toolbar" aria-label="Herramientas de la pizarra">
      <span className="board-bar__group">
        {TOOLS.map(([t, icon, name]) => (
          <button key={t} type="button" className={`bt ${tool === t ? 'bt--on' : ''}`} title={name} aria-label={name.split(':')[0]}
            aria-pressed={tool === t} onClick={() => setTool(t)}>{icon}</button>
        ))}
      </span>
      <span className="board-bar__group">
        {COLORS.map((c) => (
          <button key={c} type="button" className={`swatch ${tool !== 'goma' && c === color ? 'swatch--on' : ''}`} style={{ background: c }}
            aria-label={`Color ${c}`} onClick={() => { setColor(c); if (tool === 'goma') setTool('lapiz'); }} />
        ))}
      </span>
      <select className="bt bt--select" aria-label="Fondo" value={grid} onChange={(e) => setGrid(e.target.value as Grid)}>
        <option value="nada">Fondo liso</option>
        <option value="cuadricula">Cuadrícula</option>
        <option value="ejes">Ejes</option>
      </select>
      <span className="board-bar__group" title="Zoom (Ctrl + rueda). Arrastra con clic derecho para moverte.">
        <button type="button" className="bt" aria-label="Alejar" onClick={() => step(-1)} disabled={zoom === 1}>−</button>
        <span className="bt bt--label">{Math.round(zoom * 100)}%</span>
        <button type="button" className="bt" aria-label="Acercar" onClick={() => step(1)} disabled={zoom === 3}>＋</button>
      </span>
      <button type="button" className="bt" title="Borrar todo" aria-label="Borrar todo"
        onClick={() => window.confirm('¿Borrar todo lo de esta pizarra?') && clear()}>🗑</button>
    </div>
  );
}
