import type { CSSProperties } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getModule, lessonsOf, problemsOf } from '@/content/load';
import { isExamOnly } from '@/content/types';
import { isBoss, sceneOf, zoneOf } from '@/content/zones';
import { moduleStatus } from '@/state/mastery';
import { useProgress } from '@/state/progress';
import { Ambient } from '@/ui/Ambient';
import { Hero } from '@/ui/Hero';
import { Mapache } from '@/ui/Mapache';
import { Panel } from '@/ui/primitives/Panel';
import { Scene } from '@/ui/Scene';
import { pathSteps, type Step } from './path';
import './module.css';

const KIND = { numeric: 'numérico', choice: 'opción múltiple', proof: 'demostración' } as const;
const CHAPTER = { lesson: 'I · Lecciones', problem: 'II · Pruebas', exam: 'III · El examen' } as const;

/** Detalle del módulo: un camino que baja por la escena, de las lecciones a los problemas y al examen. */
export function ModulePage() {
  const { moduleId = '' } = useParams();
  const { exams, lessonsRead, problems, quizRight } = useProgress();
  const mod = getModule(moduleId);
  if (!mod) return <p className="center muted">No existe el módulo {moduleId}.</p>;

  const status = moduleStatus(mod, exams);
  const lessons = lessonsOf(mod.id);
  const practice = problemsOf(mod.id).filter((p) => !isExamOnly(p));
  const steps = pathSteps(status, lessons, practice, lessonsRead, problems);
  const zone = zoneOf(mod.zone);
  const boss = isBoss(mod);
  const best = exams[mod.id]?.best;
  const count = (k: Step['kind']) => steps.filter((s) => s.kind === k && !s.challenge);
  const doneOf = (k: Step['kind']) => count(k).filter((s) => s.state === 'done').length;

  let side = 0; // alterna izquierda y derecha para que el camino serpentee
  const card = (s: Step, i: number) => {
    if (s.kind === 'lesson') {
      const l = lessons.find((x) => x.id === s.id)!;
      const quiz = l.quiz && s.state !== 'done' ? ` · cierre ${quizRight[l.id]?.length ?? 0}/${l.quiz.length}` : '';
      return { to: `/leccion/${l.id}`, kicker: `Lección ${lessons.indexOf(l) + 1}${quiz}`, title: l.title, mark: String(lessons.indexOf(l) + 1) };
    }
    if (s.kind === 'problem') {
      const p = practice.find((x) => x.id === s.id)!;
      const r = problems[p.id];
      const score = r?.solved && r.score !== undefined ? ` · ${r.score}/7` : '';
      return { to: `/problema/${p.id}`, kicker: `${p.challenge ? 'Reto · ' : ''}${KIND[p.kind]}${score}`, title: p.title, mark: String(i - lessons.length + 1) };
    }
    return { to: `/examen/${mod.id}`, kicker: boss ? 'Jefe de zona' : 'Examen de dominio', title: boss ? zone.enemy : `Domina ${mod.id}`, mark: '☠' };
  };

  return (
    <main className="mod">
      <Scene zone={mod.zone} background={sceneOf(mod)} soft />
      <Ambient zone={mod.zone} className="ambient-fx ambient-fx--fixed" />

      <header className="mod__head">
        <Link to="/" className="crumbs">← El Ascenso · Zona {zone.n} · {zone.name}</Link>
        <h1 className="mod__title">{mod.id} · {mod.title}</h1>
        <p className="mod__summary">{mod.summary}</p>
        <div className="mod__chips">
          <span className="chip">Lecciones <b>{doneOf('lesson')}</b>/{count('lesson').length}</span>
          <span className="chip">Pruebas <b>{doneOf('problem')}</b>/{count('problem').length}</span>
          <span className="chip">{status === 'mastered' ? <b className="ok">Dominado ✓</b> : best !== undefined ? <>Mejor examen <b>{best} %</b></> : 'Examen pendiente'}</span>
        </div>
      </header>

      {exams[mod.id]?.reopened && (
        <Panel tone="warn" className="mod__note">
          <p>Fallaste un repaso de este módulo: vuelve a presentar el examen para dominarlo otra vez. Los módulos siguientes siguen abiertos.</p>
        </Panel>
      )}
      {status === 'locked' && (
        <Panel tone="warn" className="mod__note">
          <p>
            Puedes leer las lecciones, pero las pruebas y el examen se abren al dominar{' '}
            {mod.prerequisites.map((p, i) => (
              <span key={p}>{i ? ', ' : ''}<Link to={`/modulo/${p}`}>{p}</Link></span>
            ))}.
          </p>
        </Panel>
      )}

      <ol className="trail" style={{ '--zone': zone.color } as CSSProperties}>
        {steps.map((s, i) => {
          const c = card(s, i);
          const chapter = i === 0 || steps[i - 1].kind !== s.kind;
          const where = s.kind === 'exam' ? 'center' : side++ % 2 ? 'right' : 'left';
          const body = (
            <>
              <span className="step__kicker">{s.state === 'next' ? '▸ Siguiente · ' : ''}{c.kicker}</span>
              <span className="step__title">{c.title}</span>
              {s.kind === 'exam' && (
                <span className="step__meta">
                  {mod.examMinutes} min · pistas con tope · aprueba con {mod.passScore} %
                  {s.state !== 'locked' && <span className="step__go">{status === 'mastered' ? 'Volver a presentarlo' : boss ? 'Enfrentarlo ▸' : 'Ir al examen ▸'}</span>}
                </span>
              )}
            </>
          );
          return [
            chapter && <li key={`c-${s.kind}`} className="trail__chapter"><span>{CHAPTER[s.kind]}</span></li>,
            <li key={s.id} className={`step step--${s.state} step--${where} step--${s.kind} ${s.challenge ? 'step--challenge' : ''}`}>
              <span className="step__node" aria-hidden="true"><span>{s.state === 'done' ? '✓' : s.state === 'locked' ? '·' : c.mark}</span></span>
              {s.state === 'next' && <span className="step__hero"><Hero px={4} /><Mapache /></span>}
              {s.state === 'locked' ? (
                <div className="step__card" aria-disabled="true">{body}</div>
              ) : (
                <Link to={c.to} className="step__card">{body}</Link>
              )}
            </li>,
          ];
        })}
      </ol>
    </main>
  );
}
