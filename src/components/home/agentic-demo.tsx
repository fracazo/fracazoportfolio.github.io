"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import {
  Icon,
  inOut,
  lerp,
  outCubic,
  outQuart,
  Product,
  prog,
} from "@/components/playhq-screen";
import s from "./home.module.css";

const REQUEST =
  "Add a row of summary cards to the admin home page: open registrations, games this week, pending requests and unpaid orders.";

/* ---- Timeline (ms) ---- */
const TYPE = 700; // the request is typed
const LETTER = 24;
const SEND = TYPE + REQUEST.length * LETTER + 600;
const BUILD = SEND + 400; // the screen is put together
const RESULT = BUILD + 4700; // a closer look at the screen
const END = RESULT + 1300;

const views = [
  {
    label: "The idea",
    note: "Describe a change in plain English.",
    alt: `Someone types a request to an AI: “${REQUEST}”`,
    from: 0,
    to: BUILD - 1,
  },
  {
    label: "The build",
    note: "AI builds it with the React components from the product repository.",
    alt: "PlayHQ’s admin home page is put together piece by piece: the side navigation, the tabs, a row of four cards, then the assistant panel.",
    from: BUILD,
    to: RESULT - 1,
  },
  {
    label: "The result",
    note: "A working prototype on sample data, ready to test.",
    alt: "The finished screen, closer up. The cards count open registrations, games this week, pending requests and unpaid orders.",
    from: RESULT,
    to: END,
  },
];

/* ---- The camera: what part of the page is in the frame ---- */
type Shot = { x: number; y: number; w: number };
const WIDE: Shot = { x: 0, y: 0, w: 1316 };
const CLOSE: Shot = { x: 300, y: 129, w: 668 };
const WIDE_PHONE: Shot = { x: 0, y: 0, w: 680 };
const CLOSE_PHONE: Shot = { x: 306, y: 129, w: 338 };

function cameraAt(t: number, phone: boolean): Shot {
  const wide = phone ? WIDE_PHONE : WIDE;
  const close = phone ? CLOSE_PHONE : CLOSE;
  const p = inOut(prog(t, RESULT, 1200));
  return {
    x: lerp(wide.x, close.x, p),
    y: lerp(wide.y, close.y, p),
    w: lerp(wide.w, close.w, p),
  };
}

/** The request, typed and sent. */
function Ask({ t, width, phone }: { t: number; width: number; phone: boolean }) {
  const box = phone ? 600 : 860;
  const zoom = (width * (phone ? 0.9 : 0.78)) / box;
  const text = REQUEST.slice(0, Math.max(0, Math.floor((t - TYPE) / LETTER)));
  const typing = t >= TYPE && text.length < REQUEST.length;
  const leave = outCubic(prog(t, BUILD, 350));
  return (
    <div className="phf" style={{ opacity: 1 - leave }}>
      <div
        className={`phf-card phf-composer ${s.ask}`}
        style={{
          width: box,
          transform: `translate(-50%, calc(-50% - ${24 * leave}px)) scale(${zoom})`,
        }}
      >
        <div className="phf-composer-text" style={{ height: phone ? 158 : 118 }}>
          {text || <span className="phf-placeholder">What do you want to build?</span>}
          {text && (typing || Math.floor(t / 530) % 2 === 0) && (
            <span className="phf-caret" />
          )}
        </div>
        <div className="phf-composer-row">
          <span className="phf-chip">
            <Icon name="folder" size={18} />
            PlayHQ admin
          </span>
          <span
            className="phf-send"
            data-on={text ? true : undefined}
            style={{
              transform: t >= SEND && t < SEND + 180 ? "scale(0.9)" : undefined,
            }}
          >
            <Icon name="up" size={20} stroke={2.2} />
          </span>
        </div>
      </div>
    </div>
  );
}

/**
 * An idea typed in plain English, the screen AI builds from it, then a
 * closer look at it. One clock runs all three: it plays through once when it comes
 * into view. Picking a view plays that part alone. With reduced motion nothing
 * plays, and each view shows its last frame.
 */
export function AgenticDemo() {
  const [t, setT] = useState(0);
  /** Where the clock stops, or null while it is not running. */
  const [until, setUntil] = useState<number | null>(null);
  const [width, setWidth] = useState(0);
  const [onScreen, setOnScreen] = useState(false);
  const [said, setSaid] = useState("");
  const started = useRef(false);
  const frame = useRef<HTMLDivElement>(null);

  const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    const el = frame.current;
    if (!el) return;
    const size = new ResizeObserver(() => setWidth(el.clientWidth));
    size.observe(el);
    const seen = new IntersectionObserver(
      ([entry]) => {
        setOnScreen(entry.isIntersecting);
        if (!entry.isIntersecting || started.current) return;
        started.current = true;
        if (still()) setT(END);
        else setUntil(END);
      },
      { threshold: 0.5 },
    );
    seen.observe(el);
    return () => {
      size.disconnect();
      seen.disconnect();
    };
  }, []);

  /* The clock waits while the demo is scrolled away. */
  useEffect(() => {
    if (until === null || !onScreen) return;
    let last = performance.now();
    let id = requestAnimationFrame(function tick(time) {
      const passed = Math.max(0, time - last);
      last = time;
      setT((was) => Math.min(until, was + passed));
      id = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(id);
  }, [until, onScreen]);
  useEffect(() => {
    if (until !== null && t >= until) setUntil(null);
  }, [t, until]);

  const view = t >= RESULT ? 2 : t >= BUILD ? 1 : 0;
  const phone = width < 560;
  const shot = cameraAt(t, phone);
  const zoom = width / shot.w;

  return (
    <div>
      <div className={s.views} role="group" aria-label="From idea to working screen">
        {views.map(({ label, note, from, to }, i) => (
          <button
            key={label}
            type="button"
            aria-pressed={view === i}
            onClick={() => {
              started.current = true;
              setSaid(note);
              setT(still() ? to : from);
              setUntil(still() ? null : to);
            }}
          >
            {label}
          </button>
        ))}
      </div>
      <div
        ref={frame}
        className={s.screen}
        role="img"
        aria-label={views[view].alt}
        data-study-picture="/work/playhq-design-system"
      >
        <div aria-hidden="true" inert style={{ visibility: width ? undefined : "hidden" }}>
          {t < BUILD + 350 && <Ask t={t} width={width} phone={phone} />}
          {t >= BUILD && (
            <div
              className={s.page}
              style={
                {
                  opacity: outQuart(prog(t, BUILD + 150, 400)),
                  transform: `scale(${zoom}) translate(${-shot.x}px, ${-shot.y}px)`,
                } as CSSProperties
              }
            >
              <Product t={t - BUILD - 350} />
            </div>
          )}
        </div>
      </div>
      <div className={s.notes}>
          {views.map(({ label, note }, i) => (
            <p
              key={label}
              className={s.hint}
              aria-hidden={view !== i}
              data-shown={view === i || undefined}
            >
              {note}
            </p>
          ))}
      </div>
      <span className="sr-only" role="status">
        {said}
      </span>
    </div>
  );
}
