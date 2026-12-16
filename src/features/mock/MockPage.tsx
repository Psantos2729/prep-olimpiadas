import { useEffect, useState } from 'react';
import { BANK, LEVELS } from '@/content/bank';
import { Board } from '@/features/board/Board';
import { mmss } from '@/features/problem/Timer';
import { useProgress } from '@/state/progress';
import { Button } from '@/ui/primitives/Button';
import { Markdown } from '@/ui/primitives/Markdown';
import { Panel } from '@/ui/primitives/Panel';
import { Seg } from '@/ui/primitives/Seg';
import { MOCK_MODES, mockTotal, pickMock, type MockMode } from './mock';
import { MockGrade } from './MockGrade';

export interface MockRun { mode: MockMode; ids: string[]; start: number; minutes: number; done?: number }
const KEY = 'simulacro-actual'; // el simulacro en curso sobrevive a recargar o cerrar la pestaña

const load = (): MockRun | null => {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? 'null');
  } catch {
    return null;
  }
};
const store = (r: MockRun | null) => (r ? localStorage.setItem(KEY, JSON.stringify(r)) : localStorage.removeItem(KEY));

/** Simulacro: 3 problemas del banco con reloj, sin pistas; al final te calificas cada uno de 0 a 7. */
export function MockPage() {
  const { problems, mocks } = useProgress();
  const [run, setRun] = useState<MockRun | null>(load);
  const [mode, setMode] = useState<MockMode>('regional');
  const [minutes, setMinutes] = useState(270);
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  const save = (r: MockRun | null) => {
    store(r);
    setRun(r);
  };

  if (!run) {
    const begin = () => {
      const ids = pickMock(BANK, mode, (id) => !!problems[id]?.solved).map((p) => p.id);
      save({ mode, ids, start: Date.now(), minutes });
    };
    return (
      <main className="col">
        <h1 className="display">Simulacro</h1>
        <p className="muted">
          Como un día de olimpiada: 3 problemas del banco de dificultad creciente, con reloj y sin pistas. Trabaja en
          papel o en la pizarra. Al final ves las soluciones y te calificas cada problema de 0 a 7.
        </p>
        <Panel>
          <strong>Nivel</strong>
          <Seg name="mock-mode" value={mode} onChange={setMode}
            options={Object.entries(MOCK_MODES).map(([k, m]) => [k as MockMode, m.name])} />
          <strong>Tiempo</strong>
          <Seg name="mock-min" value={minutes} onChange={setMinutes} options={[[270, '4 h 30 (real)'], [180, '3 h'], [90, '1 h 30']]} />
          <Button onClick={begin}>Empezar el simulacro</Button>
        </Panel>
        {mocks.length > 0 && (
          <section>
            <h2>Tus simulacros</h2>
            <ul className="items">
              {[...mocks].reverse().map((m) => {
                const t = mockTotal(m.scores);
                return (
                  <li key={m.at}>
                    <span>{MOCK_MODES[m.mode as MockMode]?.name ?? m.mode} <span className="muted small">· {new Date(m.at).toLocaleDateString('es')} · {m.minutes} min</span></span>
                    <span className={t.solved >= 2 ? 'ok' : 'warn'}>{t.points}/21 · {m.scores.join(' + ')}</span>
                  </li>
                );
              })}
            </ul>
          </section>
        )}
      </main>
    );
  }

  const list = run.ids.map((id) => BANK.find((p) => p.id === id)!).filter(Boolean);
  const left = Math.max(0, run.start + run.minutes * 60_000 - now) / 1000;
  if (run.done || left === 0)
    return <MockGrade run={{ ...run, done: run.done ?? run.start + run.minutes * 60_000 }} list={list} onDone={() => save(null)} />;

  return (
    <main className="col">
      <div className="row between">
        <h1 className="display">Simulacro</h1>
        <span className={`chip ${left < 600 ? 'chip--warn' : ''}`}>⏱ Quedan <b>{mmss(left)}</b></span>
      </div>
      <p className="muted small">Sin pistas ni soluciones hasta terminar. Si cierras la página, el reloj sigue corriendo.</p>
      {list.map((p, i) => (
        <Panel key={p.id}>
          <div className="row between">
            <strong>Problema {i + 1}</strong>
            <span className="tag">{LEVELS[p.level]}</span>
          </div>
          <Markdown text={p.statement} />
          <Board problemId={p.id} />
        </Panel>
      ))}
      <div className="row between">
        <Button variant="ghost" onClick={() => window.confirm('¿Abandonar el simulacro? No se guarda.') && save(null)}>Abandonar</Button>
        <Button onClick={() => save({ ...run, done: Date.now() })}>Terminar y calificarme</Button>
      </div>
    </main>
  );
}
