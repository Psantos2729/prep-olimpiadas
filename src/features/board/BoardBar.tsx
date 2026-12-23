import { useState, type ReactNode } from 'react';
import { FIGURES, iconOf, type Figure } from './figures';

export const COLORS: [string, string][] = [
  ['#ece6d4', 'Hueso'], ['#ffd166', 'Amarillo'], ['#ff9f43', 'Naranja'], ['#ff6b6b', 'Rojo'], ['#ff8fc7', 'Rosado'],
  ['#b794f6', 'Morado'], ['#5aa9ff', 'Azul'], ['#4fd8d8', 'Celeste'], ['#8be08b', 'Verde'], ['#8d8896', 'Gris'],
];
export type Tool = 'lapiz' | 'mano' | 'recta' | 'circulo' | 'figura' | 'punto' | 'texto' | 'goma';
export type Grid = 'nada' | 'cuadricula' | 'ejes';

// Herramienta, nombre, cómo se usa y su dibujo (viewBox 24).
const TOOLS: [Tool, string, string, string][] = [
  ['lapiz', 'Lápiz', 'Dibuja a mano.', 'M4 20l1-5L16 4l4 4L9 19zM13 7l4 4'],
  ['mano', 'Mano', 'Arrastra un trazo para moverlo. Para mover varios juntos, primero enciérralos: arrastra desde un lugar vacío.',
    'M7 12V6a1.5 1.5 0 013 0v5V4a1.5 1.5 0 013 0v7V5a1.5 1.5 0 013 0v7V8a1.5 1.5 0 013 0v6c0 4-3 7-6 7-4 0-5-2-9-8a1.5 1.5 0 013-1l2 2'],
  ['recta', 'Regla', 'Arrastra de un punto a otro para una recta exacta.', 'M3 17L17 3l4 4L7 21zM7 13l2 2M10 10l3 3M13 7l2 2'],
  ['circulo', 'Compás', 'Pon la punta en el centro y arrastra hasta el radio.', 'M12 7L6 21M12 7l6 14M12 7V3M10 7a2 2 0 104 0 2 2 0 10-4 0M8 16q4 3 8 0'],
  ['figura', FIGURES[0].name, FIGURES[0].how, iconOf(FIGURES[0])],
  ['punto', 'Punto', 'Toca donde va el punto y escribe su nombre. Enter lo deja puesto.', 'M5 17a2 2 0 104 0 2 2 0 10-4 0M12 13l4-10 4 10M13.5 10h5'],
  ['texto', 'Texto', 'Toca donde quieras escribir. Enter lo deja puesto.', 'M5 7V4h14v3M12 4v16M9 20h6'],
  ['goma', 'Goma', 'Quita los trazos que toca.', 'M8 20L3 15 14 4l6 6L10 20zM9 9l6 6M8 20h12'],
];
const WIDTHS: [number, string][] = [[3, 'Fino'], [5, 'Normal'], [10, 'Grueso']];

/** Menú desplegable con <details>: se cierra solo al elegir una opción. */
export function Menu({ label, children, className = '' }: { label: ReactNode; children: ReactNode; className?: string }) {
  return (
    <details className={`menu ${className}`}>
      <summary className="bt" aria-label={typeof label === 'string' ? label : undefined}>{label}</summary>
      <div className="menu__list" onClick={(e) => ((e.currentTarget.parentElement as HTMLDetailsElement).open = false)}>{children}</div>
    </details>
  );
}

interface Props {
  tool: Tool; figure: Figure; setTool: (t: Tool, f?: Figure) => void; color: string; setColor: (c: string) => void;
  width: number; setWidth: (w: number) => void; grid: Grid; setGrid: (g: Grid) => void;
  clear: () => void; zoom: number; step: (d: 1 | -1) => void;
  history: { undo: () => void; redo: () => void; canUndo: boolean; canRedo: boolean };
  download: () => void; copy: () => Promise<boolean>;
}

/** Barra compacta de la pizarra: deshacer, herramientas, grosor, colores, fondo, zoom y más opciones. */
export function BoardBar(p: Props) {
  const [copied, setCopied] = useState<string | null>(null);
  const copy = async () => {
    setCopied((await p.copy()) ? '¡Copiada! Pégala con Ctrl+V' : 'Este navegador no deja copiar: usa Descargar');
    setTimeout(() => setCopied(null), 2500);
  };
  const draws = p.tool !== 'goma' && p.tool !== 'mano';
  const paintWith = (c: string) => {
    p.setColor(c);
    if (!draws) p.setTool('lapiz');
  };
  const other = p.tool === 'figura' && p.figure !== FIGURES[0] ? p.figure : null; // elegida en el menú
  const hint = p.tool === 'figura' ? `${p.figure.how} Luego escribe cada nombre y presiona Enter (vacío = sin nombre).` : TOOLS.find(([t]) => t === p.tool)![2];
  const icon = (d: string) => <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d={d} /></svg>;
  return (
    <div className="board-bar" role="toolbar" aria-label="Herramientas de la pizarra">
      <span className="board-bar__group">
        <button type="button" className="bt" title="Deshacer (Ctrl+Z)" aria-label="Deshacer" disabled={!p.history.canUndo} onClick={p.history.undo}>↶</button>
        <button type="button" className="bt" title="Rehacer (Ctrl+Y)" aria-label="Rehacer" disabled={!p.history.canRedo} onClick={p.history.redo}>↷</button>
      </span>
      <span className="board-bar__group board-bar__group--wrap">
        {TOOLS.map(([t, label, how, d]) => {
          const on = p.tool === t && !other;
          const button = <button key={t} type="button" className={`bt bt--tool ${on ? 'bt--on' : ''}`} aria-pressed={on} title={how} onClick={() => p.setTool(t)}>{icon(d)}{label}</button>;
          return t !== 'figura' ? button : [button, (
            <Menu key="figuras" className={`menu--figures ${other ? 'menu--on' : ''}`} label={<>{icon(other ? iconOf(other) : 'M3 3h8v8H3zM17 3l5 8H12zM7 14a4 4 0 100 8 4 4 0 000-8M14 14h7v7h-7z')}Figuras ▾</>}>
              {FIGURES.slice(1).map((f) => (
                <button key={f.id} type="button" aria-pressed={f === other} onClick={() => p.setTool('figura', f)}>{icon(iconOf(f))}{f.name}</button>
              ))}
            </Menu>
          )];
        })}
      </span>
      <span className="board-bar__group">
        {WIDTHS.map(([w, name]) => (
          <button key={w} type="button" className={`bt bt--width ${p.width === w ? 'bt--on' : ''}`} title={`Trazo ${name.toLowerCase()}`}
            aria-label={`Trazo ${name.toLowerCase()}`} aria-pressed={p.width === w} onClick={() => p.setWidth(w)}>
            <i style={{ height: w, background: 'currentColor' }} />
          </button>
        ))}
      </span>
      <span className="board-bar__group board-bar__group--wrap">
        {COLORS.map(([c, label]) => (
          <button key={c} type="button" className={`swatch ${draws && c === p.color ? 'swatch--on' : ''}`} style={{ background: c }}
            title={label} aria-label={`Color ${label.toLowerCase()}`} aria-pressed={draws && c === p.color} onClick={() => paintWith(c)} />
        ))}
        <input type="color" className={`swatch ${draws && !COLORS.some(([c]) => c === p.color) ? 'swatch--on' : ''}`} value={p.color}
          title="Otro color" aria-label="Otro color" onChange={(e) => paintWith(e.target.value)} />
      </span>
      <select className="bt bt--select" aria-label="Fondo" value={p.grid} onChange={(e) => p.setGrid(e.target.value as Grid)}
        title="Con cuadrícula o ejes, los puntos, la regla y el compás se pegan a las intersecciones">
        <option value="nada">Fondo liso</option>
        <option value="cuadricula">Cuadrícula</option>
        <option value="ejes">Ejes</option>
      </select>
      <span className="board-bar__group" title="Zoom (Ctrl + rueda). Arrastra con clic derecho para moverte.">
        <button type="button" className="bt" aria-label="Alejar" onClick={() => p.step(-1)} disabled={p.zoom === 1}>−</button>
        <span className="bt bt--label">{Math.round(p.zoom * 100)}%</span>
        <button type="button" className="bt" aria-label="Acercar" onClick={() => p.step(1)} disabled={p.zoom === 3}>＋</button>
      </span>
      <Menu label="⋯" className="menu--right">
        <button type="button" onClick={p.download}>⤓ Descargar imagen (PNG)</button>
        <button type="button" onClick={() => void copy()}>⧉ Copiar imagen</button>
        <button type="button" onClick={() => window.confirm('¿Borrar todo lo de esta pizarra? Puedes deshacerlo.') && p.clear()}>🗑 Borrar todo</button>
      </Menu>
      <p className="board-hint small muted">
        {hint}
      </p>
      {copied && <span role="status" className="small muted">{copied}</span>}
    </div>
  );
}
