import { useCallback, useEffect, useLayoutEffect, useRef, useState, type PointerEvent } from 'react';
import { BoardBar, COLORS, type Grid, type Tool } from './BoardBar';
import { boardChannel, boardStore } from './store';
import { MAX_SHEETS, persist, prepare, SHEET, snapTo, W, type Pt } from './draw';
import { drawShape, EMPTY, hits, nextLetter, render, scaleFor, type Scene, type Shape } from './scene';
import { copy, download } from './share';
import { useHistory } from './history';
import { usePan } from './pan';
import { useHand } from './hand';
import { dropVertex, NO_TRI, triShape } from './triangle';
import './board.css';

let active: object | null = null; // la última pizarra que tocaste: a ella le llegan Ctrl+Z y Ctrl+Y
const half = (n: number) => Math.round(n * 2) / 2; // medio punto de precisión basta y achica lo guardado

/**
 * Superficie de la pizarra: lápiz, mano, regla, compás, triángulo, puntos con nombre, texto y goma (quita trazos
 * enteros), con deshacer y rehacer. Guarda trazos, no una imagen: se repinta nítida con cualquier zoom. Crece hacia abajo por
 * hojas. El fondo es CSS. Si la misma pizarra está abierta en otra ventana, se avisan por BroadcastChannel.
 */
export function BoardCanvas({ id, fit = false }: { id: string; fit?: boolean }) {
  const [color, setColor] = useState(COLORS[0][0]);
  const [tool, setTool] = useState<Tool>('lapiz');
  const [width, setWidth] = useState(5);
  const [name, setName] = useState(''); // nombre del próximo punto; vacío = la letra que sigue
  const [grid, setGrid] = useState<Grid>('nada');
  const [scene, setSceneState] = useState<Scene>(EMPTY);
  const [full, setFull] = useState(false);
  const [text, setText] = useState<{ p: Pt; value: string } | null>(null);
  const pan = usePan();
  const me = useRef({});
  const canvas = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef(scene); // los eventos del puntero llegan antes de que React vuelva a pintar
  const drawing = useRef<Shape | null>(null); // trazo, recta, círculo o punto a medio hacer
  const tri = useRef(NO_TRI);
  const erasing = useRef<{ before: Scene; last: Pt } | null>(null);
  const textBox = useRef<HTMLTextAreaElement>(null);
  const snapOn = grid !== 'nada';
  const { h } = scene;
  const scale = scaleFor(pan.zoom, h);

  const setScene = (s: Scene) => {
    sceneRef.current = s;
    setSceneState(s);
  };
  const save = (s: Scene) => void persist(id, s).then((ok) => setFull(!ok)); // sin espacio: sigue en pantalla y se avisa
  const commit = (next: Scene, before = sceneRef.current) => {
    history.record(before);
    setScene(next);
    save(next);
  };
  const add = (s: Shape) => commit({ ...sceneRef.current, shapes: [...sceneRef.current.shapes, s] });
  const history = useHistory(() => sceneRef.current, (s: Scene) => {
    setScene(s);
    save(s);
  });

  const hand = useHand(() => sceneRef.current, setScene, snapOn);
  /** Pinta la escena y encima lo que está a medio hacer. shortcut: repinta todo; cachear si va lento con miles de trazos */
  const paint = () => {
    const ctx = canvas.current?.getContext('2d');
    if (!canvas.current || !ctx) return;
    render(canvas.current, sceneRef.current, scale);
    for (const s of [drawing.current, triShape(tri.current, color, width)]) if (s) drawShape(ctx, s);
  };
  const paintRef = useRef(paint);
  useLayoutEffect(() => {
    paintRef.current = paint;
  });
  useLayoutEffect(() => paintRef.current(), [scene, scale, color, width]);
  const busy = useRef((): boolean => false);
  useLayoutEffect(() => {
    busy.current = () => !!drawing.current || !!erasing.current || hand.busy();
  });
  const load = useCallback(async () => {
    prepare();
    const s = await boardStore().get(id).catch(() => undefined);
    sceneRef.current = s ?? EMPTY;
    setSceneState(sceneRef.current);
  }, [id]);
  useEffect(() => {
    void load();
    const ch = boardChannel(); // solo llega de OTRAS ventanas: la propia no se recarga
    const sync = (e: MessageEvent) => e.data === id && !busy.current() && void load();
    ch.addEventListener('message', sync);
    return () => ch.removeEventListener('message', sync);
  }, [id, load]);

  const dropTri = () => {
    tri.current = NO_TRI;
    paint();
  };
  const pickTool = (t: Tool) => {
    writeText();
    dropTri();
    hand.clear();
    setTool(t);
  };
  const addSheet = () => commit({ ...sceneRef.current, h: Math.min(h + SHEET, SHEET * MAX_SHEETS) });
  const clear = () => commit(EMPTY);
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && active === me.current) return dropTri();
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
  const at = (e: PointerEvent<HTMLCanvasElement>): Pt => {
    const r = e.currentTarget.getBoundingClientRect();
    return [half(((e.clientX - r.left) / r.width) * W), half(((e.clientY - r.top) / r.height) * h)];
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
    if (t?.value.trim()) add({ t: 'text', c: color, p: t.p, s: t.value });
    setText(null);
  };
  /** Quita los trazos que toca la goma en el tramo de `a` a `b` (por tramos, para no saltarse líneas finas). */
  const erase = (a: Pt, b: Pt) => {
    const r = width * 3.5, steps = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / (r / 2)));
    const pts = Array.from({ length: steps + 1 }, (_, i): Pt => [a[0] + ((b[0] - a[0]) * i) / steps, a[1] + ((b[1] - a[1]) * i) / steps]);
    const shapes = sceneRef.current.shapes.filter((s) => !pts.some((p) => hits(s, p, r)));
    if (shapes.length !== sceneRef.current.shapes.length) setScene({ ...sceneRef.current, shapes });
  };
  const down = (e: PointerEvent<HTMLCanvasElement>) => {
    if (e.button !== 0) return; // clic derecho o de en medio: navegar (lo toma la caja, ver usePan)
    if (e.pointerType === 'touch' && pan.fingers() > 0) return cancel(); // segundo dedo: navegar, no dibujar
    active = me.current;
    const p = at(e);
    if (tool === 'texto') {
      e.preventDefault(); // sin esto el clic quita el foco del cuadro de texto recién abierto
      if (textRef.current) writeText();
      else setText({ p, value: '' });
      return;
    }
    e.currentTarget.setPointerCapture(e.pointerId);
    if (tool === 'goma') {
      erasing.current = { before: sceneRef.current, last: p };
      return erase(p, p);
    }
    if (tool === 'mano') return hand.down(p, e.pointerType === 'touch' ? 24 : 12);
    const q = snapTo(p, snapOn);
    if (tool === 'triangulo') tri.current = { ...tri.current, from: q, cur: q };
    else if (tool === 'lapiz') drawing.current = { t: 'pen', c: color, w: width, pts: [...p] };
    else if (tool === 'punto') drawing.current = { t: 'point', c: color, p: q, name: name.trim() || nextLetter(sceneRef.current.shapes) };
    else drawing.current = { t: tool === 'recta' ? 'line' : 'circle', c: color, w: width, a: q, b: q };
    if (tool !== 'lapiz') paint();
  };
  /** Deshace lo que empezó el primer dedo cuando llega el segundo. */
  const cancel = () => {
    if (erasing.current) setScene(erasing.current.before);
    hand.cancel();
    drawing.current = erasing.current = null;
    tri.current = { ...tri.current, from: null, cur: null };
    paint();
  };
  const move = (e: PointerEvent<HTMLCanvasElement>) => {
    if (pan.panning()) return;
    const p = at(e), d = drawing.current, ctx = canvas.current?.getContext('2d');
    if (erasing.current) {
      erase(erasing.current.last, p);
      erasing.current.last = p;
    } else if (d?.t === 'pen' && ctx) {
      const n = d.pts.length, x = d.pts[n - 2], y = d.pts[n - 1];
      if (n > 2 && Math.hypot(p[0] - x, p[1] - y) < 1.5) return;
      d.pts.push(...p);
      drawShape(ctx, { ...d, pts: [x, y, ...p] }); // solo el tramo nuevo: no repinta todo en cada movimiento
    } else if (hand.busy()) {
      hand.move(p);
    } else if (d && d.t !== 'pen') {
      if (d.t === 'point') d.p = snapTo(p, snapOn);
      else if (d.t !== 'text') d.b = snapTo(p, snapOn);
      paint();
    } else if (tri.current.from || tri.current.pts.length) {
      tri.current = { ...tri.current, cur: snapTo(p, snapOn) }; // con el mouse la vista previa sigue sin presionar
      paint();
    }
  };
  const up = () => {
    const d = drawing.current, before = erasing.current?.before ?? hand.up();
    drawing.current = erasing.current = null;
    if (before && before !== sceneRef.current) {
      history.record(before);
      save(sceneRef.current);
    }
    if (tri.current.from) {
      tri.current = dropVertex(tri.current);
      const done = tri.current.pts.length === 3 && triShape(tri.current, color, width);
      if (done) tri.current = NO_TRI;
      if (done) add(done);
      else paint();
    }
    if (d?.t === 'point') setName('');
    const empty = (d?.t === 'line' || d?.t === 'circle') && d.a[0] === d.b[0] && d.a[1] === d.b[1]; // un clic sin arrastrar
    if (d && !empty) add(d);
  };

  return (
    <div className={`board-box ${fit ? 'board-box--fit' : ''}`}>
      <BoardBar tool={tool} setTool={pickTool} color={color} setColor={setColor}
        width={width} setWidth={setWidth} grid={grid} setGrid={setGrid} clear={clear} zoom={pan.zoom} step={pan.step}
        history={history} nextPoint={nextLetter(scene.shapes)} name={name} setName={setName}
        download={() => void download(id, scene, snapOn)} copy={() => copy(scene, snapOn)} />
      {full && (
        <p role="alert" className="verdict verdict--bad small">
          No se pudo guardar este dibujo en el navegador. Revisa que haya espacio en el disco o borra en «pizarras» las que ya no uses.
        </p>
      )}
      <div className="board-scroll" ref={pan.box} {...pan.handlers}>
        <div className={`board-wrap board--${grid}`}
          style={{ '--rows': h / 50, '--axis': `${(360 / h) * 100}%`, width: `${pan.zoom * 100}%` } as React.CSSProperties}>
          <canvas ref={canvas} className={`board board--${tool}`} width={Math.round(W * scale)} height={Math.round(h * scale)}
            aria-label="Pizarra para dibujar" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} />
          {hand.box && (
            <div className="board-pick" style={{ left: `${(hand.box[0] / W) * 100}%`, top: `${(hand.box[1] / h) * 100}%`,
              width: `${((hand.box[2] - hand.box[0]) / W) * 100}%`, height: `${((hand.box[3] - hand.box[1]) / h) * 100}%` }} />
          )}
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
