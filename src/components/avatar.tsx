"use client";

import {
  useEffect,
  useState,
  useSyncExternalStore,
  type PointerEvent,
} from "react";
import {
  allCells,
  cellPath,
  EYES,
  GRID,
  isFrame,
  LIDS,
  NOSE,
  SHUT,
  SMILE,
  vars,
  type Cell,
} from "./pixel-face";

/* The old computer's screen in the photo, in cells. The takeover starts here. */
const CRT = { x: 4.8, y: 8.3 };
const STEPS = 14;

/* 4 x 4 ordered dither: breaks the spreading edge into loose pixels. */
const DITHER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

/** When a cell is taken over: its distance from the CRT, roughed up by the dither. */
function stepOf([x, y]: Cell) {
  const reach = Math.hypot(GRID - CRT.x, GRID - CRT.y);
  const distance = Math.hypot(x + 0.5 - CRT.x, y + 0.5 - CRT.y) / reach;
  const jitter = DITHER[(y % 4) * 4 + (x % 4)] / 16;
  return Math.min(STEPS - 1, Math.floor((distance * 0.78 + jitter * 0.22) * STEPS));
}

/* ---- The face, by time of day ---- */

type Part = { cell: Cell; at: number; as?: string };

/** Cells drawn one after another, `at` in ms after the screen has filled. */
const draw = (cells: Cell[], at: number, every = 0, as?: string): Part[] =>
  cells.map((cell, i) => ({ cell, at: at + i * every, as }));

/** Eyes, the nose downwards, then the smile from left to right. */
const awakeFace = [
  ...draw(LIDS, 0, 0, "avatar-lid"),
  ...draw(EYES, 0),
  ...draw(NOSE, 90, 22),
  ...draw(SMILE, 320, 45),
];

/** Up too early or too late: asleep with a smile, the eyes only open for a moment. */
const sleepyFace = [
  ...draw(SHUT, 0, 0, "avatar-shut"),
  ...draw(LIDS, 0, 0, "avatar-peek"),
  ...draw(EYES, 0),
  ...draw(NOSE, 90, 22),
  ...draw(SMILE, 320, 45),
];

/* The bands the greeting stamps on <html> (greeting.tsx). The rest of the day
   it is simply awake. */
const faceByDaypart: Record<string, Part[]> = {
  early: sleepyFace,
  late: sleepyFace,
  night: sleepyFace,
};

/* The Zs drift up and out of the tile, on the same 3px grid: each is a square
   letter, `size` cells wide, placed in cells from the tile's top right corner
   (y runs down, so above the tile is negative). */
const ZS = [
  { size: 4, x: 1, y: 3 },
  { size: 5, x: 6, y: -3 },
  { size: 6, x: 12, y: -10 },
];
const zCells = (size: number, dx: number, dy: number): Cell[] =>
  Array.from({ length: size }, (_, i): Cell[] => [
    [dx + i, dy],
    [dx + i, dy + size - 1],
    ...(i > 0 && i < size - 1 ? [[dx + size - 1 - i, dy + i] as const] : []),
  ]).flat();

const zzz = (
  <svg className="avatar-zzz" viewBox="0 -10 18 17" shapeRendering="crispEdges" aria-hidden="true">
    {ZS.map(({ size, x, y }, i) => (
      <path key={i} d={cellPath(zCells(size, x, y))} />
    ))}
  </svg>
);

const noSubscription = () => () => {};
const readDaypart = () => document.documentElement.dataset.daypart ?? "";

/* Built once: waking the avatar only flips an attribute on its wrapper. */
const screen = Array.from({ length: STEPS }, (_, step) => {
  const taken = allCells.filter((cell) => stepOf(cell) === step);
  const paper = cellPath(taken.filter((cell) => !isFrame(cell)));
  const frame = cellPath(taken.filter(isFrame));
  return (
    <g key={step} style={vars({ "--step": step })}>
      {paper && <path className="avatar-paper" d={paper} />}
      {frame && <path d={frame} />}
    </g>
  );
});

/* How long a tapped face stays before the photo comes back on its own. */
const TAP_STAY = 4000;

/**
 * The hero avatar: a still photo in a 60px rounded square. On hover, or a tap
 * on touch screens, the old computer in the photo takes over: pixels spread
 * from its screen until the whole avatar is a smiling startup face, asleep if
 * it is very early or late for the visitor. A second tap sends it back early. Styles in
 * globals.css (.avatar).
 */
export function Avatar() {
  const [awake, setAwake] = useState<false | "hover" | "tap">(false);
  const daypart = useSyncExternalStore(noSubscription, readDaypart, () => "");
  const face = faceByDaypart[daypart] ?? awakeFace;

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
    <div className="avatar-slot mt-24 mb-8 max-md:mt-14">
      <div
        className="avatar"
        data-awake={awake ? "" : undefined}
        onPointerEnter={hover("hover")}
        onPointerLeave={hover(false)}
        onPointerUp={tap}
      >
        <img src="/images/avatar.webp" alt="Alex Fracazo" width={60} height={60} />
        <svg
          viewBox={`0 0 ${GRID} ${GRID}`}
          shapeRendering="crispEdges"
          aria-hidden="true"
          style={vars({ "--last": STEPS - 1 })}
        >
          {/* Behind the cells once they have all landed, so the photo can't
              show through as hairlines when the browser is zoomed. */}
          <path
            className="avatar-paper"
            d={`M0 0h${GRID}v${GRID}H0z`}
            style={vars({ "--step": STEPS - 1 })}
          />
          {screen}
          {face.map(({ cell, at, as = "" }) => (
            <path
              key={`${cell.join()} ${as}`}
              className={`avatar-face ${as}`}
              d={cellPath([cell])}
              style={vars({ "--step": stepOf(cell), "--at": `${at}ms` })}
            />
          ))}
        </svg>
      </div>
      {face === sleepyFace && zzz}
    </div>
  );
}
