import type { CSSProperties } from "react";

/**
 * The pixel startup face: a 20 x 20 grid, so at 60px a cell is 3px and every
 * edge lands on a whole pixel. Use it at multiples of 20px. The avatar plays
 * it on hover (avatar.tsx); the study lock and the 404 use <PixelFace>.
 * Styles in globals.css (.pixel-face).
 */
export const GRID = 20;

export type Cell = readonly [x: number, y: number];

/** One path per set of cells. */
export const cellPath = (cells: Cell[]) =>
  cells.map(([x, y]) => `M${x} ${y}h1v1h-1z`).join("");

export const allCells = Array.from(
  { length: GRID * GRID },
  (_, i): Cell => [i % GRID, Math.floor(i / GRID)],
);

/** The frame sits one cell in, with stepped corners that follow the tile's radius. */
export function isFrame([x, y]: Cell) {
  const far = GRID - 1;
  const [a, b] = [Math.min(x, far - x), Math.min(y, far - y)];
  return (a === 1 && b >= 3) || (b === 1 && a >= 3) || (a === 2 && b === 2);
}

/** CSS custom properties as a style prop. */
export const vars = (values: Record<string, string | number>) =>
  values as CSSProperties;

/* The features, each in the order it is drawn: the nose downwards, mouths
   from left to right. */
export const LIDS: Cell[] = [[6, 6], [13, 6]];
export const EYES: Cell[] = [[6, 7], [13, 7]];
/** Added to EYES, these shut them into a dash. */
export const SHUT: Cell[] = [[5, 7], [14, 7]];
export const NOSE: Cell[] = [[10, 6], [10, 7], [10, 8], [10, 9], [10, 10], [10, 11], [9, 11]];
export const SMILE: Cell[] = [[7, 13], [8, 14], [9, 14], [10, 14], [11, 14], [12, 13]];
export const FLAT: Cell[] = [[8, 14], [9, 14], [10, 14], [11, 14]];
export const FROWN: Cell[] = [[7, 14], [8, 13], [9, 13], [10, 13], [11, 13], [12, 14]];
export const YAWN: Cell[] = [
  [8, 13], [9, 13], [10, 13], [11, 13],
  [8, 14], [11, 14], [8, 15], [11, 15],
  [8, 16], [9, 16], [10, 16], [11, 16],
];

const FRAME = cellPath(allCells.filter(isFrame));

/**
 * waiting: straight-faced, blinks now and then.
 * no: frowns and shakes its head.
 * yes: the smile draws itself.
 * lost: frowns and looks left and right for something.
 */
export type Mood = "waiting" | "no" | "yes" | "lost";

const MOUTHS: Record<Mood, Cell[]> = { waiting: FLAT, no: FROWN, yes: SMILE, lost: FROWN };

/** The face on its own, always lit. Decorative: the text beside it says it. */
export function PixelFace({ mood, className = "" }: { mood: Mood; className?: string }) {
  return (
    <svg
      viewBox={`0 0 ${GRID} ${GRID}`}
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={`pixel-face ${className}`}
      data-mood={mood}
    >
      <path d={FRAME} />
      <g className="pixel-head">
        <g className="pixel-eyes">
          <path className="pixel-lids" d={cellPath(LIDS)} />
          <path d={cellPath(EYES)} />
        </g>
        <path d={cellPath(NOSE)} />
        <g key={mood}>
          {MOUTHS[mood].map((cell, i) => (
            <path
              key={i}
              className="pixel-mouth"
              d={cellPath([cell])}
              style={vars({ "--i": i })}
            />
          ))}
        </g>
      </g>
    </svg>
  );
}
