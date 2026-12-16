import { useCallback, useEffect, useLayoutEffect, useRef, useState, type PointerEvent } from 'react';
import { BoardBar, COLORS, type Grid, type Tool } from './BoardBar';
import { boardChannel, boardStore, dataUrlToBlob, migrateLocal } from './store';
import { usePan } from './pan';
import './board.css';

const W = 1200, SHEET = 720, MAX_SHEETS = 20; // ancho fijo: se escala con CSS y el dibujo no se deforma
type Pt = [number, number];

// Una vez por carga de la app: mover las pizarras viejas de localStorage y pedir que el navegador no las borre solo.
let ready: Promise<void> | null = null;
const prepare = () => (ready ??= migrateLocal(boardStore(), dataUrlToBlob).catch(() => {}).then(() => void navigator.storage?.persist?.()));

/** Guarda el dibujo y avisa a las otras ventanas; false si no se pudo (sin espacio o sin IndexedDB). */
async function persist(id: string, c: HTMLCanvasElement | null): Promise<boolean> {
  if (!c) return true;
  const blob = await new Promise<Blob | null>((ok) => c.toBlob(ok, 'image/png'));
  try {
    await boardStore().set(id, blob!);
    boardChannel().postMessage(id);
    return true;
  } catch {
    return false;
  }
}

function paintOn(c: HTMLCanvasElement | null, img: HTMLImageElement | null) {
  const ctx = c?.getContext('2d');
  if (!c || !ctx) return;
  ctx.clearRect(0, 0, W, c.height);
  if (img) ctx.drawImage(img, 0, 0);
}

/**
 * Superficie de la pizarra: lápiz, regla, compás, texto y goma. Crece hacia abajo por hojas y se desplaza.
 * El fondo es CSS: no se guarda y la goma no lo borra. Si la misma pizarra está abierta en otra ventana,
 * el evento `storage` trae lo que se dibujó allá.
 */
export function BoardCanvas({ id, fit = false }: { id: string; fit?: boolean }) {
  const [color, setColor] = useState(COLORS[0]);
  const [tool, setTool] = useState<Tool>('lapiz');
  const [grid, setGrid] = useState<Grid>('nada');
  const [h, setH] = useState(SHEET);
  const [full, setFull] = useState(false);
  const pan = usePan();
  const [text, setText] = useState<{ p: Pt; value: string } | null>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const last = useRef<Pt | null>(null);
  const from = useRef<{ p: Pt; before: ImageData } | null>(null); // inicio de la recta o el compás
  const restore = useRef<HTMLImageElement | null>(null); // cambiar el alto borra el canvas: se vuelve a pintar
  const saveAfter = useRef(false); // al agregar hoja: guardar ya con el alto nuevo
  const textBox = useRef<HTMLTextAreaElement>(null);

  const ctx2d = () => canvas.current!.getContext('2d')!;
  const paint = (img: HTMLImageElement | null) => paintOn(canvas.current, img);
  useLayoutEffect(() => {
    if (restore.current) paintOn(canvas.current, restore.current);
    restore.current = null;
    if (saveAfter.current) {
      saveAfter.current = false;
      void persist(id, canvas.current).then((ok) => setFull(!ok));
    }
  }, [h, id]);
  const load = useCallback(async () => {
    await prepare();
    const blob = await boardStore().get(id).catch(() => undefined);
    if (!blob) return paintOn(canvas.current, null);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(img.src);
      if (!canvas.current) return;
      if (img.height === canvas.current.height) return paintOn(canvas.current, img);
      restore.current = img;
      setH(img.height);
    };
    img.src = URL.createObjectURL(blob);
  }, [id]);
  useEffect(() => {
    void load();
    const ch = boardChannel(); // solo llega de OTRAS ventanas: la propia no se recarga
    const sync = (e: MessageEvent) => e.data === id && !last.current && !from.current && void load();
    ch.addEventListener('message', sync);
    return () => ch.removeEventListener('message', sync);
  }, [id, load]);

  const save = () => {
    last.current = from.current = null;
    void persist(id, canvas.current).then((ok) => setFull(!ok)); // sin espacio: el dibujo sigue en pantalla y se avisa
  };
  const addSheet = () => {
    const img = new Image();
    img.onload = () => {
      restore.current = img;
      saveAfter.current = true;
      setH((x) => Math.min(x + SHEET, SHEET * MAX_SHEETS));
    };
    img.src = canvas.current!.toDataURL('image/png');
  };
  const clear = () => {
    setH(SHEET);
    paint(null);
    void boardStore().del(id).then(() => boardChannel().postMessage(id));
  };

  const at = (e: PointerEvent<HTMLCanvasElement>): Pt => {
    const r = e.currentTarget.getBoundingClientRect();
    return [((e.clientX - r.left) / r.width) * W, ((e.clientY - r.top) / r.height) * h];
  };
  const pen = () => {
    const ctx = ctx2d();
    ctx.globalCompositeOperation = tool === 'goma' ? 'destination-out' : 'source-over';
    ctx.strokeStyle = color;
    ctx.lineWidth = tool === 'goma' ? 36 : 5;
    ctx.lineCap = 'round';
    return ctx;
  };
  const textRef = useRef(text);
  textRef.current = text;
  // El blur del cuadro y el clic que lo provoca llaman los dos: el ref evita escribir el texto dos veces.
  const writeText = () => {
    const text = textRef.current;
    textRef.current = null;
    if (text?.value.trim()) {
      const ctx = pen();
      ctx.fillStyle = color;
      ctx.font = '34px "Crimson Pro", Georgia, serif';
      ctx.textBaseline = 'middle';
      text.value.split('\n').forEach((line, i) => ctx.fillText(line, text.p[0], text.p[1] + i * 40));
      save();
    }
    setText(null);
  };
  const down = (e: PointerEvent<HTMLCanvasElement>) => {
    if (e.button !== 0) return; // clic derecho o de en medio: navegar (lo toma la caja, ver usePan)
    const p = at(e);
    if (tool === 'texto') {
      e.preventDefault(); // sin esto el clic quita el foco del cuadro de texto recién abierto
      if (textRef.current) writeText();
      else setText({ p, value: '' });
      return;
    }
    e.currentTarget.setPointerCapture(e.pointerId);
    if (tool === 'lapiz' || tool === 'goma') last.current = p;
    else from.current = { p, before: ctx2d().getImageData(0, 0, W, h) };
  };
  const move = (e: PointerEvent<HTMLCanvasElement>) => {
    const p = at(e);
    if (from.current) {
      // Vista previa: se vuelve al dibujo de antes y se traza la figura hasta el puntero.
      const ctx = pen(), [x, y] = from.current.p;
      ctx.putImageData(from.current.before, 0, 0);
      ctx.beginPath();
      if (tool === 'recta') {
        ctx.moveTo(x, y);
        ctx.lineTo(...p);
      } else {
        ctx.arc(x, y, Math.hypot(p[0] - x, p[1] - y), 0, 2 * Math.PI);
        ctx.fillStyle = color;
        ctx.fillRect(x - 4, y - 4, 8, 8); // el centro queda marcado
      }
      ctx.stroke();
      return;
    }
    if (!last.current) return;
    const ctx = pen();
    ctx.beginPath();
    ctx.moveTo(...last.current);
    ctx.lineTo(...p);
    ctx.stroke();
    last.current = p;
  };
  useEffect(() => {
    if (text) textBox.current?.focus();
  }, [text]);
  const up = () => (last.current || from.current) && save();

  return (
    <div className={`board-box ${fit ? 'board-box--fit' : ''}`}>
      <BoardBar tool={tool} setTool={(t) => { writeText(); setTool(t); }} color={color} setColor={setColor}
        grid={grid} setGrid={setGrid} clear={clear} zoom={pan.zoom} step={pan.step} />
      {full && (
        <p role="alert" className="verdict verdict--bad small">
          No se pudo guardar este dibujo en el navegador. Revisa que haya espacio en el disco o borra en «pizarras» las que ya no uses.
        </p>
      )}
      <div className="board-scroll" ref={pan.box} {...pan.handlers}>
        <div className={`board-wrap board--${grid}`}
          style={{ '--rows': h / 50, '--axis': `${(360 / h) * 100}%`, width: `${pan.zoom * 100}%` } as React.CSSProperties}>
          <canvas ref={canvas} className={`board board--${tool}`} width={W} height={h} aria-label="Pizarra para dibujar"
            onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} />
          {text && (
            <textarea ref={textBox} className="board-text" rows={1} value={text.value} aria-label="Texto para la pizarra"
              placeholder="Escribe y presiona Enter" style={{ left: `${(text.p[0] / W) * 100}%`, top: `${(text.p[1] / h) * 100}%`, color }}
              onChange={(e) => setText({ ...text, value: e.target.value })} onBlur={writeText}
              onKeyDown={(e) => {
                if (e.key === 'Escape') setText(null);
                if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); writeText(); }
              }} />
          )}
        </div>
        {h < SHEET * MAX_SHEETS && (
          <button type="button" className="board-more" onClick={addSheet}>＋ Más espacio abajo ({h / SHEET}/{MAX_SHEETS} hojas)</button>
        )}
      </div>
    </div>
  );
}
