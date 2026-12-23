"use client";

import type { CSSProperties } from "react";
import { START_AFTER } from "@/components/opening-video";
import { FilmPlayer, type FilmChapter } from "@/components/film-player";
import {
  clamp01,
  Icon,
  inOut,
  lerp,
  outBack,
  outCubic,
  outQuart,
  Product,
  prog,
} from "@/components/playhq-screen";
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
const QUIET_PRESS = D + 1300;
const CLOSE_PRESS = D + 5700;

/* ---- Movement -------------------------------------------------------- */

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
          <Product t={t - P0} quiet={inOut(prog(t, D + 2500, 700))} />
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
