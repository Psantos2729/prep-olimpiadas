import { useCallback, useEffect, useLayoutEffect, useRef, useState, type PointerEvent } from 'react';
import { BoardBar, COLORS, type Grid, type Tool } from './BoardBar';
import { boardChannel, boardStore } from './store';
import { drawPoint, exportPng, letter, MAX_SHEETS, paintOn, persist, prepare, SHEET, snapTo, W, type Pt, type Snap } from './draw';
import { useHistory } from './history';
import { usePan } from './pan';
import './board.css';

let active: object | null = null; // la última pizarra que tocaste: a ella le llegan Ctrl+Z y Ctrl+Y

/**
 * Superficie de la pizarra: lápiz, regla, compás, puntos con nombre, texto y goma, con deshacer y rehacer.
 * Crece hacia abajo por hojas. El fondo es CSS (no se guarda y la goma no lo borra). Si la misma pizarra está
 * abierta en otra ventana, se avisan por BroadcastChannel.
 */
export function BoardCanvas({ id, fit = false }: { id: string; fit?: boolean }) {
  const [color, setColor] = useState(COLORS[0]);
  const [tool, setTool] = useState<Tool>('lapiz');
  const [width, setWidth] = useState(5);
  const [grid, setGrid] = useState<Grid>('nada');
  const [h, setH] = useState(SHEET);
  const [full, setFull] = useState(false);
  const [points, setPoints] = useState(0); // cuántos puntos con nombre llevas: el siguiente es letter(points)
  const [text, setText] = useState<{ p: Pt; value: string } | null>(null);
  const pan = usePan();
  const me = useRef({});
  const canvas = useRef<HTMLCanvasElement>(null);
  const last = useRef<Pt | null>(null);
  const from = useRef<{ p: Pt; before: ImageData } | null>(null); // inicio de la recta o el compás
  const restore = useRef<HTMLImageElement | ImageData | null>(null); // cambiar el alto borra el canvas: se vuelve a pintar
  const saveAfter = useRef(false); // tras cambiar el alto: guardar ya con el alto nuevo
  const textBox = useRef<HTMLTextAreaElement>(null);
  const snapOn = grid !== 'nada';

  const ctx2d = () => canvas.current!.getContext('2d')!;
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
  /** Cambia el alto conservando lo dibujado (o poniendo `img`) y guarda. */
  const resize = (newH: number, img: HTMLImageElement | ImageData | null) => {
    if (newH === h) {
      paintOn(canvas.current, img);
      return save();
    }
    restore.current = img;
    saveAfter.current = true;
    setH(newH);
  };
  const history = useHistory(() => ({ data: ctx2d().getImageData(0, 0, W, h), h }), (s: Snap) => resize(s.h, s.data));
  const addSheet = () => {
    history.record();
    resize(Math.min(h + SHEET, SHEET * MAX_SHEETS), ctx2d().getImageData(0, 0, W, h));
  };
  const clear = () => {
    history.record();
    setPoints(0);
    resize(SHEET, null);
  };
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (active !== me.current || !(e.ctrlKey || e.metaKey) || (e.target as HTMLElement).closest?.('input, textarea')) return;
      const k = e.key.toLowerCase();
      if (k === 'z' && !e.shiftKey) history.undo();
      else if (k === 'y' || (k === 'z' && e.shiftKey)) history.redo();
      else return;
      e.preventDefault();
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  });
  const download = async () => {
    const url = URL.createObjectURL(await exportPng(canvas.current!, snapOn));
    Object.assign(document.createElement('a'), { href: url, download: `pizarra-${id}.png` }).click();
    URL.revokeObjectURL(url);
  };
  const copy = async () => {
    try {
      await navigator.clipboard.write([new ClipboardItem({ 'image/png': exportPng(canvas.current!, snapOn) })]);
      return true;
    } catch {
      return false; // el navegador no deja copiar imágenes: queda la descarga
    }
  };

  const at = (e: PointerEvent<HTMLCanvasElement>): Pt => {
    const r = e.currentTarget.getBoundingClientRect();
    return [((e.clientX - r.left) / r.width) * W, ((e.clientY - r.top) / r.height) * h];
  };
  const pen = () => {
    const ctx = ctx2d();
    ctx.globalCompositeOperation = tool === 'goma' ? 'destination-out' : 'source-over';
    ctx.strokeStyle = color;
    ctx.lineWidth = tool === 'goma' ? width * 7 : width;
    ctx.lineCap = 'round';
    return ctx;
  };
  const textRef = useRef(text);
  useEffect(() => {
    textRef.current = text;
    if (text) textBox.current?.focus();
  }, [text]);
  // El blur del cuadro y el clic que lo provoca llaman los dos: el ref evita escribir el texto dos veces.
  const writeText = () => {
    const t = textRef.current;
    textRef.current = null;
    if (t?.value.trim()) {
      history.record();
      const ctx = pen();
      ctx.fillStyle = color;
      ctx.font = '34px "Crimson Pro", Georgia, serif';
      ctx.textBaseline = 'middle';
      t.value.split('\n').forEach((line, i) => ctx.fillText(line, t.p[0], t.p[1] + i * 40));
      save();
    }
    setText(null);
  };
  const down = (e: PointerEvent<HTMLCanvasElement>) => {
    if (e.button !== 0) return; // clic derecho o de en medio: navegar (lo toma la caja, ver usePan)
    active = me.current;
    const p = at(e);
    if (tool === 'texto') {
      e.preventDefault(); // sin esto el clic quita el foco del cuadro de texto recién abierto
      if (textRef.current) writeText();
      else setText({ p, value: '' });
      return;
    }
    history.record();
    if (tool === 'punto') {
      drawPoint(ctx2d(), snapTo(p, snapOn), letter(points), color);
      setPoints(points + 1);
      return save();
    }
    e.currentTarget.setPointerCapture(e.pointerId);
    if (tool === 'lapiz' || tool === 'goma') last.current = p;
    else from.current = { p: snapTo(p, snapOn), before: ctx2d().getImageData(0, 0, W, h) };
  };
  const move = (e: PointerEvent<HTMLCanvasElement>) => {
    const p = at(e);
    if (from.current) {
      // Vista previa: se vuelve al dibujo de antes y se traza la figura hasta el puntero.
      const ctx = pen(), [x, y] = from.current.p, q = snapTo(p, snapOn);
      ctx.putImageData(from.current.before, 0, 0);
      ctx.beginPath();
      if (tool === 'recta') {
        ctx.moveTo(x, y);
        ctx.lineTo(...q);
      } else {
        ctx.arc(x, y, Math.hypot(q[0] - x, q[1] - y), 0, 2 * Math.PI);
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
  const up = () => (last.current || from.current) && save();

  return (
    <div className={`board-box ${fit ? 'board-box--fit' : ''}`}>
      <BoardBar tool={tool} setTool={(t) => { writeText(); setTool(t); }} color={color} setColor={setColor}
        width={width} setWidth={setWidth} grid={grid} setGrid={setGrid} clear={clear} zoom={pan.zoom} step={pan.step}
        history={history} nextPoint={letter(points)} download={() => void download()} copy={copy} />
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
