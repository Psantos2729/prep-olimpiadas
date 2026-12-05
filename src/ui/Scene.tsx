import { useEffect } from 'react';
import { bgUrl, zoneOf } from '@/content/zones';

/** Fondo pixel de la zona detrás de la página; también pinta el acento (--zone) de toda la app. `soft` lo deja más visible. */
export function Scene({ zone, background, soft = false }: { zone: number; background: string; soft?: boolean }) {
  const { color } = zoneOf(zone);
  useEffect(() => {
    document.documentElement.style.setProperty('--zone', color);
    return () => {
      document.documentElement.style.removeProperty('--zone');
    };
  }, [color]);
  return <div className={soft ? 'scene scene--soft' : 'scene'} key={background} aria-hidden="true" style={{ backgroundImage: `url(${bgUrl(background)})` }} />;
}
