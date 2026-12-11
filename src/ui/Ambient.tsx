import { useEffect, useState } from 'react';
import type { FxModule } from 'pixelfx';
import { Fx, type FxStep } from './Fx';

// Clima de cada zona (pixelfx, weather/*). Se baja aparte al entrar, para no cargarlo en la portada inicial.
const LOAD: Record<number, () => Promise<FxModule>> = {
  1: () => import('pixelfx/fx/weather/falling-leaves'),
  2: () => import('pixelfx/fx/weather/fog'),
  3: () => import('pixelfx/fx/weather/fireflies'),
  4: () => import('pixelfx/fx/weather/rain'),
  5: () => import('pixelfx/fx/weather/god-rays'),
  6: () => import('pixelfx/fx/weather/fog'), // interior: humo de velas en tonos brasa, sin lluvia
  7: () => import('pixelfx/fx/weather/aurora'),
};

// Colores propios por zona (rampa de oscuro a claro); las demás usan los del efecto.
const OPTS: Record<number, Record<string, unknown>> = {
  4: { density: 0.35 }, // lluvia suave sobre el castillo
  6: { palette: ['#140a08', '#2a120c', '#42190f', '#5e2414', '#7d3418', '#a04a20', '#c8703a', '#e8a070'] },
};

/** El clima animado de la zona, a pantalla completa detrás del contenido. */
export function Ambient({ zone, className = 'ambient-fx' }: { zone: number; className?: string }) {
  const [steps, setSteps] = useState<FxStep[]>([]);
  useEffect(() => {
    let live = true;
    setSteps([]);
    LOAD[zone]?.().then((mod) => live && setSteps([{ mod, opts: OPTS[zone] }]));
    return () => { live = false; };
  }, [zone]);
  return <Fx steps={steps} w={320} h={180} className={className} />;
}
