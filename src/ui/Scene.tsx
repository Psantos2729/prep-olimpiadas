import { useEffect } from 'react';
import { bgUrl, zoneOf } from '@/content/zones';

/** Fondo pixel de la zona detrás de la página; también pinta el acento (--zone) de toda la app. */
export function Scene({ zone, background }: { zone: number; background: string }) {
  const { color } = zoneOf(zone);
  useEffect(() => {
    document.documentElement.style.setProperty('--zone', color);
    return () => {
      document.documentElement.style.removeProperty('--zone');
    };
  }, [color]);
  return <div className="scene" aria-hidden="true" style={{ backgroundImage: `url(${bgUrl(background)})` }} />;
}
