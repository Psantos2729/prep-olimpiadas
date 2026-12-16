import { useEffect, useState } from 'react';

export const OLYMPIAD_MIN = 90; // 4 h 30 min para 3 problemas
export const mmss = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

/** Cronómetro desde que abriste el problema; se detiene en `stopAt`. Avisa si pasas el tiempo de olimpiada. */
export function Timer({ start, stopAt }: { start: number; stopAt?: number }) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    if (stopAt) return;
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [stopAt]);
  const s = ((stopAt ?? now) - start) / 1000, over = s > OLYMPIAD_MIN * 60;
  return (
    <span className={`chip ${over ? 'chip--warn' : ''}`} title={`En olimpiada tienes unos ${OLYMPIAD_MIN} minutos por problema`}>
      ⏱ {stopAt ? 'Tardaste ' : ''}<b>{mmss(s)}</b>{over ? ' · más que en olimpiada' : ` / ${OLYMPIAD_MIN}:00`}
    </span>
  );
}
