import { Suspense, useEffect } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { coldDue } from '@/features/cold/cold';
import { daysSinceBackup } from '@/state/backup';
import { MODULES } from '@/content/load';
import { useProgress } from '@/state/progress';
import { reviewState } from '@/state/reviews';
import { FloatingBoard } from '@/features/board/FloatingBoard';
import { Finder } from '@/features/finder/Finder';
import { finderAllowed } from '@/features/finder/find';

export function Layout() {
  const { pathname } = useLocation();
  const lastBackupAt = useProgress((s) => s.lastBackupAt);
  const hasWork = useProgress((s) => Object.keys(s.problems).length > 0 || s.notes.length > 0);
  const exams = useProgress((s) => s.exams);
  const history = useProgress((s) => s.history);
  const cold = useProgress((s) => s.cold);
  const due = MODULES.filter((m) => reviewState(m.id, exams[m.id], history)?.due || exams[m.id]?.reopened).length + coldDue(cold).length;
  const days = daysSinceBackup(lastBackupAt);
  const remind = hasWork && (days === null || days >= 7);

  useEffect(() => {
    window.scrollTo(0, 0); // cada pantalla nueva empieza arriba
  }, [pathname]);

  return (
    <div className="shell">
      <header className="topbar">
        <NavLink to="/" className="brand" aria-label="Prep Olimpiadas, ir al inicio">
          <img className="brand__logo" src={`${import.meta.env.BASE_URL}favicon.svg`} alt="" width={28} height={28} />
          El <span className="accent">Ascenso</span>
        </NavLink>
        <nav className="topbar__nav" aria-label="Principal">
          <NavLink to="/" end>ascenso</NavLink>
          <NavLink to="/repasos">repasos{due > 0 && <span className="badge">{due}</span>}</NavLink>
          <NavLink to="/practica">práctica</NavLink>
          <NavLink to="/banco">banco</NavLink>
          <NavLink to="/guiadas">guiadas</NavLink>
          <NavLink to="/historial">historial</NavLink>
          <NavLink to="/cuaderno">cuaderno</NavLink>
          <NavLink to="/pizarras">pizarras</NavLink>
          <NavLink to="/respaldo">respaldo</NavLink>
        </nav>
        {remind && (
          <NavLink to="/respaldo" className="topbar__user small warn">
            {days === null ? 'aún no tienes respaldo' : `respaldo de hace ${days} días`}
          </NavLink>
        )}
      </header>
      <div className="page" key={pathname}>
        <Suspense fallback={<p className="center muted">cargando…</p>}>
          <Outlet />
        </Suspense>
      </div>
      {finderAllowed(pathname) && <Finder />}
      <FloatingBoard />
      <footer className="footer muted small">Tu avance se guarda solo en este navegador.</footer>
    </div>
  );
}
