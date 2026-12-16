import { useState, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { lessonsOf, MODULES, problemsOf } from '@/content/load';
import { isExamOnly, type ModuleDef } from '@/content/types';
import { bgUrl, isBoss, ZONES } from '@/content/zones';
import { moduleStatus, type ModuleStatus } from '@/state/mastery';
import { useProgress } from '@/state/progress';
import { reviewState } from '@/state/reviews';
import { weaknesses } from '@/state/weakness';
import { Ambient } from '@/ui/Ambient';
import { Hero } from '@/ui/Hero';
import { Mapache } from '@/ui/Mapache';
import { ProgressBar } from '@/ui/primitives/ProgressBar';
import './home.css';

const TAG = { open: 'EN CURSO', mastered: 'DOMINADO ✓', locked: '🔒 CERRADO' } as const;

/** Portada: la zona donde estás llena la pantalla; la torre de la derecha deja mirar las demás. */
export function HomePage() {
  const { exams, lessonsRead, problems, history, calibration } = useProgress();
  const [weak] = weaknesses(MODULES.filter((m) => moduleStatus(m, exams) !== 'locked'), { problems, exams, calibration });
  const due = MODULES.filter((m) => reviewState(m.id, exams[m.id], history)?.due || exams[m.id]?.reopened).length;
  const mastered = MODULES.filter((m) => moduleStatus(m, exams) === 'mastered').length;
  const solved = Object.values(problems).filter((p) => p.solved).length;
  const current = MODULES.find((m) => moduleStatus(m, exams) !== 'mastered');
  const hereZone = current?.zone ?? ZONES.length + 1; // una más que la última = ya venciste todo
  const [shown, setShown] = useState(Math.min(hereZone, ZONES.length));

  const z = ZONES[shown - 1];
  const state = z.n < hereZone ? 'won' : z.n === hereZone ? 'here' : 'locked';
  const mods = MODULES.filter((m) => m.zone === z.n);

  const progressOf = (m: ModuleDef) => {
    const items = [
      ...lessonsOf(m.id).map((l) => lessonsRead.includes(l.id)),
      ...problemsOf(m.id).filter((p) => !isExamOnly(p) && !p.challenge).map((p) => !!problems[p.id]?.solved),
    ];
    return [items.filter(Boolean).length, items.length];
  };

  return (
    <main className={`stage stage--${state}`} style={{ '--zone': z.color, '--bg': `url(${bgUrl(z.backgrounds[0])})` } as CSSProperties}>
      {/* Sin key: al cambiar de zona se reusan las capas grandes; solo el velo se rehace para el fundido */}
      <div className="stage__blur" aria-hidden="true" />
      <img className="stage__img" src={bgUrl(z.backgrounds[0])} alt="" />
      <div className="stage__veil" key={`v${z.n}`} aria-hidden="true" />
      <Ambient zone={z.n} />

      <header className="stage__title">
        <p className="stage__zn">ZONA {z.n} DE {ZONES.length}</p>
        <h1 className="stage__name">{state === 'locked' && '🔒 '}{z.name}</h1>
        <p className={`stage__boss ${state === 'won' ? 'stage__boss--won' : ''}`}>
          ☠ {z.enemy}
          <span className="hp" role="img" aria-label={state === 'won' ? 'enemigo vencido' : 'enemigo con vida completa'}>
            <span style={{ width: state === 'won' ? 0 : '100%' }} />
          </span>
        </p>
      </header>

      <div className="stage__hud">
        <span className="chip">Dominados <b>{mastered}</b>/{MODULES.length}</span>
        <Link to="/repasos" className={`chip ${due > 0 ? 'chip--warn' : ''}`}>Repasos <b>{due}</b></Link>
        <span className="chip">Resueltos <b>{solved}</b></span>
        {weak && <Link to="/debilidades" className="chip chip--warn">Punto flojo <b>{weak.module.id}</b></Link>}
      </div>

      {state === 'here' && <div className="stage__party"><Hero className="stage__hero" /><Mapache className="stage__pal" /></div>}

      <div className="stage__cards">
        {state === 'locked' && <p className="stage__lock">Vence a {ZONES[z.n - 2].enemy} para entrar a esta zona.</p>}
        {mods.map((m) => {
          const status: ModuleStatus = moduleStatus(m, exams);
          const [done, total] = progressOf(m);
          const prev = m.prerequisites.find((p) => !exams[p]?.passedAt);
          return (
            <Link key={m.id} to={`/modulo/${m.id}`} className={`mcard mcard--${status} ${isBoss(m) ? 'mcard--boss' : ''}`}>
              <span className="mcard__tag">{m.id} · {isBoss(m) && status !== 'mastered' ? 'PELEA DE ZONA' : TAG[status]}</span>
              <span className="mcard__title">{m.title}</span>
              {status === 'open' && total > 0 && <ProgressBar value={done} max={total} label={`Avance de ${m.id}`} />}
              <span className="mcard__cta">
                {status === 'open' ? 'Continuar ▸' : status === 'mastered' ? 'Volver a entrar' : `domina ${prev}`}
              </span>
            </Link>
          );
        })}
      </div>

      <nav className="tower" aria-label="Zonas de El Ascenso">
        {[...ZONES].reverse().map((t) => (
          <button key={t.n} type="button" className={`tower__zone ${t.n === shown ? 'tower__zone--on' : ''} ${t.n > hereZone ? 'tower__zone--locked' : ''} ${t.n === hereZone ? 'tower__zone--here' : ''}`}
            aria-pressed={t.n === shown} aria-label={`Zona ${t.n}: ${t.name}${t.n === hereZone ? ' (estás aquí)' : ''}`} onClick={() => setShown(t.n)}>
            <span className="tower__label">{t.n} · {t.name}</span>
            <span className="tower__thumb" style={{ backgroundImage: `url(${bgUrl(t.backgrounds[0])})` }} />
          </button>
        ))}
      </nav>
    </main>
  );
}
