import type { CSSProperties, ReactNode } from "react";
import {
  cameraAt,
  SceneCamera,
  SceneCursor,
  type CameraKey,
  type CursorKey,
} from "./scene-cursor";

/**
 * Agentic design system, for the featured stage: a taste of the case
 * study's film, with no client branding and no captions. Someone calls the
 * prototype skill in a chat, the screen is built piece by piece from the
 * product's own parts, and the camera leans in on the prototype's control
 * bar, where switching to a quiet week changes the cards.
 *
 * Like the other hero scenes it is a plain function of the clock `t`
 * (milliseconds into the replay, or Infinity for the settled frame: the
 * built screen, camera back, no pointer). Motion follows the film's grammar:
 * parts drop in and settle with a small overshoot, things leave by lifting
 * and fading. Drawn in the site's tokens, so it follows the theme.
 */

const W = 560;
const H = 350;

/* ---- Timeline -------------------------------------------------------- */

const ASK_AT = 200;
const SLASH_AT = 650;
const COMMAND = "create-prototype";
const COMMAND_AT = SLASH_AT + 120;
const COMMAND_MS = 32;
const PICK_AT = COMMAND_AT + COMMAND.length * COMMAND_MS + 260;
const MESSAGE = "Add summary cards to the home page";
const MESSAGE_AT = PICK_AT + 150;
const MESSAGE_MS = 26;
const TYPED_AT = MESSAGE_AT + MESSAGE.length * MESSAGE_MS;
const SEND_PRESS = TYPED_AT + 420;
const SENT = SEND_PRESS + 150;

const WIN_AT = SENT + 200;
const NAV_AT = WIN_AT + 400;
const HEAD_AT = NAV_AT + 330;
const TABS_AT = HEAD_AT + 200;
const CARD_AT = (i: number) => TABS_AT + 260 + i * 170;
const LOWER_AT = CARD_AT(3) + 320;
const ASSIST_AT = LOWER_AT + 150;

const ZOOM_AT = ASSIST_AT + 700;
const QUIET_PRESS = ZOOM_AT + 1400;
const ZOOM_OUT = QUIET_PRESS + 1300;

export const AGENTIC_LOOP_MS = ZOOM_OUT + 2600;

/* ---- Layout (scene pixels) ------------------------------------------- */

const COMPOSER = { x: 80, y: 124, w: 400 };
const COMPOSER_H = 76;
const SEND = { x: COMPOSER.x + COMPOSER.w - 11 - 11, y: COMPOSER.y + COMPOSER_H - 10 - 11 };

const WIN = { x: 16, y: 16, w: 528, h: 318 };
const BAR_H = 28;
const SIDE_W = 112;
/* The bar's controls, laid out from its right edge, in window pixels. */
const BAR = {
  close: { x: 502, w: 18 },
  gaps: { x: 450, w: 46 },
  week: { x: 316, w: 128 },
  weekLabel: { x: 282, w: 28 },
};
const QUIET = {
  x: WIN.x + BAR.week.x + BAR.week.w * 0.75,
  y: WIN.y + BAR_H / 2,
};

/* Pulled in on the ask, back for the build, in on the bar's controls with
   the window's top right corner pinned, then back to the whole screen. */
const CAMERA: CameraKey[] = [
  { at: 0, ms: 0, x: 280, y: 162, zoom: 1.12 },
  { at: SENT, ms: 900, x: 280, y: 162, zoom: 1 },
  { at: ZOOM_AT, ms: 1000, x: WIN.x + WIN.w, y: WIN.y, zoom: 1.9 },
  { at: ZOOM_OUT, ms: 1000, x: WIN.x + WIN.w, y: WIN.y, zoom: 1 },
];
const CURSOR: CursorKey[] = [
  { at: TYPED_AT - 500, ms: 0, x: 430, y: 262 },
  { at: TYPED_AT - 350, ms: 650, ...SEND, hand: true },
  { at: SENT + 300, ms: 700, x: 470, y: 250 },
  { at: ZOOM_AT + 300, ms: 900, ...QUIET, hand: true },
  { at: QUIET_PRESS + 450, ms: 700, x: QUIET.x - 34, y: QUIET.y + 58 },
];

/* ---- Easing ---------------------------------------------------------- */

const clamp01 = (p: number) => Math.min(1, Math.max(0, p));
const prog = (t: number, at: number, ms: number) => clamp01((t - at) / ms);
const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
const outCubic = (p: number) => 1 - (1 - p) ** 3;
const outQuart = (p: number) => 1 - (1 - p) ** 4;
const inOut = (p: number) => (p < 0.5 ? 4 * p * p * p : 1 - (-2 * p + 2) ** 3 / 2);
/* A settle with a small overshoot: a part pressed into place. */
const outBack = (p: number, s = 1.3) => 1 + (s + 1) * (p - 1) ** 3 + s * (p - 1) ** 2;

/** Arrive at `inAt` with a short rise; leave at `outAt` by lifting and fading. */
function presence(t: number, inAt: number, outAt = Infinity, rise = 8): CSSProperties {
  if (t < inAt || t >= outAt + 350) return { opacity: 0, visibility: "hidden" };
  const enter = outQuart(prog(t, inAt, 450));
  const exit = outCubic(prog(t, outAt, 350));
  return {
    opacity: clamp01((t - inAt) / 180) * (1 - exit),
    transform: `translateY(${rise * (1 - enter) - 6 * exit}px) scale(${lerp(1, 0.96, exit)})`,
  };
}

function typed(t: number, at: number, text: string, ms: number) {
  return text.slice(0, Math.max(0, Math.min(text.length, Math.floor((t - at) / ms))));
}

/* ---- Pieces ---------------------------------------------------------- */

const ICONS = {
  home: "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8M3 10a2 2 0 0 1 .7-1.53l7-6a2 2 0 0 1 2.6 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
  trophy: "M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18M4 22h16M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22M18 2H6v7a6 6 0 0 0 12 0z",
  calendar: "M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z",
  users: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0z",
  pie: "M21 12a1 1 0 0 0 .95-1A10 10 0 0 0 13 2.05 1 1 0 0 0 12 3v8a1 1 0 0 0 1 1zM21.21 15.89A10 10 0 1 1 8 2.83",
  sparkle: "M9.94 15.5A2 2 0 0 0 8.5 14.06l-6.14-1.58a.5.5 0 0 1 0-.96L8.5 9.94A2 2 0 0 0 9.94 8.5l1.58-6.14a.5.5 0 0 1 .96 0l1.58 6.14a2 2 0 0 0 1.44 1.44l6.14 1.58a.5.5 0 0 1 0 .96l-6.14 1.58a2 2 0 0 0-1.44 1.44l-1.58 6.14a.5.5 0 0 1-.96 0z",
  folder:
    "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z",
  plus: "M12 5v14M5 12h14",
  up: "M12 19V5M5 12l7-7 7 7",
  x: "M18 6 6 18M6 6l12 12",
};

function Icon({
  name,
  size = 12,
  stroke = 1.8,
}: {
  name: keyof typeof ICONS;
  size?: number;
  stroke?: number;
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
      className="shrink-0"
    >
      <path d={ICONS[name]} />
    </svg>
  );
}

/**
 * A product part pressed into place like a brick: it drops in lifted and a
 * little large, its shadow tightens as it lands, and a small tag names the
 * part for a moment.
 */
function Brick({
  t,
  at,
  tag,
  tagStyle,
  className = "",
  style,
  drop = 14,
  children,
}: {
  t: number;
  at: number;
  tag?: string;
  tagStyle?: CSSProperties;
  className?: string;
  style?: CSSProperties;
  drop?: number;
  children: ReactNode;
}) {
  const p = prog(t, at, 460);
  const land = outBack(p);
  const lifted = 1 - outCubic(p);
  const tagIn = tag ? outCubic(prog(t, at + 200, 240)) : 0;
  const tagOut = tag ? outCubic(prog(t, at + 1100, 280)) : 0;
  return (
    <div
      className={`absolute ${className}`}
      style={{
        ...style,
        opacity: clamp01((t - at) / 140),
        visibility: t < at ? "hidden" : undefined,
        transform: `translateY(${-drop * (1 - land)}px) scale(${1 + 0.04 * lifted})`,
        boxShadow: lifted > 0.01 ? `0 ${10 * lifted}px ${22 * lifted}px rgb(0 0 0 / ${0.22 * lifted})` : undefined,
      }}
    >
      {children}
      {tag && tagIn > 0 && tagOut < 1 && (
        <span
          className="absolute -top-[6px] left-1.5 rounded-[3px] bg-text px-1 py-[2px] text-[7.5px] leading-none font-bold tracking-[0.04em] whitespace-nowrap text-surface uppercase"
          style={{
            ...tagStyle,
            opacity: tagIn * (1 - tagOut),
            transform: `translateY(${4 * (1 - tagIn) - 3 * tagOut}px)`,
          }}
        >
          {tag}
        </span>
      )}
    </div>
  );
}

/* ---- The ask --------------------------------------------------------- */

function CommandToken() {
  return (
    <span className="rounded-[4px] bg-accent/20 px-1 py-[1px] font-medium text-text">
      /{COMMAND}
    </span>
  );
}

function Ask({ t }: { t: number }) {
  if (t > SENT + 400) return null;
  const slash = t >= SLASH_AT;
  const command = typed(t, COMMAND_AT, COMMAND, COMMAND_MS);
  const picked = t >= PICK_AT;
  const message = typed(t, MESSAGE_AT, MESSAGE, MESSAGE_MS);
  const caretOn =
    (t >= SLASH_AT && t < TYPED_AT) || Math.floor(t / 530) % 2 === 0;
  const pressed = t >= SEND_PRESS && t < SEND_PRESS + 150;
  const menuP = outQuart(prog(t, SLASH_AT, 320));
  const menuOut = prog(t, PICK_AT - 60, 200);
  const menu = [
    { name: "create-prototype", text: "Prototype with the real product" },
    { name: "publish-prototype", text: "Share a prototype as a private link" },
  ].filter((row) => row.name.startsWith(command));

  return (
    <>
      <div
        className="absolute flex flex-col rounded-[14px] border border-border bg-surface px-3 pt-3 pb-2.5 shadow-[0_10px_30px_rgb(0_0_0/0.18)]"
        style={{
          left: COMPOSER.x,
          top: COMPOSER.y,
          width: COMPOSER.w,
          height: COMPOSER_H,
          ...presence(t, ASK_AT, SENT),
        }}
      >
        <span className="text-[12.5px] leading-[18px] whitespace-nowrap text-text">
          {!slash && <span className="text-muted">Describe a change</span>}
          {slash && !picked && <span className="font-medium">/{command}</span>}
          {picked && <CommandToken />}
          {picked && message && " "}
          {message}
          {slash && caretOn && t < SENT && (
            <span className="ml-px inline-block h-[13px] w-px translate-y-[2px] bg-accent" />
          )}
        </span>
        <span className="mt-auto flex items-center gap-2">
          <span className="flex size-[22px] items-center justify-center rounded-md border border-border text-muted">
            <Icon name="plus" size={12} stroke={2} />
          </span>
          <span className="flex h-[22px] items-center gap-1 rounded-md border border-border px-1.5 text-[10.5px] leading-none text-muted">
            <Icon name="folder" size={11} />
            Admin portal
          </span>
          <span
            className="ml-auto flex size-[22px] items-center justify-center rounded-md"
            style={{
              background: slash ? "var(--accent)" : "var(--panel-2)",
              color: slash ? "var(--background)" : "var(--muted)",
              transform: pressed ? "scale(0.9)" : undefined,
              transition: "background-color 200ms ease, color 200ms ease",
            }}
          >
            <Icon name="up" size={12} stroke={2.2} />
          </span>
        </span>
      </div>

      {slash && menuOut < 1 && (
        <div
          className="absolute rounded-[12px] border border-border bg-surface p-1.5 shadow-[0_10px_30px_rgb(0_0_0/0.18)]"
          style={{
            left: COMPOSER.x,
            top: COMPOSER.y + COMPOSER_H + 8,
            width: 330,
            opacity: clamp01((t - SLASH_AT) / 140) * (1 - menuOut),
            transform: `translateY(${-6 * (1 - menuP) - 4 * menuOut}px)`,
          }}
        >
          <span className="block px-1.5 pt-1 pb-1.5 font-mono text-[9px] leading-none tracking-[0.06em] text-muted uppercase">
            Skills
          </span>
          {menu.map((row, i) => (
            <span
              key={row.name}
              className={`flex items-baseline gap-2 rounded-md px-1.5 py-[6px] text-[10.5px] leading-none whitespace-nowrap ${
                i === 0 ? "bg-panel-2" : ""
              }`}
            >
              <b className="font-semibold text-text">/{row.name}</b>
              <span className="truncate text-muted">{row.text}</span>
            </span>
          ))}
        </div>
      )}
    </>
  );
}

/* ---- The build ------------------------------------------------------- */

const NAV: { icon: keyof typeof ICONS; label: string }[] = [
  { icon: "home", label: "Home" },
  { icon: "trophy", label: "Competitions" },
  { icon: "calendar", label: "Game day" },
  { icon: "users", label: "Participants" },
  { icon: "pie", label: "Reports" },
];

const CARDS = [
  { busy: 3, quiet: 1, one: "open registration", many: "open registrations" },
  { busy: 42, quiet: 12, one: "game this week", many: "games this week" },
  { busy: 7, quiet: 2, one: "pending request", many: "pending requests" },
  { busy: 18, quiet: 4, one: "unpaid order", many: "unpaid orders" },
];

const GRADES = [
  { name: "Monday Under 12 Boys", teams: "8 teams", visible: true },
  { name: "Tuesday Under 14 Girls", teams: "6 teams", visible: true },
  { name: "Thursday Senior Mens", teams: "10 teams", visible: false },
];

/* The prototype's own control bar: the same on every prototype, never drawn
   by the AI. Week switches the mock data. */
function ControlBar({ t }: { t: number }) {
  /* The settled frame rests on the busy week, the fuller screen. */
  const slide = Number.isFinite(t) ? inOut(prog(t, QUIET_PRESS + 40, 300)) : 0;
  const place = (k: keyof typeof BAR): CSSProperties => ({
    left: BAR[k].x,
    width: BAR[k].w,
  });
  return (
    <div
      className="relative flex shrink-0 items-center gap-2 border-b border-border bg-panel-2 px-3 text-[10px] leading-none"
      style={{ height: BAR_H }}
    >
      <span className="font-semibold text-text">Prototype</span>
      <span className="text-muted">Mock data. Not the product.</span>
      <span className="absolute text-right text-muted" style={place("weekLabel")}>
        Week
      </span>
      <span
        className="absolute top-1/2 flex h-[19px] -translate-y-1/2 rounded-[6px] border border-border bg-surface p-[2px]"
        style={place("week")}
      >
        <span
          className="absolute top-[2px] bottom-[2px] rounded-[4px] bg-text"
          style={{ left: `calc(2px + ${slide} * (50% - 2px))`, width: "calc(50% - 2px)" }}
        />
        {["Busy week", "Quiet week"].map((option, i) => (
          <span
            key={option}
            className="relative flex flex-1 items-center justify-center text-[9.5px] font-medium"
            style={{
              color: Math.round(slide) === i ? "var(--surface)" : "var(--muted)",
              transition: "color 150ms ease",
            }}
          >
            {option}
          </span>
        ))}
      </span>
      <span
        className="absolute top-1/2 flex h-[19px] -translate-y-1/2 items-center justify-center gap-1 rounded-[6px] border border-border bg-surface font-medium text-text"
        style={place("gaps")}
      >
        <span className="size-[8px] rounded-[2px] border border-dashed border-current" />
        Gaps
      </span>
      <span
        className="absolute top-1/2 flex h-[18px] -translate-y-1/2 items-center justify-center text-muted"
        style={place("close")}
      >
        <Icon name="x" size={11} stroke={2} />
      </span>
    </div>
  );
}

function Product({ t }: { t: number }) {
  const quiet = Number.isFinite(t) ? inOut(prog(t, QUIET_PRESS + 120, 600)) : 0;
  const top = 0;
  const mainX = SIDE_W + 14;
  const mainW = WIN.w - SIDE_W - 28;
  const cardW = (mainW - 3 * 8) / 4;

  return (
    <>
      <Brick
        t={t}
        at={NAV_AT}
        tag="Side nav"
        tagStyle={{ top: 9, left: "auto", right: 8 }}
        className="border-r border-border bg-panel-2/60 px-2.5 pt-3"
        style={{ left: 0, top, width: SIDE_W, bottom: 0 }}
        drop={10}
      >
        {/* A product mark, not a brand. */}
        <span className="mb-3 flex items-center gap-1.5 px-1">
          <span className="size-[14px] rounded-[4px] bg-text" />
          <span className="h-[6px] w-[30px] rounded-full bg-text/80" />
        </span>
        {NAV.map((item, i) => {
          const p = outCubic(prog(t, NAV_AT + 180 + i * 50, 320));
          return (
            <span
              key={item.label}
              className={`flex items-center gap-1.5 rounded-md px-1.5 py-[5px] text-[10.5px] leading-none ${
                i === 0 ? "bg-surface font-semibold text-text" : "text-muted"
              }`}
              style={{ opacity: p, transform: `translateX(${-8 * (1 - p)}px)` }}
            >
              <Icon name={item.icon} size={11} />
              {item.label}
            </span>
          );
        })}
      </Brick>

      <Brick t={t} at={HEAD_AT} style={{ left: mainX, top: top + 12, width: mainW }} drop={10}>
        <b className="block text-[13px] leading-none font-semibold text-text">Hi Jane!</b>
        <span className="mt-1.5 block text-[10px] leading-none text-muted">
          Here&rsquo;s what needs you this week.
        </span>
      </Brick>

      <Brick
        t={t}
        at={TABS_AT}
        tag="Tabs"
        tagStyle={{ top: 4, left: "auto", right: 0 }}
        className="flex gap-3.5 border-b border-border text-[10.5px] leading-none"
        style={{ left: mainX, top: top + 52, width: mainW, height: 22 }}
        drop={10}
      >
        {["Overview", "Registration", "Finances", "Fixtures"].map((tab, i) => (
          <span
            key={tab}
            className={i === 0 ? "-mb-px border-b-2 border-text font-semibold text-text" : "text-muted"}
          >
            {tab}
          </span>
        ))}
      </Brick>

      {CARDS.map((card, i) => {
        const at = CARD_AT(i);
        const count = outCubic(prog(t, at + 220, 600));
        const n = Math.round(lerp(lerp(0, card.busy, count), card.quiet, quiet));
        return (
          <Brick
            key={card.many}
            t={t}
            at={at}
            tag={i === 0 ? "Card" : undefined}
            className="flex flex-col rounded-lg border border-border bg-surface px-2 pt-2.5"
            style={{ left: mainX + i * (cardW + 8), top: top + 86, width: cardW, height: 60 }}
          >
            <b className="text-[16px] leading-none font-semibold text-text tabular-nums">{n}</b>
            <span className="mt-1.5 text-[9.5px] leading-[1.25] text-muted">
              {n === 1 ? card.one : card.many}
            </span>
          </Brick>
        );
      })}

      <Brick
        t={t}
        at={LOWER_AT}
        className="rounded-lg border border-border bg-surface px-2.5 pt-2"
        style={{ left: mainX, top: top + 156, width: mainW - 140 - 8, height: 120 }}
        drop={12}
      >
        <b className="block pb-2 text-[11px] leading-none font-semibold text-text">Grades</b>
        {GRADES.map((grade) => (
          <span
            key={grade.name}
            className="grid h-[28px] grid-cols-[1fr_44px_46px] items-center border-t border-border text-[10px] leading-none"
          >
            <span className="truncate font-medium text-text">{grade.name}</span>
            <span className="text-muted">{grade.teams}</span>
            <span
              className={`justify-self-start rounded-full px-1.5 py-[3px] text-[9px] ${
                grade.visible ? "bg-accent/20 text-text" : "bg-panel-2 text-muted"
              }`}
            >
              {grade.visible ? "Visible" : "Hidden"}
            </span>
          </span>
        ))}
      </Brick>

      <Brick
        t={t}
        at={ASSIST_AT}
        tag="Assistant"
        className="flex flex-col gap-1.5 rounded-lg border border-border bg-surface p-2"
        style={{ left: mainX + mainW - 140, top: top + 156, width: 140, height: 120 }}
        drop={12}
      >
        <b className="flex items-center gap-1 text-[11px] leading-none font-semibold text-text">
          <Icon name="sparkle" size={11} />
          Assist
        </b>
        {["What needs me today?", "Show unpaid orders"].map((row, i) => {
          const p = outCubic(prog(t, ASSIST_AT + 250 + i * 80, 320));
          return (
            <span
              key={row}
              className="rounded-md bg-panel-2 px-1.5 py-[5px] text-[9.5px] leading-none text-text-body"
              style={{ opacity: p, transform: `translateY(${5 * (1 - p)}px)` }}
            >
              {row}
            </span>
          );
        })}
        <span className="mt-auto flex h-[22px] items-center rounded-md border border-border pr-1 pl-1.5 text-[9.5px] leading-none text-muted">
          How can I help?
          <span className="ml-auto flex size-[14px] items-center justify-center rounded-[4px] bg-panel-2">
            <Icon name="up" size={9} stroke={2.2} />
          </span>
        </span>
      </Brick>
    </>
  );
}

function Window({ t }: { t: number }) {
  const enter = outQuart(prog(t, WIN_AT, 550));
  return (
    <div
      className="vignette-card hero-pinned absolute flex flex-col overflow-hidden bg-surface"
      style={{
        left: WIN.x,
        top: WIN.y,
        width: WIN.w,
        height: WIN.h,
        opacity: clamp01((t - WIN_AT) / 200),
        visibility: t < WIN_AT ? "hidden" : undefined,
        transform: `translateY(${12 * (1 - enter)}px) scale(${lerp(0.96, 1, enter)})`,
      }}
    >
      <ControlBar t={t} />
      <div className="relative flex-1">
        <Product t={t} />
      </div>
    </div>
  );
}

export function AgenticHeroScene({ t }: { t: number }) {
  const camera = cameraAt(t, CAMERA, W, H);
  /* The pointer steps aside while the screen builds itself. */
  const away =
    outCubic(prog(t, SENT + 500, 300)) * (1 - outCubic(prog(t, ZOOM_AT + 200, 300)));
  return (
    <div className="agentic-scene absolute inset-0">
      <SceneCamera camera={camera} w={W} h={H}>
        <Window t={t} />
        <Ask t={t} />
      </SceneCamera>
      <div style={{ opacity: 1 - away }}>
        <SceneCursor
          t={t}
          keys={CURSOR}
          presses={[SEND_PRESS, QUIET_PRESS]}
          camera={camera}
          color="var(--accent)"
        />
      </div>
    </div>
  );
}
