import { useEffect, useEffectEvent, useState, type ReactNode } from 'react';

const SECONDS = 5;

/** Botón que solo actúa si se mantiene presionado 5 segundos (ratón, dedo, Enter o Espacio). */
export function HoldButton({ onHold, children }: { onHold: () => void; children: ReactNode }) {
  const [left, setLeft] = useState<number | null>(null); // segundos que faltan; null = suelto
  const holding = left !== null;
  const fire = useEffectEvent(onHold);

  useEffect(() => {
    if (!holding) return;
    const tick = setInterval(() => setLeft((n) => n && Math.max(1, n - 1)), 1000);
    const end = setTimeout(() => { setLeft(null); fire(); }, SECONDS * 1000);
    return () => { clearInterval(tick); clearTimeout(end); };
  }, [holding]);

  const start = () => setLeft(SECONDS);
  const stop = () => setLeft(null);
  return (
    <button type="button" className={`btn btn--ghost btn--hold${holding ? ' is-holding' : ''}`}
      onPointerDown={(e) => e.button === 0 && start()} onPointerUp={stop} onPointerLeave={stop} onPointerCancel={stop}
      onKeyDown={(e) => { if (!e.repeat && (e.key === 'Enter' || e.key === ' ')) start(); }} onKeyUp={stop} onBlur={stop}
      onContextMenu={(e) => e.preventDefault()}>
      <span>{holding ? `Sigue presionando… ${left}` : children}</span>
    </button>
  );
}
