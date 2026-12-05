import { useEffect, useState } from 'react';
import type { FxModule } from 'pixelfx';
import { Fx, type FxStep } from './Fx';

// Clima de cada zona (pixelfx, weather/*). Se baja aparte al entrar, para no cargarlo en la portada inicial.
const LOAD: Record<number, () => Promise<FxModule>> = {
  1: () => import('pixelfx/fx/weather/fog'),
  2: () => import('pixelfx/fx/weather/fireflies'),
  3: () => import('pixelfx/fx/weather/falling-leaves'),
  4: () => import('pixelfx/fx/weather/god-rays'),
  5: () => import('pixelfx/fx/weather/storm'),
  6: () => import('pixelfx/fx/weather/aurora'),
};

/** El clima animado de la zona, a pantalla completa detrás del contenido. */
export function Ambient({ zone, className = 'ambient-fx' }: { zone: number; className?: string }) {
  const [steps, setSteps] = useState<FxStep[]>([]);
  useEffect(() => {
    let live = true;
    setSteps([]);
    LOAD[zone]?.().then((mod) => live && setSteps([{ mod }]));
    return () => { live = false; };
  }, [zone]);
  return <Fx steps={steps} w={320} h={180} className={className} />;
}
