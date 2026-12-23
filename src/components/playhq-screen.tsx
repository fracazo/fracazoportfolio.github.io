import type { CSSProperties, ReactNode } from "react";

/**
 * PlayHQ's admin home page, drawn piece by piece from a clock. Shared by the
 * case study film and the demo on the home page. Every value is a function of
 * the time `t` (ms). Styles: `.phf-*` in globals.css.
 */

/* ---- When each piece lands ------------------------------------------- */

const NAV_AT = (i: number) => 260 + i * 55;
const HEADER_AT = 520;
const TABS_AT = 760;
const CARD_AT = (i: number) => 1100 + i * 220;
const REG_AT = 2050;
const ASSIST_AT = 2200;
const RAIL_AT = 2500;

/* ---- Easing ---------------------------------------------------------- */

export const clamp01 = (p: number) => Math.min(1, Math.max(0, p));
export const prog = (t: number, at: number, ms: number) => clamp01((t - at) / ms);
export const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
export const outCubic = (p: number) => 1 - (1 - p) ** 3;
export const outQuart = (p: number) => 1 - (1 - p) ** 4;
export const inOut = (p: number) =>
  p < 0.5 ? 4 * p * p * p : 1 - (-2 * p + 2) ** 3 / 2;
/* A settle with a small overshoot: a part pressed into place. */
export const outBack = (p: number, s = 1.3) => 1 + (s + 1) * (p - 1) ** 3 + s * (p - 1) ** 2;

/* ---- Pieces ---------------------------------------------------------- */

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

export function Icon({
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

/* ---- The page -------------------------------------------------------- */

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

/**
 * PlayHQ's admin home page, put together piece by piece. `t` is ms since the
 * first piece lands. `quiet` (0..1) counts the numbers down to a quiet week.
 */
export function Product({
  t,
  quiet = 0,
}: {
  t: number;
  quiet?: number;
}) {
  return (
    <div className="phf-product">
      <Brick t={t} at={0} tag="Side nav" tagStyle={{ top: 98, left: 150, background: "#ffffff", color: "#1c1641" }} className="phf-side" drop={30}>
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
