// Pablo, el héroe de El Ascenso: máscara blanca, capa de hojas y una espada de losa. Sprite pixel propio en SVG.
const ROWS = [
  '.KKKK..............',
  'KSSSSK.............',
  'KSsssSK....KKKKK...',
  'KSsssSK..KKWWWWWKK.',
  'KSsssSK.KWWWWWWWWWK',
  'KSsssSKKWWWWWWWWWWK',
  'KSsssSKWWWWWWWWWWWK',
  'KSsssSKWEEEWWWWEEEK',
  'KSsssSKWWEEEWWEEEWK',
  'KSsssSKwWWEEWWEEWwK',
  'KSsssSKwWWWWWWWWWwK',
  '.KSssSKKwwWWWWWwwK.',
  '.KSSSKGLKKwwwwwKKG.',
  '..KSKGGLGGLKKGLGGLK',
  '..KHKGgGGLGGGGgGLGK',
  '..KHGgGGgGGLGGGgGGK',
  '...KGGgGDDDDDGgGLK.',
  '..KGLgKKDDDDDKKgGK.',
  '..KGK.GKDDKDDK.KGK.',
  '...K...KDK.KDK..K..',
  '.......KK...KK.....',
];
const PAL: Record<string, string> = {
  K: '#0b0a0e', S: '#9aa0a4', s: '#62676c', W: '#f1f2ea', w: '#b9beb0', E: '#050506',
  G: '#6fae3a', g: '#3d6b22', L: '#b4e06a', D: '#22242c', H: '#5a3e26',
};
const W = 19, H = ROWS.length;

const RECTS = ROWS.flatMap((row, y) =>
  [...row].map((c, x) => (PAL[c] ? <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill={PAL[c]} /> : null)),
);

export function Hero({ px = 5, className }: { px?: number; className?: string }) {
  return (
    <svg className={className} width={W * px} height={H * px} viewBox={`0 0 ${W} ${H}`} shapeRendering="crispEdges" role="img" aria-label="Pablo">
      {RECTS}
    </svg>
  );
}
