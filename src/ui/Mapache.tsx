// Mapache, el compañero de Pablo: chiquito, gris y con ojeras enormes. Sprite pixel propio en SVG.
const ROWS = [
  '.KK......KK.....',
  'KgGK....KGgK....',
  'KGgGKKKKGgGK....',
  'KGGWGGGGWGGK....',
  'KMMMMGGMMMMK....',
  'KMWEMGGMEWMK....',
  'KMPPMWWMPPMK....',
  'KPPPWWWWPPPK....',
  '.KWWWNNWWWK.....',
  '..KWWWWWWK...KK.',
  '.KGGKKKKGGK.KMGK',
  'KGGGWWWWGGGKKGMK',
  'KGgGWWWWGgGKMGMK',
  'KGgGWWWWGgGKGMK.',
  '.KGGGGGGGGGKMK..',
  '.KgK....KgKKK...',
  '.KK......KK.....',
];
const PAL: Record<string, string> = {
  K: '#0b0a0e', G: '#8b9098', g: '#5d626b', W: '#e6e3da', M: '#25232c', E: '#f3e9a8', P: '#5b3f6e', N: '#050506',
};
const W = 16, H = ROWS.length;

const RECTS = ROWS.flatMap((row, y) =>
  [...row].map((c, x) => (PAL[c] ? <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill={PAL[c]} /> : null)),
);

export function Mapache({ px = 3, className }: { px?: number; className?: string }) {
  return (
    <svg className={className} width={W * px} height={H * px} viewBox={`0 0 ${W} ${H}`} shapeRendering="crispEdges" role="img" aria-label="Mapache">
      {RECTS}
    </svg>
  );
}
