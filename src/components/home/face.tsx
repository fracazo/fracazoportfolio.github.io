"use client";

import {
  useEffect,
  useRef,
  useState,
  type MouseEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import {
  EYES,
  LIDS,
  NOSE,
  SHUT,
  SMILE,
  allCells,
  cellPath,
  isFrame,
  vars,
} from "../pixel-face";
import s from "./home.module.css";

const HEAD = cellPath([...allCells.filter(isFrame), ...NOSE]);

const PHOTO = "/images/avatar.webp";

/** The part of the 20 x 20 grid the face fills, and the photo with it. */
const SPAN = 18;

/** How long the photo takes to spread, and to close again. */
const OPEN_MS = 700;
const CLOSE_MS = 450;
/** Share of that time each cell is lit green before it turns to photo. */
const LIT = 0.16;
/** How long a tapped photo stays before the face comes back by itself. */
const TAP_STAY = 4000;

/* 4 x 4 ordered dither: breaks the spreading edge into loose pixels. */
const DITHER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

/** A point on the face, in cells. */
type Spot = { x: number; y: number };
const SMILE_SPOT: Spot = { x: SPAN / 2, y: 13 };

/** The corners outside the frame's steps stay empty, so the photo has the
    same outline as the face. */
const isCorner = (x: number, y: number) =>
  Math.min(x, SPAN - 1 - x) + Math.min(y, SPAN - 1 - y) < 2;

/** Draws the photo `p` of the way open (0 to 1), spreading from `from`. */
function paint(canvas: HTMLCanvasElement, photo: HTMLImageElement, p: number, from: Spot) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const cell = Math.round((canvas.clientWidth * devicePixelRatio) / SPAN);
  const size = cell * SPAN;
  if (canvas.width !== size) canvas.width = canvas.height = size;
  ctx.clearRect(0, 0, size, size);
  if (p <= 0) return;
  ctx.drawImage(photo, 0, 0, size, size);
  ctx.fillStyle = getComputedStyle(canvas).color;
  const reach = Math.hypot(Math.max(from.x, SPAN - from.x), Math.max(from.y, SPAN - from.y));
  for (let y = 0; y < SPAN; y++) {
    for (let x = 0; x < SPAN; x++) {
      const distance = Math.hypot(x + 0.5 - from.x, y + 0.5 - from.y) / reach;
      const jitter = DITHER[(y % 4) * 4 + (x % 4)] / 16;
      const at = (distance * 0.78 + jitter * 0.22) * (1 - LIT);
      if (p < at || isCorner(x, y)) ctx.clearRect(x * cell, y * cell, cell, cell);
      else if (p < at + LIT && p < 1) ctx.fillRect(x * cell, y * cell, cell, cell);
    }
  }
}

/**
 * The hero's pixel face. It smiles once as the page loads, blinks now and
 * then, and its eyes step one cell toward the pointer. Under a mouse, on a tap
 * or from the keyboard, green pixels spread from that point and turn into
 * Alex's photo; then they close again and the face smiles back.
 */
export function HomeFace() {
  const face = useRef<SVGSVGElement>(null);
  const eyes = useRef<SVGGElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const photo = useRef<HTMLImageElement>(null);
  /** How far open the photo is, and the point it spreads from. */
  const open = useRef(0);
  const from = useRef<Spot>(SMILE_SPOT);
  const pointer = useRef("");
  const [shown, setShown] = useState<false | "hover" | "tap" | "key">(false);

  // Ready before the first hover, without racing the page's own loading.
  useEffect(() => {
    const img = new Image();
    img.fetchPriority = "low";
    img.src = PHOTO;
    photo.current = img;
  }, []);

  useEffect(() => {
    const el = canvas.current;
    const img = photo.current;
    const svg = face.current;
    if (!el || !img || !svg) return;
    if (!shown && open.current === 0) return;
    let frame = 0;
    let live = true;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const show = () => {
      paint(el, img, open.current, from.current);
      // The smile waits under the photo, then draws itself again.
      svg.toggleAttribute("data-away", open.current > 0);
      // Gone once covered, or its edges show as hairlines round the photo.
      svg.style.visibility = open.current === 1 ? "hidden" : "";
    };
    const run = () => {
      if (!live) return;
      if (still) {
        open.current = shown ? 1 : 0;
        return show();
      }
      let last = performance.now();
      const tick = (now: number) => {
        const step = Math.max(0, now - last) / (shown ? OPEN_MS : -CLOSE_MS);
        last = now;
        open.current = Math.min(1, Math.max(0, open.current + step));
        show();
        if (open.current !== (shown ? 1 : 0)) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };
    // Without its file there is nothing to show: the face simply stays.
    img.decode().then(run, () => {});
    const timer = shown === "tap" ? setTimeout(() => setShown(false), TAP_STAY) : 0;
    return () => {
      live = false;
      cancelAnimationFrame(frame);
      clearTimeout(timer);
    };
  }, [shown]);

  /** Spreads from, or closes to, the point the reader touched. Not mid-way:
      moving it then would make the pixels jump. */
  const aim = (e: { clientX: number; clientY: number }) => {
    const r = canvas.current?.getBoundingClientRect();
    if (!r || (open.current > 0 && open.current < 1)) return;
    const on = (v: number) => Math.min(SPAN, Math.max(0, v * SPAN));
    from.current = {
      x: on((e.clientX - r.left) / r.width),
      y: on((e.clientY - r.top) / r.height),
    };
  };
  /* A finger also fires enter and leave around every touch, so those two only
     listen to a mouse or pen, and a click only to a finger or the keyboard. */
  const hover = (e: ReactPointerEvent, next: false | "hover") => {
    if (e.pointerType === "touch") return;
    aim(e);
    setShown(next);
  };
  const press = (e: MouseEvent) => {
    const key = e.detail === 0;
    if (!key && pointer.current !== "touch") return;
    if (!key) aim(e);
    else if (open.current === 0) from.current = SMILE_SPOT;
    setShown((was) => (was ? false : key ? "key" : "tap"));
  };

  useEffect(() => {
    // One cell left, right, up or down, with a dead zone around the face.
    const step = (d: number, zone: number) =>
      Math.abs(d) < zone ? 0 : Math.sign(d);
    const look = (e: PointerEvent) => {
      const r = face.current?.getBoundingClientRect();
      if (!r) return;
      const x = step(e.clientX - (r.left + r.width / 2), r.width * 0.2);
      const y = step(e.clientY - (r.top + r.height * 0.36), r.height * 0.2);
      eyes.current?.setAttribute("transform", `translate(${x} ${y})`);
    };
    const rest = () => eyes.current?.removeAttribute("transform");
    const root = document.documentElement;
    window.addEventListener("pointermove", look, { passive: true });
    window.addEventListener("pointerdown", look, { passive: true });
    root.addEventListener("pointerleave", rest);
    return () => {
      window.removeEventListener("pointermove", look);
      window.removeEventListener("pointerdown", look);
      root.removeEventListener("pointerleave", rest);
    };
  }, []);

  return (
    <button
      type="button"
      className={s.face}
      data-enter="2"
      aria-label="Photo of Alex"
      aria-pressed={shown !== false}
      onPointerEnter={(e) => hover(e, "hover")}
      onPointerLeave={(e) => hover(e, false)}
      onPointerDown={(e) => (pointer.current = e.pointerType)}
      onClick={press}
      onBlur={() => setShown((was) => (was === "key" ? false : was))}
    >
      <svg
        ref={face}
        viewBox="1 1 18 18"
        shapeRendering="crispEdges"
        aria-hidden="true"
      >
        <path d={HEAD} />
        <g ref={eyes}>
          <path className={s.lids} d={cellPath(LIDS)} />
          <path d={cellPath(EYES)} />
          <path className={s.shut} d={cellPath(SHUT)} />
        </g>
        {SMILE.map((cell, i) => (
          <path
            key={i}
            className={s.smile}
            d={cellPath([cell])}
            style={vars({ "--i": i })}
          />
        ))}
      </svg>
      <canvas ref={canvas} aria-hidden="true" />
    </button>
  );
}
