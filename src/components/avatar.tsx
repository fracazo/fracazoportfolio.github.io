"use client";

import { useEffect, useState, type CSSProperties, type PointerEvent } from "react";

/* The hover screen is a 20 x 20 grid over the 60px photo, so a cell is 3px
   and every edge lands on a whole pixel. */
const GRID = 20;
/* The old computer's screen in the photo, in cells. The takeover starts here. */
const CRT = { x: 4.8, y: 8.3 };
const STEPS = 14;

/* 4 x 4 ordered dither: breaks the spreading edge into loose pixels. */
const DITHER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

type Cell = readonly [x: number, y: number];

/** When a cell is taken over: its distance from the CRT, roughed up by the dither. */
function stepOf([x, y]: Cell) {
  const reach = Math.hypot(GRID - CRT.x, GRID - CRT.y);
  const distance = Math.hypot(x + 0.5 - CRT.x, y + 0.5 - CRT.y) / reach;
  const jitter = DITHER[(y % 4) * 4 + (x % 4)] / 16;
  return Math.min(STEPS - 1, Math.floor((distance * 0.78 + jitter * 0.22) * STEPS));
}

/** The frame sits one cell in, with stepped corners that follow the 14px radius. */
function isFrame([x, y]: Cell) {
  const far = GRID - 1;
  const [a, b] = [Math.min(x, far - x), Math.min(y, far - y)];
  return (a === 1 && b >= 3) || (b === 1 && a >= 3) || (a === 2 && b === 2);
}

const path = (cells: Cell[]) => cells.map(([x, y]) => `M${x} ${y}h1v1h-1z`).join("");

const cells = Array.from({ length: GRID * GRID }, (_, i): Cell => [i % GRID, Math.floor(i / GRID)]);
const screen = Array.from({ length: STEPS }, (_, step) => {
  const taken = cells.filter((cell) => stepOf(cell) === step);
  return {
    paper: path(taken.filter((cell) => !isFrame(cell))),
    frame: path(taken.filter(isFrame)),
  };
});

/* The face, in the order it is drawn: eyes, the nose downwards, then the
   smile from left to right. `at` is in ms after the screen has filled. */
const LIDS: Cell[] = [[6, 6], [13, 6]];
const EYES: Cell[] = [[6, 7], [13, 7]];
const NOSE: Cell[] = [[10, 6], [10, 7], [10, 8], [10, 9], [10, 10], [10, 11], [9, 11]];
const SMILE: Cell[] = [[7, 13], [8, 14], [9, 14], [10, 14], [11, 14], [12, 13]];
const face = [
  ...LIDS.map((cell) => ({ cell, at: 0, lid: true })),
  ...EYES.map((cell) => ({ cell, at: 0, lid: false })),
  ...NOSE.map((cell, i) => ({ cell, at: 90 + i * 22, lid: false })),
  ...SMILE.map((cell, i) => ({ cell, at: 320 + i * 45, lid: false })),
];

const vars = (values: Record<string, string | number>) => values as CSSProperties;

/* Built once: waking the avatar only flips an attribute on its wrapper. */
const startupFace = (
  <svg
    viewBox={`0 0 ${GRID} ${GRID}`}
    shapeRendering="crispEdges"
    aria-hidden="true"
    style={vars({ "--last": STEPS - 1 })}
  >
    {/* Behind the cells once they have all landed, so the photo can't show
        through as hairlines when the browser is zoomed. */}
    <path
      className="avatar-paper"
      d={`M0 0h${GRID}v${GRID}H0z`}
      style={vars({ "--step": STEPS - 1 })}
    />
    {screen.map(({ paper, frame }, step) => (
      <g key={step} style={vars({ "--step": step })}>
        {paper && <path className="avatar-paper" d={paper} />}
        {frame && <path className="avatar-ink" d={frame} />}
      </g>
    ))}
    {face.map(({ cell, at, lid }) => (
      <path
        key={cell.join()}
        className={lid ? "avatar-face avatar-lid" : "avatar-face"}
        d={path([cell])}
        style={vars({ "--step": stepOf(cell), "--at": `${at}ms` })}
      />
    ))}
  </svg>
);

/* How long a tapped face stays before the photo comes back on its own. */
const TAP_STAY = 4000;

/**
 * The hero avatar: a still photo in a 60px rounded square. On hover, or a tap
 * on touch screens, the old computer in the photo takes over: pixels spread
 * from its screen until the whole avatar is a smiling startup face. A second
 * tap sends it back early. Styles in globals.css (.avatar).
 */
export function Avatar() {
  const [awake, setAwake] = useState<false | "hover" | "tap">(false);

  useEffect(() => {
    if (awake !== "tap") return;
    const timer = setTimeout(() => setAwake(false), TAP_STAY);
    return () => clearTimeout(timer);
  }, [awake]);

  /* A finger also fires enter and leave around every touch, so those two only
     listen to a mouse or pen. A scroll cancels the pointer, so a finger's
     pointerup is always a tap. */
  const hover = (next: false | "hover") => (event: PointerEvent) => {
    if (event.pointerType !== "touch") setAwake(next);
  };
  const tap = (event: PointerEvent) => {
    if (event.pointerType === "touch") setAwake((was) => (was ? false : "tap"));
  };

  return (
    <div
      className="avatar mt-24 mb-8 max-md:mt-14"
      data-awake={awake ? "" : undefined}
      onPointerEnter={hover("hover")}
      onPointerLeave={hover(false)}
      onPointerUp={tap}
    >
      <img src="/images/avatar.webp" alt="Alex Fracazo" width={60} height={60} />
      {startupFace}
    </div>
  );
}
