import { useEffect, useRef, useState, type PointerEvent } from 'react';

export const ZOOMS = [1, 1.5, 2, 3];

/**
 * Navegar la pizarra: arrastrar con clic derecho (o el botón de en medio) mueve la vista, y el zoom agranda
 * el dibujo dentro de su caja (Ctrl + rueda o los botones). El lápiz sigue en el clic izquierdo.
 */
export function usePan() {
  const [zoom, setZoom] = useState(1);
  const drag = useRef<{ x: number; y: number; left: number; top: number } | null>(null);
  const box = useRef<HTMLDivElement>(null);

  const zoomTo = (z: number) => {
    const el = box.current;
    if (!el) return setZoom(z);
    // Mantiene el centro de la vista al cambiar el zoom.
    const cx = (el.scrollLeft + el.clientWidth / 2) / zoom, cy = (el.scrollTop + el.clientHeight / 2) / zoom;
    setZoom(z);
    requestAnimationFrame(() => el.scrollTo(cx * z - el.clientWidth / 2, cy * z - el.clientHeight / 2));
  };
  const step = (dir: 1 | -1) => zoomTo(ZOOMS[Math.max(0, Math.min(ZOOMS.length - 1, ZOOMS.indexOf(zoom) + dir))]);
  const stepRef = useRef(step);
  useEffect(() => {
    stepRef.current = step;
  });
  useEffect(() => {
    // Ctrl + rueda: escucha nativa no pasiva, si no el navegador hace su propio zoom de página.
    const el = box.current;
    const wheel = (e: globalThis.WheelEvent) => {
      if (!e.ctrlKey) return;
      e.preventDefault();
      stepRef.current(e.deltaY < 0 ? 1 : -1);
    };
    el?.addEventListener('wheel', wheel, { passive: false });
    return () => el?.removeEventListener('wheel', wheel);
  }, []);

  const handlers = {
    onContextMenu: (e: React.MouseEvent) => e.preventDefault(),
    onPointerDown: (e: PointerEvent<HTMLDivElement>) => {
      if (e.button !== 2 && e.button !== 1) return;
      e.preventDefault();
      e.currentTarget.setPointerCapture(e.pointerId);
      drag.current = { x: e.clientX, y: e.clientY, left: e.currentTarget.scrollLeft, top: e.currentTarget.scrollTop };
    },
    onPointerMove: (e: PointerEvent<HTMLDivElement>) => {
      const d = drag.current;
      if (d) e.currentTarget.scrollTo(d.left - (e.clientX - d.x), d.top - (e.clientY - d.y));
    },
    onPointerUp: () => (drag.current = null),
  };
  return { zoom, step, box, handlers, panning: () => drag.current !== null };
}
