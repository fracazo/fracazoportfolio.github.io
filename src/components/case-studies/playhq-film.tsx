"use client";

import type { CSSProperties, ReactNode } from "react";
import { START_AFTER } from "@/components/opening-video";
import { FilmPlayer, type FilmChapter } from "@/components/film-player";
import { SceneCursor, type CursorKey } from "@/components/scene-cursor";

/**
 * The PlayHQ prototype film. Someone asks Claude for a change with the
 * prototype skill, the screen is built piece by piece from the product's own
 * parts, the camera leans in on the prototype's control bar, a control
 * switches the mock data, and the bar is closed to leave the product.
 *
 * Every value below is a function of the clock `t` (ms). Motion follows one
 * grammar: things arrive in about half a second with a strong ease out and a
 * short rise, leave in under half a second by lifting and fading, and the
 * camera moves with an ease in and out. Lines of text reveal word by word.
 * The product is drawn at 1.37 times its real size so it reads when scaled.
 * Styles: `.phf-*` in globals.css.
 */

/* ---- Timeline -------------------------------------------------------- */

const A = 5000; // the ask
const B = 15900; // the build
const C = 25300; // the control bar
const D = 31800; // try a state
const E = 42800; // close
export const PHF_DURATION = 48300;

const CHAPTERS: FilmChapter[] = [
  { at: 0, label: "The idea" },
  { at: A, label: "The ask" },
  { at: B, label: "The build" },
  { at: C, label: "The control bar" },
  { at: D, label: "Try a state" },
  { at: E, label: "Close" },
];

const COMMAND = "create-prototype";
const MESSAGE =
  "Add a row of summary cards to the admin home page: open registrations, games this week, pending requests and unpaid orders.";
const SLASH_AT = A + 1300;
const COMMAND_AT = SLASH_AT + 150;
const COMMAND_MS = 45;
const PICK_AT = COMMAND_AT + COMMAND.length * COMMAND_MS + 330;
const MESSAGE_AT = PICK_AT + 200;
const MESSAGE_MS = 26;
const TYPED_AT = MESSAGE_AT + MESSAGE.length * MESSAGE_MS;
const SEND_PRESS = TYPED_AT + 1200;
const SENT = SEND_PRESS + 250;

/* The build starts once the window has landed. */
const P0 = B + 700;
const NAV_AT = (i: number) => P0 + 260 + i * 55;
const HEADER_AT = P0 + 520;
const TABS_AT = P0 + 760;
const CARD_AT = (i: number) => P0 + 1100 + i * 220;
const REG_AT = P0 + 2050;
const ASSIST_AT = P0 + 2200;
const RAIL_AT = P0 + 2500;

const QUIET_PRESS = D + 1300;
const CLOSE_PRESS = D + 5700;

/* ---- Easing ---------------------------------------------------------- */

const clamp01 = (p: number) => Math.min(1, Math.max(0, p));
const prog = (t: number, at: number, ms: number) => clamp01((t - at) / ms);
const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
const outCubic = (p: number) => 1 - (1 - p) ** 3;
const outQuart = (p: number) => 1 - (1 - p) ** 4;
const inOut = (p: number) =>
  p < 0.5 ? 4 * p * p * p : 1 - (-2 * p + 2) ** 3 / 2;
/* A settle with a small overshoot: a part pressed into place. */
const outBack = (p: number, s = 1.3) => 1 + (s + 1) * (p - 1) ** 3 + s * (p - 1) ** 2;

/**
 * Arrive at `inAt` (fade in 200ms, rise over 500ms), leave at `outAt`
 * (lift and fade over 400ms). Hidden outside that window.
 */
function presence(
  t: number,
  inAt: number,
  outAt = Infinity,
  { rise = 36, lift = 14, scaleOut = 1 } = {},
): CSSProperties {
  if (t < inAt || t >= outAt + 400) return { opacity: 0, visibility: "hidden" };
  const enter = outQuart(prog(t, inAt, 500));
  const exit = outCubic(prog(t, outAt, 400));
  const opacity = clamp01((t - inAt) / 200) * (1 - exit);
  const y = rise * (1 - enter) - lift * exit;
  const s = lerp(1, scaleOut, exit);
  return { opacity, transform: `translateY(${y}px) scale(${s})` };
}

/* ---- Pieces ---------------------------------------------------------- */

/** A line that reveals word by word: 100ms apart, 300ms each. */
function Words({
  text,
  t,
  at,
  rise = 10,
}: {
  text: string;
  t: number;
  at: number;
  rise?: number;
}) {
  return (
    <>
      {text.split(" ").map((word, i) => {
        const p = outCubic(prog(t, at + i * 100, 300));
        return (
          <span key={i}>
            {i > 0 && " "}
            <span
              className="phf-w"
              style={{ opacity: p, transform: `translateY(${rise * (1 - p)}px)` }}
            >
              {word}
            </span>
          </span>
        );
      })}
    </>
  );
}

function typed(t: number, at: number, text: string, ms: number) {
  return text.slice(0, Math.max(0, Math.min(text.length, Math.floor((t - at) / ms))));
}

const ICONS = {
  home: "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8M3 10a2 2 0 0 1 .7-1.53l7-6a2 2 0 0 1 2.6 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
  star: "M11.5 2.3a.53.53 0 0 1 .95 0l2.31 4.68a2.1 2.1 0 0 0 1.6 1.16l5.16.75a.53.53 0 0 1 .3.9l-3.74 3.64a2.1 2.1 0 0 0-.61 1.88l.88 5.14a.53.53 0 0 1-.77.56l-4.62-2.43a2.1 2.1 0 0 0-1.97 0L6.4 21a.53.53 0 0 1-.77-.56l.88-5.14a2.1 2.1 0 0 0-.61-1.88L2.16 9.8a.53.53 0 0 1 .3-.9l5.16-.76a2.1 2.1 0 0 0 1.6-1.16z",
  trophy: "M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18M4 22h16M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22M18 2H6v7a6 6 0 0 0 12 0z",
  calendar: "M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z",
  book: "M12 7v14M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",
  users: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0z",
  alert: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3M12 9v4M12 17h.01",
  swap: "M8 3 4 7l4 4M4 7h16M16 21l4-4-4-4M20 17H4",
  shield: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1zM9 12l2 2 4-4",
  card: "M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zM2 10h20",
  store: "M3 9l1.5-5h15L21 9M4 9v11h16V9M3 9h18M9 20v-6h6v6",
  pie: "M21 12a1 1 0 0 0 .95-1A10 10 0 0 0 13 2.05 1 1 0 0 0 12 3v8a1 1 0 0 0 1 1zM21.21 15.89A10 10 0 1 1 8 2.83",
  sparkle: "M9.94 15.5A2 2 0 0 0 8.5 14.06l-6.14-1.58a.5.5 0 0 1 0-.96L8.5 9.94A2 2 0 0 0 9.94 8.5l1.58-6.14a.5.5 0 0 1 .96 0l1.58 6.14a2 2 0 0 0 1.44 1.44l6.14 1.58a.5.5 0 0 1 0 .96l-6.14 1.58a2 2 0 0 0-1.44 1.44l-1.58 6.14a.5.5 0 0 1-.96 0z",
  check: "M21.8 10A10 10 0 1 1 17 3.34M9 11l3 3L22 4",
  help: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM9.1 9a3 3 0 0 1 5.82 1c0 2-3 3-3 3M12 17h.01",
  chevron: "m9 18 6-6-6-6",
  down: "m6 9 6 6 6-6",
  arrow: "M5 12h14M13 6l6 6-6 6",
  up: "M12 19V5M5 12l7-7 7 7",
  plus: "M12 5v14M5 12h14",
  x: "M18 6 6 18M6 6l12 12",
  tick: "M20 6 9 17l-5-5",
  folder:
    "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z",
  panel: "M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM9 3v18M16 15l-3-3 3-3",
};

function Icon({
  name,
  size = 22,
  stroke = 1.75,
  style,
}: {
  name: keyof typeof ICONS;
  size?: number;
  stroke?: number;
  style?: CSSProperties;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ flex: "none", ...style }}
    >
      <path d={ICONS[name]} />
    </svg>
  );
}

/**
 * A product part pressed into place like a brick: it drops in lifted and
 * slightly large, its shadow tightens as it lands, and a small tag names the
 * part for a moment.
 */
function Brick({
  t,
  at,
  tag,
  tagStyle,
  className,
  drop = 44,
  children,
}: {
  t: number;
  at: number;
  tag?: string;
  tagStyle?: CSSProperties;
  className?: string;
  drop?: number;
  children: ReactNode;
}) {
  const p = prog(t, at, 520);
  const land = outBack(p);
  const lifted = 1 - outCubic(p);
  const tagIn = tag ? outCubic(prog(t, at + 240, 260)) : 0;
  const tagOut = tag ? outCubic(prog(t, at + 1250, 300)) : 0;
  return (
    <div
      className={`phf-brick ${className ?? ""}`}
      style={{
        opacity: clamp01((t - at) / 160),
        visibility: t < at ? "hidden" : undefined,
        transform: `translateY(${-drop * (1 - land)}px) scale(${1 + 0.035 * lifted})`,
      }}
    >
      <span className="phf-lift" style={{ opacity: lifted }} />
      {children}
      {tag && tagIn > 0 && tagOut < 1 && (
        <span
          className="phf-tag"
          style={{
            ...tagStyle,
            opacity: tagIn * (1 - tagOut),
            transform: `translateY(${6 * (1 - tagIn) - 4 * tagOut}px)`,
          }}
        >
          {tag}
        </span>
      )}
    </div>
  );
}

/* ---- Scene 1: the idea ----------------------------------------------- */

function SceneIdea({ t }: { t: number }) {
  if (t > A + 500) return null;
  const out = A - 400;
  const part = (i: number) => presence(t, 1800 + i * 110, out, { rise: 28 });
  return (
    <div className="phf-center">
      <div className="phf-title" style={presence(t, 0, out, { rise: 0 })}>
        <Words text="A prototype made of the real product" t={t} at={300} rise={12} />
      </div>
      <div className="phf-sub" style={presence(t, 0, out, { rise: 0 })}>
        <Words
          text="Anyone at PlayHQ can ask for a change in plain English."
          t={t}
          at={1000}
          rise={8}
        />
      </div>
      <div className="phf-parts">
        <span className="phf-part phf-part-nav" style={part(0)}>
          <Icon name="home" size={24} />
          Home
        </span>
        <span className="phf-part phf-part-tabs" style={part(1)}>
          <b>Overview</b>
          <span>Fixtures</span>
        </span>
        <span className="phf-part phf-part-button" style={part(2)}>
          Save changes
        </span>
        <span className="phf-part phf-part-pill" style={part(3)}>
          Visible
        </span>
        <span className="phf-part phf-part-card" style={part(4)}>
          <b>42 games this week</b>
          <span>
            View games <Icon name="arrow" size={18} stroke={2} />
          </span>
        </span>
      </div>
    </div>
  );
}

/* ---- Scene 2: the ask ------------------------------------------------- */

const COMPOSER = { x: 820, y: 330, w: 980 };
/* Padding 26 + three lines of text 118 + gap 14 + row 42 + padding 18. */
const COMPOSER_H = 218;
const SEND = { x: COMPOSER.x + COMPOSER.w - 28 - 21, y: COMPOSER.y + 26 + 118 + 14 + 21 };

const ASK_CURSOR: CursorKey[] = [
  { at: TYPED_AT + 150, ms: 0, x: 1500, y: 820 },
  { at: TYPED_AT + 250, ms: 800, ...SEND, hand: true },
  { at: SENT + 300, ms: 700, x: 1640, y: 760 },
];

const STEPS = [
  { text: "Reads the admin home page", value: "Admin portal" },
  { text: "Finds the parts it needs", value: "Side nav, Tabs, Card" },
  { text: "Builds it on mock data", value: "Busy and quiet week" },
];

function CommandToken() {
  return <span className="phf-token">/{COMMAND}</span>;
}

function SceneAsk({ t }: { t: number }) {
  if (t < A || t > B + 400) return null;
  const slash = t >= SLASH_AT;
  const command = typed(t, COMMAND_AT, COMMAND, COMMAND_MS);
  const picked = t >= PICK_AT;
  const message = typed(t, MESSAGE_AT, MESSAGE, MESSAGE_MS);
  const typing =
    (t >= SLASH_AT && t < PICK_AT - 250) || (t >= MESSAGE_AT && t < TYPED_AT);
  const caretOn = typing || Math.floor(t / 530) % 2 === 0;
  const hasText = slash;
  const pressed = t >= SEND_PRESS && t < SEND_PRESS + 160;
  const menuIn = t >= SLASH_AT;
  const menuOut = prog(t, PICK_AT - 60, 220);
  const menuP = outQuart(prog(t, SLASH_AT, 360));
  const menu = [
    { name: "create-prototype", text: "Build a click-through prototype of a PlayHQ screen" },
    { name: "publish-prototype", text: "Share a prototype as a private link" },
  ].filter((row) => row.name.startsWith(command));

  const cursorFade =
    clamp01((t - (TYPED_AT + 150)) / 250) * (1 - clamp01((t - (SENT + 700)) / 300));

  return (
    <>
      <div className="phf-line" style={{ left: 120, top: 380, width: 600, ...presence(t, A, B - 400, { rise: 0 }) }}>
        <Words text="Start a chat and call the prototype skill." t={t} at={A + 400} />
      </div>

      <div
        className="phf-card phf-composer"
        style={{
          left: COMPOSER.x,
          top: COMPOSER.y,
          width: COMPOSER.w,
          ...presence(t, A + 300, SENT, { scaleOut: 0.94 }),
        }}
      >
        <div className="phf-composer-text">
          {!slash && <span className="phf-placeholder">Reply to Claude…</span>}
          {slash && !picked && <span className="phf-typed-command">/{command}</span>}
          {picked && <CommandToken />}
          {picked && message && " "}
          {message}
          {slash && caretOn && t < SENT && <span className="phf-caret" />}
        </div>
        <div className="phf-composer-row">
          <span className="phf-plus">
            <Icon name="plus" size={20} stroke={2} />
          </span>
          <span className="phf-chip">
            <Icon name="folder" size={18} />
            PlayHQ / Admin portal
          </span>
          <span
            className="phf-send"
            data-on={hasText || undefined}
            style={{ transform: pressed ? "scale(0.92)" : undefined }}
          >
            <Icon name="up" size={20} stroke={2.2} />
          </span>
        </div>
      </div>

      {menuIn && menuOut < 1 && (
        <div
          className="phf-card phf-menu"
          style={{
            left: COMPOSER.x,
            top: COMPOSER.y + COMPOSER_H + 14,
            opacity: clamp01((t - SLASH_AT) / 160) * (1 - menuOut),
            transform: `translateY(${-10 * (1 - menuP) - 6 * menuOut}px)`,
          }}
        >
          <span className="phf-menu-head">Skills</span>
          {menu.map((row, i) => (
            <span key={row.name} className="phf-menu-row" data-on={i === 0 || undefined}>
              <b>/{row.name}</b>
              <span>{row.text}</span>
            </span>
          ))}
        </div>
      )}

      {/* Sent: the ask moves to the top as a message, and Claude starts. */}
      <div
        className="phf-bubble"
        style={{ right: 1920 - 1800, top: 250, ...presence(t, SENT + 100, B - 350, { rise: 24 }) }}
      >
        <CommandToken /> {MESSAGE}
      </div>
      <div
        className="phf-card phf-work"
        style={{ left: COMPOSER.x, top: 404, width: COMPOSER.w, ...presence(t, SENT + 500, B - 350, { rise: 28 }) }}
      >
        <span className="phf-work-head">
          <Icon name="sparkle" size={26} stroke={1.6} style={{ color: "var(--phf-clay)" }} />
          <span
            className="phf-shimmer"
            style={{ backgroundPosition: `${100 - ((t / 12) % 200)}% 0` }}
          >
            Building from PlayHQ&rsquo;s own parts
          </span>
        </span>
        <span className="phf-steps">
          {STEPS.map((step, i) => {
            const at = SENT + 850 + i * 380;
            const p = outCubic(prog(t, at, 360));
            const done = outBack(prog(t, at + 420, 300), 2);
            return (
              <span
                key={step.text}
                className="phf-step"
                style={{ opacity: p, transform: `translateY(${8 * (1 - p)}px)` }}
              >
                <span>{step.text}</span>
                <span className="phf-step-value">{step.value}</span>
                <span className="phf-step-check" style={{ opacity: clamp01(done), transform: `scale(${0.6 + 0.4 * done})` }}>
                  <Icon name="tick" size={20} stroke={2.4} />
                </span>
              </span>
            );
          })}
        </span>
      </div>

      <div style={{ opacity: cursorFade }}>
        <SceneCursor t={t} keys={ASK_CURSOR} presses={[SEND_PRESS]} color="var(--phf-clay)" size={48} />
      </div>
    </>
  );
}

/* ---- Scenes 3 to 5: the window --------------------------------------- */

const WIN = { x: 130, y: 110, w: 1660, h: 860 };
const TITLE_H = 44;
const BAR_H = 52;

type WinKey = { at: number; ms: number; x: number; y: number; z: number };
const WIN_KEYS: WinKey[] = [
  { at: 0, ms: 0, x: 600, y: 0, z: 1 },
  { at: B + 5000, ms: 900, x: 0, y: 0, z: 1 },
  /* In on the bar's controls, its right edge kept 50px from the stage's. */
  { at: C + 200, ms: 1300, x: -1082, y: 65, z: 1.7 },
  /* Back far enough to see the cards change. */
  { at: D + 1700, ms: 1100, x: -335, y: -45, z: 1.25 },
  { at: D + 6300, ms: 1100, x: 0, y: 0, z: 1 },
];

function winAt(t: number) {
  let i = 0;
  WIN_KEYS.forEach((key, k) => {
    if (t >= key.at) i = k;
  });
  const to = WIN_KEYS[i];
  const from = WIN_KEYS[Math.max(0, i - 1)];
  const p = to.ms === 0 ? 1 : inOut(prog(t, to.at, to.ms));
  return { x: lerp(from.x, to.x, p), y: lerp(from.y, to.y, p), z: lerp(from.z, to.z, p) };
}

const CARDS = [
  {
    busy: 3,
    quiet: 1,
    one: "open registration",
    many: "open registrations",
    note: { busy: "Closes in 9 days", quiet: "Closes in 9 days" },
    link: "View competitions",
  },
  {
    busy: 42,
    quiet: 12,
    one: "game this week",
    many: "games this week",
    note: { busy: "Scheduled in the next 7 days", quiet: "Scheduled in the next 7 days" },
    link: "View games",
  },
  {
    busy: 7,
    quiet: 2,
    one: "pending request",
    many: "pending requests",
    note: { busy: "Waiting on your decision", quiet: "Waiting on your decision" },
    link: "View requests",
  },
  {
    busy: 18,
    quiet: 4,
    one: "unpaid order",
    many: "unpaid orders",
    note: { busy: "$2,145.00 outstanding", quiet: "$380.00 outstanding" },
    link: "View orders",
  },
];

const NAV: { icon: keyof typeof ICONS; label: string; more?: boolean }[] = [
  { icon: "home", label: "Home" },
  { icon: "star", label: "Favourites", more: true },
  { icon: "trophy", label: "Competition Management" },
  { icon: "calendar", label: "Game Day" },
  { icon: "book", label: "Programs" },
  { icon: "users", label: "Participants" },
  { icon: "alert", label: "Incidents" },
  { icon: "swap", label: "Transfers & Permits" },
  { icon: "shield", label: "Eligibility" },
  { icon: "card", label: "Refunds" },
  { icon: "store", label: "Shop" },
  { icon: "pie", label: "Reports" },
];

const ASSIST = [
  "What priority actions do I need to take?",
  "Provide me insights about…",
  "What’s the latest feature?",
  "Show me how to use PlayHQ",
];

/* Control positions in the bar, in window pixels, so the pointer can find
   them. Laid out from the right edge. */
const BAR = {
  close: { x: 1606, w: 34 },
  gaps: { x: 1474, w: 120 },
  data: { x: 1390, w: 72 },
  design: { x: 1290, w: 92 },
  gapsLabel: { x: 1236, w: 46 },
  week: { x: 982, w: 240 },
  weekLabel: { x: 922, w: 50 },
  reset: { x: 836, w: 74 },
};
const QUIET = { x: BAR.week.x + BAR.week.w * 0.75, y: TITLE_H + BAR_H / 2 };
const CLOSE = { x: BAR.close.x + BAR.close.w / 2, y: TITLE_H + BAR_H / 2 };

const STATE_CURSOR: CursorKey[] = [
  { at: D, ms: 0, x: 1250, y: 380 },
  { at: D + 200, ms: 900, ...QUIET, hand: true },
  { at: D + 4600, ms: 1000, ...CLOSE, hand: true },
  { at: CLOSE_PRESS + 350, ms: 800, x: 1380, y: 420 },
];

function Segmented({
  options,
  on,
  slide,
  style,
}: {
  options: string[];
  on: number;
  /** 0..1, how far the highlight has slid from option 0 to option 1. */
  slide?: number;
  style?: CSSProperties;
}) {
  const s = slide ?? on;
  return (
    <span className="phf-seg" style={style}>
      <span className="phf-seg-thumb" style={{ left: `calc(3px + ${s} * (50% - 3px))` }} />
      {options.map((option, i) => (
        <span key={option} className="phf-seg-opt" data-on={Math.round(s) === i || undefined}>
          {option}
        </span>
      ))}
    </span>
  );
}

function ControlBar({ t }: { t: number }) {
  const slide = inOut(prog(t, QUIET_PRESS + 40, 320));
  const pressedClose = t >= CLOSE_PRESS && t < CLOSE_PRESS + 160;
  const place = (k: keyof typeof BAR): CSSProperties => ({ left: BAR[k].x, width: BAR[k].w });
  return (
    <div className="phf-bar">
      <span className="phf-bar-name">PlayHQ Prototype</span>
      <span className="phf-bar-sep" />
      <span className="phf-bar-title">Dashboard summary cards</span>
      <span className="phf-bar-note">Mock data. Not the product.</span>
      <span className="phf-bar-btn" style={place("reset")}>Reset</span>
      <span className="phf-bar-label" style={place("weekLabel")}>Week</span>
      <Segmented options={["Busy week", "Quiet week"]} on={0} slide={slide} style={place("week")} />
      <span className="phf-bar-label" style={place("gapsLabel")}>Gaps</span>
      <span className="phf-bar-check" data-kind="red" style={place("design")}>
        <i />
        Design
      </span>
      <span className="phf-bar-check" data-kind="blue" style={place("data")}>
        <i />
        Data
      </span>
      <Segmented options={["Show", "Hide"]} on={1} style={place("gaps")} />
      <span
        className="phf-bar-btn phf-bar-x"
        style={{ ...place("close"), transform: pressedClose ? "scale(0.9)" : undefined }}
      >
        <Icon name="x" size={18} stroke={2} />
      </span>
    </div>
  );
}

function Product({ t }: { t: number }) {
  const quiet = inOut(prog(t, D + 2500, 700));
  return (
    <div className="phf-product">
      <Brick t={t} at={P0} tag="Side nav" tagStyle={{ top: 98, left: 150, background: "#ffffff", color: "#1c1641" }} className="phf-side" drop={30}>
        <div className="phf-logo">
          {/* PlayHQ's own reversed logo, from its brand guidelines. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/playhq-logo-reversed.svg" alt="" width={359} height={161} />
          <Icon name="panel" size={24} stroke={1.6} style={{ opacity: 0.7 }} />
        </div>
        <div className="phf-org">
          <span className="phf-avatar">M</span>
          Mock Tenant Org 0
          <Icon name="down" size={18} style={{ marginLeft: "auto", opacity: 0.8 }} />
        </div>
        <div className="phf-nav">
          {NAV.map((item, i) => {
            const p = outCubic(prog(t, NAV_AT(i), 360));
            return (
              <span
                key={item.label}
                className="phf-nav-item"
                data-on={i === 0 || undefined}
                style={{ opacity: p, transform: `translateX(${-14 * (1 - p)}px)` }}
              >
                <Icon name={item.icon} size={22} />
                {item.label}
                {item.more && <Icon name="down" size={16} style={{ marginLeft: "auto", opacity: 0.7 }} />}
              </span>
            );
          })}
        </div>
      </Brick>

      <div className="phf-main">
        <Brick t={t} at={HEADER_AT} className="phf-head" drop={24}>
          <b>Hi Jane!</b>
          <span>Here&rsquo;s your PlayHQ insights at a glance.</span>
        </Brick>
        <Brick t={t} at={TABS_AT} tag="Tabs" className="phf-tabs" drop={24}>
          {["Overview", "Registration", "Finances", "Fixtures"].map((tab, i) => (
            <span key={tab} data-on={i === 0 || undefined}>
              {tab}
            </span>
          ))}
        </Brick>

        <div className="phf-body">
          <div className="phf-cards">
            {CARDS.map((card, i) => {
              const at = CARD_AT(i);
              const count = outCubic(prog(t, at + 260, 700));
              const n = Math.round(lerp(lerp(0, card.busy, count), card.quiet, quiet));
              return (
                <Brick key={card.link} t={t} at={at} tag="Card" className="phf-card-product">
                  <b className="phf-card-title">
                    <span className="phf-num">{n}</span> {n === 1 ? card.one : card.many}
                  </b>
                  <span className="phf-card-note">{quiet > 0.5 ? card.note.quiet : card.note.busy}</span>
                  <span className="phf-card-link">
                    {card.link}
                    <Icon name="arrow" size={18} stroke={2} />
                  </span>
                </Brick>
              );
            })}
          </div>
          <div className="phf-lower">
            <Brick t={t} at={REG_AT} className="phf-reg" drop={30}>
              <b>Registration</b>
              <Icon name="chevron" size={24} stroke={2} />
            </Brick>
            <Brick t={t} at={ASSIST_AT} tag="Assistant panel" className="phf-assist" drop={30}>
              <b className="phf-assist-head">
                <Icon name="sparkle" size={24} stroke={1.8} />
                Play Assist
              </b>
              {ASSIST.map((row, i) => {
                const p = outCubic(prog(t, ASSIST_AT + 300 + i * 80, 360));
                return (
                  <span
                    key={row}
                    className="phf-assist-row"
                    style={{ opacity: p, transform: `translateY(${8 * (1 - p)}px)` }}
                  >
                    <span className="phf-assist-dot">
                      <Icon name="sparkle" size={16} stroke={0} style={{ fill: "currentColor" }} />
                    </span>
                    {row}
                  </span>
                );
              })}
              <span
                className="phf-assist-input"
                style={{ opacity: outCubic(prog(t, ASSIST_AT + 700, 360)) }}
              >
                How can I help?
                <span>
                  <Icon name="up" size={16} stroke={2} />
                </span>
              </span>
            </Brick>
          </div>
        </div>
      </div>

      <div className="phf-rail" style={{ opacity: outCubic(prog(t, RAIL_AT, 400)) }}>
        <Icon name="sparkle" size={24} stroke={1.6} />
        <Icon name="check" size={24} stroke={1.6} />
        <Icon name="help" size={24} stroke={1.6} />
      </div>
    </div>
  );
}

function SceneWindow({ t }: { t: number }) {
  if (t < B || t > E + 600) return null;
  const cam = winAt(t);
  const enter = outQuart(prog(t, B + 200, 700));
  const exit = outCubic(prog(t, E, 450));
  const opacity = clamp01((t - (B + 200)) / 220) * (1 - exit);
  const x = cam.x + 140 * (1 - enter);
  const y = cam.y - 24 * exit;
  const z = cam.z * lerp(0.97, 1, enter) * lerp(1, 0.96, exit);

  /* The bar folds away after the close button is pressed. */
  const fold = inOut(prog(t, CLOSE_PRESS + 120, 520));
  const barH = BAR_H * (1 - fold);

  /* While the camera is on the bar, the page under it dims. */
  const dim = 0.42 * outCubic(prog(t, C + 500, 600)) * (1 - outCubic(prog(t, QUIET_PRESS + 250, 500)));

  /* The pointer rides the window's transform, so it stays on its target
     while the camera moves. */
  const camera = { tx: WIN.x + x, ty: WIN.y + y, zoom: z };
  const cursorFade = clamp01((t - D) / 250) * (1 - clamp01((t - (CLOSE_PRESS + 900)) / 300));

  return (
    <>
      <div
        className="phf-line"
        style={{ left: 120, top: 380, width: 560, ...presence(t, B + 200, B + 4800, { rise: 0 }) }}
      >
        <Words text="It builds the screen from the product’s own parts." t={t} at={B + 500} />
      </div>

      <div
        className="phf-window"
        style={{
          left: WIN.x,
          top: WIN.y,
          width: WIN.w,
          height: WIN.h,
          opacity,
          transform: `translate(${x}px, ${y}px) scale(${z})`,
        }}
      >
        <div className="phf-titlebar">
          <span className="phf-lights">
            <i />
            <i />
            <i />
          </span>
          <span className="phf-titlebar-name">Admin portal, prototype</span>
          <span className="phf-scrim" style={{ opacity: dim }} />
        </div>
        <div className="phf-bar-wrap" style={{ height: barH }}>
          <ControlBar t={t} />
        </div>
        <div className="phf-page">
          <Product t={t} />
          <span className="phf-scrim" style={{ opacity: dim }} />
        </div>
      </div>

      <div
        className="phf-note"
        style={presence(t, C + 1300, D - 300, { rise: 18, lift: 10 })}
      >
        Every prototype gets the same control bar.
      </div>
      <div className="phf-note" style={presence(t, D + 2700, D + 4900, { rise: 18, lift: 10 })}>
        Switch to a quiet week and the screen follows.
      </div>
      <div className="phf-note" style={presence(t, D + 7300, E - 300, { rise: 18, lift: 10 })}>
        Close the bar, and what&rsquo;s left is the product.
      </div>

      <div style={{ opacity: cursorFade }}>
        <SceneCursor
          t={t}
          keys={STATE_CURSOR}
          presses={[QUIET_PRESS, CLOSE_PRESS]}
          camera={camera}
          color="#2f6be0"
          size={48}
        />
      </div>
    </>
  );
}

/* ---- Scene 6: close -------------------------------------------------- */

function SceneClose({ t }: { t: number }) {
  if (t < E + 300) return null;
  const up = inOut(prog(t, E + 2900, 1100));
  return (
    <>
      <div className="phf-title phf-close" style={{ top: 440 - 140 * up }}>
        <Words text="A prototype people can test, built from the real product." t={t} at={E + 500} rise={12} />
      </div>
      <div className="phf-close-row" style={presence(t, E + 3300, Infinity, { rise: 24 })}>
        <span className="phf-card phf-close-pill">
          <CommandToken />
          <span className="phf-placeholder">Describe the screen you need</span>
          <span className="phf-send" data-on>
            <Icon name="up" size={20} stroke={2.2} />
          </span>
        </span>
      </div>
    </>
  );
}

/* ---- The film ------------------------------------------------------- */

function Frame({ t }: { t: number }) {
  return (
    <div className="phf">
      <div className="phf-ground" aria-hidden="true">
        <span className="phf-grid" />
        <span className="phf-grain" />
        <span className="phf-vignette" />
      </div>
      <SceneIdea t={t} />
      <SceneAsk t={t} />
      <SceneWindow t={t} />
      <SceneClose t={t} />
    </div>
  );
}

export function PlayhqFilm() {
  return (
    <FilmPlayer
      duration={PHF_DURATION}
      chapters={CHAPTERS}
      poster={3400}
      hold={START_AFTER}
      label="Film: how a PlayHQ prototype is made"
      description="Film. Someone starts a chat with Claude and calls the prototype skill, asking for a row of summary cards on the admin home page. The screen is built piece by piece from PlayHQ's own parts: the side navigation, the tabs, four cards and the assistant panel. The camera moves in on the prototype's control bar, which every prototype shares. Switching from a busy week to a quiet week changes the numbers on the cards. Closing the bar leaves a screen that looks like the product, because it is the product's own page."
      render={(t) => <Frame t={t} />}
    />
  );
}
