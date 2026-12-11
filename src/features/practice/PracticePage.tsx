import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MODULES, problemsOf } from '@/content/load';
import { isExamOnly } from '@/content/types';
import { ZONES } from '@/content/zones';
import { useProgress } from '@/state/progress';
import { Button } from '@/ui/primitives/Button';

/** Práctica suelta: todos los problemas de los módulos ya dominados, mezclados. Se abre al vencer el Valle (zona 2). */
export function PracticePage() {
  const { exams, problems } = useProgress();
  const navigate = useNavigate();
  const [zone, setZone] = useState(0); // 0 = todas
  const [pending, setPending] = useState(true);
  const won = MODULES.filter((m) => exams[m.id]?.passedAt);
  const open = MODULES.filter((m) => m.zone <= 2).every((m) => exams[m.id]?.passedAt);

  if (!open)
    return (
      <main className="col">
        <h1 className="display">Práctica general</h1>
        <p className="muted">Se abre al vencer al {ZONES[1].enemy}, el jefe del {ZONES[1].name}.</p>
      </main>
    );

  const list = won
    .filter((m) => !zone || m.zone === zone)
    .flatMap((m) => problemsOf(m.id).filter((p) => !isExamOnly(p)).map((p) => ({ p, m })))
    .filter(({ p }) => !pending || !problems[p.id]?.solved);
  const random = () => navigate(`/problema/${list[Math.floor(Math.random() * list.length)].p.id}`);

  return (
    <main className="col">
      <h1 className="display">Práctica general</h1>
      <p className="muted">Problemas de todo lo que ya dominaste, para no perder la mano. Pide uno al azar o elige.</p>
      <div className="tabs" role="group" aria-label="Zona">
        {[0, ...new Set(won.map((m) => m.zone))].map((z) => (
          <button key={z} type="button" className={`tab ${z === zone ? 'tab--on' : ''}`} aria-pressed={z === zone} onClick={() => setZone(z)}>
            {z ? ZONES[z - 1].name : 'Todas'}
          </button>
        ))}
      </div>
      <div className="row between">
        <label className="row small">
          <input type="checkbox" checked={pending} onChange={(e) => setPending(e.target.checked)} /> solo sin resolver
        </label>
        <Button onClick={random} disabled={!list.length}>Sorpréndeme</Button>
      </div>
      {!list.length && <p className="muted">No queda ninguno sin resolver aquí. ¡Bien!</p>}
      <ul className="items">
        {list.map(({ p, m }) => (
          <li key={p.id}>
            <Link to={`/problema/${p.id}`}>
              <span>{p.challenge && <span className="tag tag--warn">reto</span>} {p.title} <span className="muted small">· {m.id}</span></span>
              {problems[p.id]?.solved && <span className="ok">✓</span>}
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
