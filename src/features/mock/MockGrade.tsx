import { useState } from 'react';
import { COMPETITIONS, sourceSearch, type BankProblem } from '@/content/bank';
import { useProgress } from '@/state/progress';
import { Button } from '@/ui/primitives/Button';
import { Markdown } from '@/ui/primitives/Markdown';
import { Panel } from '@/ui/primitives/Panel';
import { Seg } from '@/ui/primitives/Seg';
import { MOCK_PASS, mockTotal } from './mock';
import type { MockRun } from './MockPage';

const POINTS: [number, string][] = [0, 1, 2, 3, 4, 5, 6, 7].map((n) => [n, String(n)]);

/** Fin del simulacro: soluciones a la vista y tu nota de 0 a 7 por problema. Se guarda en el banco y en el historial. */
export function MockGrade({ run, list, onDone }: { run: MockRun & { done: number }; list: BankProblem[]; onDone: () => void }) {
  const { saveProblem, addMock } = useProgress();
  const [scores, setScores] = useState<(number | null)[]>(list.map(() => null));
  const [open, setOpen] = useState<string | null>(null);
  const ready = scores.every((s) => s !== null);
  const used = Math.round((run.done - run.start) / 60_000);

  const finish = () => {
    const s = scores as number[];
    list.forEach((p, i) => saveProblem(p.id, { solved: s[i] >= MOCK_PASS, score: s[i], hintsUsed: 0, seconds: (run.done - run.start) / 1000 }));
    addMock({ mode: run.mode, ids: list.map((p) => p.id), scores: s, minutes: Math.min(used, run.minutes), at: new Date().toISOString() });
    onDone();
  };

  return (
    <main className="col">
      <h1 className="display">Califica tu simulacro</h1>
      <p className="muted">
        Usaste {Math.min(used, run.minutes)} de {run.minutes} minutos. Lee cada solución y ponte la nota que te daría
        un jurado: 7 completo, 5–6 con detalles, 1–2 por avances reales, 0 si solo hay ideas sueltas.
      </p>
      {list.map((p, i) => (
        <Panel key={p.id}>
          <div className="row between">
            <strong>Problema {i + 1}</strong>
            <span className="tag">{COMPETITIONS[p.competition] ?? p.competition} {p.year} · P{p.number}</span>
          </div>
          <Markdown text={p.statement} />
          {p.solution ? (
            open === p.id ? (
              <div className="hint enter">
                <strong className="warn small">Solución paso a paso</strong>
                <Markdown text={p.solution} />
              </div>
            ) : (
              <Button variant="ghost" onClick={() => setOpen(p.id)}>Ver la solución</Button>
            )
          ) : (
            <a className="small" href={sourceSearch(p)} target="_blank" rel="noreferrer">Soluciones en AoPS ↗</a>
          )}
          <div className="row small">
            Tu nota:
            <Seg name={`mock-${p.id}`} value={scores[i]} onChange={(v) => setScores(scores.map((x, j) => (j === i ? v : x)))} options={POINTS} />
          </div>
        </Panel>
      ))}
      {ready && (
        <p role="status" className="verdict verdict--ok enter">
          Total: {mockTotal(scores as number[]).points}/21 · {mockTotal(scores as number[]).solved} de 3 resueltos (5 o más).
        </p>
      )}
      <Button onClick={finish} disabled={!ready}>Guardar el simulacro</Button>
    </main>
  );
}
