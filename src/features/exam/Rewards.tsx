import { useEffect, useMemo, useState } from 'react';
import type { FxModule } from 'pixelfx';
import { Fx, type FxStep } from '@/ui/Fx';

type Load = { load: () => Promise<FxModule>; act?: boolean; opts?: Record<string, unknown> };

/** Baja los efectos (cada uno es su propio archivo) y los entrega en orden. */
function useSteps(list: Load[]) {
  const [steps, setSteps] = useState<FxStep[]>([]);
  useEffect(() => {
    let live = true;
    Promise.all(list.map((s) => s.load())).then((mods) => live && setSteps(mods.map((mod, i) => ({ mod, act: list[i].act, opts: list[i].opts }))));
    return () => { live = false; };
  }, [list]);
  return steps;
}

const SLASH = () => import('pixelfx/fx/melee/sword-slash');
const DEATH = () => import('pixelfx/fx/spawn/disintegrate');
const CHEST = () => import('pixelfx/fx/pickups/chest-open');
const BADGE = () => import('pixelfx/fx/ui/achievement');

/**
 * La pelea del examen: un tajo por cada problema bien resuelto (4 puntos o más), con la pausa al impactar.
 * Si apruebas, el enemigo se desintegra y aparece el cofre del módulo dominado.
 */
export function BossFight({ hits, passed }: { hits: number; passed: boolean }) {
  const list = useMemo<Load[]>(() => [
    ...Array.from({ length: Math.min(hits, 8) }, (_, i): Load => ({ load: SLASH, act: true, opts: { seed: i + 1 } })),
    // el enemigo cae donde estaba el muñeco de práctica del tajo (58 px a la derecha del héroe)
    ...(passed ? [{ load: DEATH, opts: { x: 134, y: 96, flip: true } }, { load: CHEST }] : []),
  ], [hits, passed]);
  const steps = useSteps(list);
  return <Fx steps={steps} w={200} h={112} className="reward-fx" />;
}

/** Medalla al aprobar un repaso. */
export function ReviewBadge() {
  const list = useMemo<Load[]>(() => [{ load: BADGE, opts: { title: 'REPASO', text: 'SUPERADO' } }], []);
  const steps = useSteps(list);
  return <Fx steps={steps} w={220} h={72} className="reward-fx" />;
}
