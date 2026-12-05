// El héroe de El Ascenso: sprite pixel propio (capucha, capa y espada corta), dibujado con rectángulos SVG.
const ROWS = [
  '...KKKK....',
  '..KCCCCK...',
  '.KCCCCCCK..',
  '.KCKSSKCK..',
  '.KCSWSWCK..',
  '.KCSSSSCK..',
  'KCCCCCCCCK.',
  'KCCBBBBCCK.',
  'KCCBBBBCCKY',
  'KCCBBBBCCKY',
  '.KCBBBBCK.Y',
  '.KCCKKCCK..',
  '..KBK.KBK..',
  '..KK...KK..',
];
const PAL: Record<string, string> = { K: '#0b0a0e', C: '#3d3a52', S: '#d9c9a3', W: '#ffffff', B: '#6a5f8a', Y: '#e8e2c8' };

const RECTS = ROWS.flatMap((row, y) =>
  [...row].map((c, x) => (PAL[c] ? <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill={PAL[c]} /> : null)),
);

export function Hero({ px = 6, className }: { px?: number; className?: string }) {
  return (
    <svg className={className} width={11 * px} height={14 * px} viewBox="0 0 11 14" shapeRendering="crispEdges" aria-hidden="true">
      {RECTS}
    </svg>
  );
}

/** Partículas que flotan sobre la escena; posiciones fijas para que no salten en cada render. */
export function Particles({ color, n = 36 }: { color: string; n?: number }) {
  return (
    <div className="fx" aria-hidden="true">
      {Array.from({ length: n }, (_, i) => (
        <i key={i} style={{
          left: `${(i * 37) % 100}%`, top: `${(i * 53) % 100}%`, width: 2 + (i % 3), height: 2 + (i % 3), background: color,
          animationDuration: `${6 + ((i * 7) % 9)}s`, animationDelay: `${-((i * 13) % 12)}s`,
        }} />
      ))}
    </div>
  );
}
