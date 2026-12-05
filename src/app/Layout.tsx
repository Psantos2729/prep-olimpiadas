import { Suspense, useEffect } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { daysSinceBackup } from '@/state/backup';
import { useProgress } from '@/state/progress';

export function Layout() {
  const { pathname } = useLocation();
  const lastBackupAt = useProgress((s) => s.lastBackupAt);
  const hasWork = useProgress((s) => Object.keys(s.problems).length > 0);
  const days = daysSinceBackup(lastBackupAt);
  const remind = hasWork && (days === null || days >= 7);

  useEffect(() => {
    window.scrollTo(0, 0); // cada pantalla nueva empieza arriba
  }, [pathname]);

  return (
    <div className="shell">
      <header className="topbar">
        <NavLink to="/" className="brand" aria-label="Prep Olimpiadas, ir al inicio">
          ∑ prep<span className="accent">olimpiadas</span>
        </NavLink>
        <nav className="topbar__nav" aria-label="Principal">
          <NavLink to="/" end>ruta</NavLink>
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
      <footer className="footer muted small">Tu avance se guarda solo en este navegador.</footer>
    </div>
  );
}
