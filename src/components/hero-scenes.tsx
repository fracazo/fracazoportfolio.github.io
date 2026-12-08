"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
  type RefObject,
} from "react";
import { VignetteStage } from "./work-vignette";
import { GlqlScene, GLQL_CUE, GLQL_LOOP_MS } from "./glql-scene";
import { AgenticHeroScene, AGENTIC_LOOP_MS } from "./agentic-scene";
import { HireupMark } from "./scene-marks";
import {
  cameraAt,
  SceneCamera,
  SceneCursor,
  type CameraKey,
  type CursorKey,
} from "./scene-cursor";
import type { WorkVignetteKind } from "./work-vignette-kinds";

/**
 * Large scenes for the featured hero's stage. The row thumbnails keep their
 * small WorkVignette scenes; these are drawn for the stage's real size, so
 * they carry more of the product (tabs, columns, the generated query) than a
 * 280px thumb can hold. A kind without a hero scene yet falls back to its
 * thumbnail scene, scaled up.
 *
 * Scenes run on elapsed time: `t` is milliseconds since the replay started,
 * or Infinity for the settled frame, so the finished composition and every
 * moment of the timeline are plain functions of one number.
 */
export function HeroStage({
  kind,
  playToken,
}: {
  kind: WorkVignetteKind;
  playToken: number;
}) {
  const scene = HERO_SCENES[kind];
  if (!scene) return <VignetteStage kind={kind} playToken={playToken} />;
  return <HeroCanvas scene={scene} playToken={playToken} />;
}

/* Loop for scenes without their own length (the scaled thumbnail scenes):
   one pass plus a held final frame, so each reads finished before replaying. */
const DEFAULT_LOOP_MS = 4500;
/* Small lead-in so the first play starts after the page reveal settles. */
const FIRST_PLAY_MS = 400;

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Drives a stage's playToken: plays once the stage is on screen, then loops
 * every `loopMs` while it stays there. With `loop: false` it plays once and
 * holds the final frame. With `autoplay: false` nothing plays until
 * `replay` is called. `replay` restarts the scene (and the loop clock) now;
 * the hero calls it on hover and selection. Reduced motion never plays, so
 * the stage rests on its settled frame.
 */
export function useScenePlayback(
  stageRef: RefObject<HTMLElement | null>,
  /* Undefined when the stage shows footage instead of a scene. */
  kind: WorkVignetteKind | undefined,
  { loop = true, autoplay = true }: { loop?: boolean; autoplay?: boolean } = {},
) {
  const [playToken, setPlayToken] = useState(0);
  const [onScreen, setOnScreen] = useState(false);
  const loopMs = (kind && HERO_LOOP_MS[kind]) ?? DEFAULT_LOOP_MS;

  // display:none never intersects, so a hidden stage never runs a timer.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => setOnScreen(entry.isIntersecting),
      { threshold: 0.25 },
    );
    observer.observe(stage);
    return () => observer.disconnect();
  }, [stageRef]);

  useEffect(() => {
    if (!onScreen || prefersReducedMotion()) return;
    if (!autoplay && playToken === 0) return;
    if (!loop && playToken !== 0) return;
    const timer = window.setTimeout(
      () => setPlayToken((token) => token + 1),
      playToken === 0 ? FIRST_PLAY_MS : loopMs,
    );
    return () => clearTimeout(timer);
  }, [onScreen, playToken, loopMs, loop, autoplay]);

  const replay = useCallback(() => {
    if (!prefersReducedMotion()) setPlayToken((token) => token + 1);
  }, []);

  return { playToken, replay };
}

/**
 * A framed stage that plays one hero scene on its own, looping while on
 * screen: the tool pages use it above their write-up. `label` describes the
 * animation for screen readers, since the scene itself is aria-hidden.
 */
export function LoopingHeroStage({
  kind,
  label,
}: {
  kind: WorkVignetteKind;
  label: string;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const { playToken } = useScenePlayback(stageRef, kind);
  return (
    <div
      ref={stageRef}
      role="img"
      aria-label={label}
      className="thumb-frame relative aspect-[16/10] overflow-hidden rounded-card bg-panel-2"
    >
      <HeroStage kind={kind} playToken={playToken} />
    </div>
  );
}

/** How long each hero scene's loop runs, including its held final frame. */
export const HERO_LOOP_MS: Partial<Record<WorkVignetteKind, number>> = {
  glql: GLQL_LOOP_MS + 1900,
  pages: 6800,
  flow: 8400,
  hireup: 8400,
  playhq: AGENTIC_LOOP_MS,
};

type HeroScene = (props: { t: number }) => ReactNode;

const HERO_SCENES: Partial<Record<WorkVignetteKind, HeroScene>> = {
  glql: GlqlHeroScene,
  pages: PagesHeroScene,
  flow: FlowHeroScene,
  hireup: HireupHeroScene,
  playhq: AgenticHeroScene,
};

/* 16:10 like the stage, at about its rendered width, so text sits near 1:1. */
const HERO_W = 560;
const HERO_H = 350;
/* Past every scene's last cue: the clock stops and the final frame holds. */
const RUN_MS = 10000;
const RESET_MS = 220;

function HeroCanvas({
  scene: Scene,
  playToken,
}: {
  scene: HeroScene;
  playToken: number;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  // Elapsed time of the current replay, tagged with the token it belongs to
  // so a new replay never shows the previous run's last frame.
  const [clock, setClock] = useState({ token: 0, t: 0 });

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const measure = () => setScale(el.clientWidth / HERO_W);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (playToken === 0) return;
    let frame: number | undefined;
    // A short cleared beat before the timeline, like the thumbnail replays.
    // Then a frame-rate clock: the cursor and camera are computed from `t`,
    // so they need every frame to glide rather than step.
    const start = window.setTimeout(() => {
      const startedAt = performance.now();
      const tick = () => {
        const t = performance.now() - startedAt;
        setClock({ token: playToken, t });
        if (t <= RUN_MS) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, RESET_MS);
    return () => {
      clearTimeout(start);
      if (frame !== undefined) cancelAnimationFrame(frame);
    };
  }, [playToken]);

  const t =
    playToken === 0 ? Infinity : clock.token === playToken ? clock.t : 0;

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="work-vignette pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div
        className="absolute top-0 left-0 origin-top-left"
        style={{
          width: HERO_W,
          height: HERO_H,
          transform: `scale(${scale})`,
          "--hero-scale": scale,
        } as CSSProperties}
      >
        <Scene t={t} />
      </div>
    </div>
  );
}

/* Shared enter transition: hidden until `at`, then fades and settles in. */
function reveal(t: number, at: number, from = "translateY(6px)") {
  const shown = t >= at;
  return {
    opacity: shown ? 1 : 0,
    transform: shown ? "none" : from,
    transition: "opacity 250ms ease, transform 250ms ease",
  };
}

/* ---- GLQL: a query in a comment renders a live embedded view ---- */

/* The cursor's walk-in before the query types: the scene's own clock runs
   this far behind the stage's. */
const GLQL_LEAD = 1000;
const GLQL_AT = {
  click: 1100,
  typed: GLQL_LEAD + GLQL_CUE.typed,
  done: GLQL_LEAD + GLQL_CUE.done,
};
const GLQL_HOVER_AT = GLQL_AT.done - 200;
/* The camera starts close on the glql block, pinned to the editor's corner
   so the query reads large with the frame's margin kept, then pulls back
   as the view renders under it. 1.3 is as close as the full query fits. */
const GLQL_CORNER = { x: 28, y: 28 };
const GLQL_CAMERA: CameraKey[] = [
  { at: 0, ms: 0, ...GLQL_CORNER, zoom: 1.3 },
  { at: GLQL_AT.typed + 100, ms: 1200, ...GLQL_CORNER, zoom: 1 },
];
/* Click into the query line once the pointer has settled, step aside while
   it types, then rest on an issue title in the rendered view: the titles
   are links. */
const GLQL_CURSOR: CursorKey[] = [
  { at: 0, ms: 0, x: 460, y: 290 },
  { at: 100, ms: 700, x: 205, y: 116 },
  { at: GLQL_AT.click + 300, ms: 500, x: 262, y: 168 },
  { at: GLQL_HOVER_AT, ms: 700, x: 198, y: 257, hand: true },
];

function GlqlHeroScene({ t }: { t: number }) {
  const camera = cameraAt(t, GLQL_CAMERA, HERO_W, HERO_H);
  const live = Number.isFinite(t);
  return (
    <div className="glql-scene absolute inset-0">
      <SceneCamera camera={camera} w={HERO_W} h={HERO_H}>
        <GlqlScene
          t={t - GLQL_LEAD}
          focused={live && t >= GLQL_AT.click && t < GLQL_HOVER_AT}
          hoverRow={live && t >= GLQL_HOVER_AT + 600 ? 1 : undefined}
        />
      </SceneCamera>
      <SceneCursor
        t={t}
        keys={GLQL_CURSOR}
        presses={[GLQL_AT.click]}
        camera={camera}
        color="var(--gl-focus)"
      />
    </div>
  );
}

/* Typed text: how many characters of `text` show at time `t`. */
function typed(t: number, start: number, text: string, charMs: number) {
  return text.slice(
    0,
    Math.max(0, Math.min(text.length, Math.floor((t - start) / charMs))),
  );
}

/* ---- Pages: status first, then deployments, with a new one going live ---- */

const PAGES_URL = "https://docs.company.com";
const PAGES_CUE = {
  status: 200,
  url: 500,
  visit: 500 + PAGES_URL.length * 30 + 100,
  list: 1700,
  deploying: 2900,
  live: 4000,
};
const PAGES_TABS = ["Overview", "Pages deployments", "Domain & settings"];
/* Newest first. mr4 is the deployment that lands during the scene. */
const PAGES_DEPLOYS = ["mr4", "mr3", "mr2", "mr1"];
const PAGES_ROW_H = 38;

function PagesHeroScene({ t }: { t: number }) {
  const deploying = t >= PAGES_CUE.deploying;
  const live = t >= PAGES_CUE.live;
  const count = live ? 4 : 3;

  return (
    <div className="vignette-card hero-pinned absolute inset-4 bg-surface p-3.5">
      {/* Overview leads: the redesign's answer to "is my site up?" */}
      <div className="flex gap-5 border-b border-border text-meta">
        {PAGES_TABS.map((tab, i) => (
          <span
            key={tab}
            className={`relative pb-2 ${i === 0 ? "font-semibold text-text" : "text-muted"}`}
          >
            {tab}
            {i === 0 && (
              <span className="absolute inset-x-0 -bottom-px h-[2px] rounded-full bg-accent" />
            )}
          </span>
        ))}
      </div>

      <div
        className="mt-3 flex items-center gap-3 rounded-lg border border-border px-3 py-2.5"
        style={reveal(t, PAGES_CUE.status)}
      >
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1 text-meta whitespace-nowrap">
            <span className="font-semibold text-text">
              Your pages site is live at
            </span>
            <span className="font-semibold text-accent">
              {typed(t, PAGES_CUE.url, PAGES_URL, 30)}
            </span>
          </div>
          <div className="mt-0.5 text-meta whitespace-nowrap text-muted">
            Deploy job {live ? 788 : 787} by Alex ·{" "}
            {live ? "just now" : "3 minutes ago"}
          </div>
        </div>
        <span
          className="shrink-0 rounded-md border border-border px-2.5 py-1 text-meta text-text"
          style={reveal(t, PAGES_CUE.visit, "scale(0.9)")}
        >
          Visit site
        </span>
      </div>

      <div
        className="mt-3 rounded-lg border border-border"
        style={reveal(t, PAGES_CUE.list)}
      >
        <div className="flex items-center gap-2 border-b border-border px-3 py-2 text-meta">
          <span className="font-semibold text-text">
            Recent pages deployments
          </span>
          {/* The deployment limit, visible where people deploy. */}
          <span className="inline-flex items-center gap-1.5 rounded-full bg-panel-2 px-2 text-muted">
            <svg viewBox="0 0 12 12" width="11" height="11">
              <circle
                cx="6"
                cy="6"
                r="4.5"
                fill="none"
                stroke="var(--border)"
                strokeWidth="2"
              />
              <circle
                cx="6"
                cy="6"
                r="4.5"
                fill="none"
                stroke="var(--accent)"
                strokeWidth="2"
                strokeDasharray={`${Math.max(2, (count / 100) * 28.3)} 28.3`}
                transform="rotate(-90 6 6)"
              />
            </svg>
            <span className="tabular-nums">{count}/100</span>
          </span>
        </div>
        {/* Three rows show; the new deployment opens at the top and pushes
            the oldest out of view. */}
        <div className="overflow-hidden" style={{ height: PAGES_ROW_H * 3 }}>
          {PAGES_DEPLOYS.map((name, i) => {
            const isNew = i === 0;
            const active = !isNew || live;
            return (
              <div
                key={name}
                className="overflow-hidden"
                style={{
                  height: isNew && !deploying ? 0 : PAGES_ROW_H,
                  transition: "height 350ms ease",
                }}
              >
                <div
                  className="grid h-full grid-cols-[40px_1fr_auto] items-center gap-x-3 border-b border-border px-3 text-meta"
                  style={
                    isNew
                      ? undefined
                      : reveal(t, PAGES_CUE.list + 150 + i * 90, "translateY(4px)")
                  }
                >
                  <span className="text-accent">{name}</span>
                  <span className="flex min-w-0 items-center gap-2 whitespace-nowrap">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2 leading-[18px] ${
                        active ? "bg-accent/20 text-text" : "bg-panel-2 text-muted"
                      }`}
                    >
                      {active ? (
                        <svg viewBox="0 0 12 12" width="10" height="10">
                          <circle cx="6" cy="6" r="6" fill="var(--accent)" />
                          <path
                            d="M3.5 6.2 5.3 8 8.6 4.6"
                            fill="none"
                            stroke="var(--panel)"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      ) : (
                        <span className="size-2.5 animate-spin rounded-full border-2 border-border border-t-accent" />
                      )}
                      {active ? "Active" : "Deploying"}
                    </span>
                    <span className="text-muted">docs.gitlab.io/{name}</span>
                  </span>
                  <span className="text-muted">
                    {active ? "Expires in 23 hours" : "Just now"}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
        <div className="px-3 py-2 text-meta text-accent">
          Show more pages deployments
        </div>
      </div>
    </div>
  );
}

/* ---- Flow prototype: Live walks one path, then Map shows every screen ---- */

/* The map canvas, in the scene body's own pixels: at scale 1 the whole map
   fits the body, and Live is the same canvas zoomed onto one screen. */
const FLOW_BODY_W = 504;
const FLOW_BODY_H = 258;
const FLOW_PHONE_W = 69;
const FLOW_PHONE_H = 150;
const FLOW_PHONE_TOP = 70;
const FLOW_LIVE_SCALE = 1.35;
/* Live frames a little above the screen's centre, so the edge leaving it
   (and its arrowhead on the next screen) stays in view while it walks. */
const FLOW_LIVE_LIFT = 18;
const FLOW_SCREENS = [
  { x: 30, beat: "1.1", title: "Welcome", action: "Continue" },
  { x: 155, beat: "1.2", title: "Your email", action: "Continue" },
  { x: 280, beat: "1.3", title: "Check your inbox", action: "Verify" },
  { x: 405, beat: "1.4", title: "You're in", action: "Open app" },
];
/* Tap on screen i, then the camera follows the edge to screen i + 1. */
const FLOW_STEP_MS = 1300;
const FLOW_FIRST_TAP = 700;
const flowTapAt = (i: number) => FLOW_FIRST_TAP + i * FLOW_STEP_MS;
const flowArriveAt = (i: number) => (i === 0 ? 0 : flowTapAt(i - 1) + 300);
const FLOW_MAP_AT = flowTapAt(FLOW_SCREENS.length - 1);

function FlowHeroScene({ t }: { t: number }) {
  const mapView = t >= FLOW_MAP_AT;
  // The screen the Live camera is on: the last one it has arrived at.
  let current = 0;
  FLOW_SCREENS.forEach((_, i) => {
    if (t >= flowArriveAt(i)) current = i;
  });
  const focus = FLOW_SCREENS[current];
  const cx = focus.x + FLOW_PHONE_W / 2;
  const cy = FLOW_PHONE_TOP + FLOW_PHONE_H / 2 - FLOW_LIVE_LIFT;
  const camera = mapView
    ? "translate(0px, 0px) scale(1)"
    : `translate(${FLOW_BODY_W / 2 - FLOW_LIVE_SCALE * cx}px, ${
        FLOW_BODY_H / 2 - FLOW_LIVE_SCALE * cy
      }px) scale(${FLOW_LIVE_SCALE})`;

  return (
    <div className="vignette-card hero-pinned absolute inset-4 flex flex-col bg-surface p-3">
      <div className="flex h-7 items-center justify-between">
        <div className="leading-tight">
          <div className="text-meta text-muted">Flow map</div>
          <div className="text-meta font-semibold text-text">Onboarding</div>
        </div>
        <div className="flex rounded-full bg-panel-2 p-0.5 text-meta">
          {["Map", "Live"].map((label) => {
            const on = (label === "Map") === mapView;
            return (
              <span
                key={label}
                className={`rounded-full px-3 py-0.5 ${on ? "bg-text text-surface" : "text-muted"}`}
                style={{ transition: "background-color 250ms ease, color 250ms ease" }}
              >
                {label}
              </span>
            );
          })}
        </div>
      </div>

      <div
        className="relative mt-2 overflow-hidden rounded-lg bg-panel-2"
        style={{ width: FLOW_BODY_W, height: FLOW_BODY_H }}
      >
        <div
          className="absolute top-0 left-0 origin-top-left"
          style={{
            width: FLOW_BODY_W,
            height: FLOW_BODY_H,
            transform: camera,
            transition: "transform 700ms cubic-bezier(0.65, 0, 0.35, 1)",
          }}
        >
          <svg
            className="absolute inset-0"
            width={FLOW_BODY_W}
            height={FLOW_BODY_H}
            viewBox={`0 0 ${FLOW_BODY_W} ${FLOW_BODY_H}`}
          >
            {/* The template's back edge: dotted, from 1.2 home to 1.1. */}
            <path
              d={flowArc(1, 0, 30)}
              fill="none"
              stroke="var(--muted)"
              strokeOpacity="0.6"
              strokeWidth="1.5"
              strokeDasharray="2 4"
              strokeLinecap="round"
            />
            <path d={flowArrowHead(0)} fill="var(--muted)" fillOpacity="0.6" />
            {FLOW_SCREENS.slice(0, -1).map((_, i) => (
              <g key={i}>
                <path
                  d={flowArc(i, i + 1, 40)}
                  fill="none"
                  stroke="var(--muted)"
                  strokeOpacity="0.6"
                  strokeWidth="1.5"
                />
                {/* The walked path draws over the edge as the camera
                    follows it. */}
                <path
                  d={flowArc(i, i + 1, 40)}
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  pathLength={1}
                  strokeDasharray="1"
                  style={{
                    strokeDashoffset: t >= flowTapAt(i) ? 0 : 1,
                    transition: "stroke-dashoffset 600ms ease",
                  }}
                />
                <path
                  d={flowArrowHead(i + 1)}
                  fill={t >= flowArriveAt(i + 1) ? "var(--accent)" : "var(--muted)"}
                  fillOpacity={t >= flowArriveAt(i + 1) ? 1 : 0.6}
                  style={{ transition: "fill 200ms ease, fill-opacity 200ms ease" }}
                />
              </g>
            ))}
          </svg>

          {FLOW_SCREENS.map((screen, i) => (
            <FlowPhone
              key={screen.beat}
              index={i}
              visited={t >= flowArriveAt(i)}
              tapped={t >= flowTapAt(i) && t < flowTapAt(i) + 400}
            />
          ))}
        </div>

        {/* Fixed map chrome: the edge legend and zoom controls. */}
        <div
          className="absolute top-2 left-2 flex gap-1.5 text-meta"
          style={{ opacity: mapView ? 1 : 0, transition: "opacity 300ms ease" }}
        >
          {[
            { label: "happy", dash: undefined },
            { label: "back", dash: "2 3" },
          ].map((edge) => (
            <span
              key={edge.label}
              className="inline-flex items-center gap-1.5 rounded-full bg-surface px-2 py-0.5 text-text-body"
            >
              <svg width="14" height="2" viewBox="0 0 14 2">
                <line
                  x1="0"
                  y1="1"
                  x2="14"
                  y2="1"
                  stroke="var(--muted)"
                  strokeWidth="1.5"
                  strokeDasharray={edge.dash}
                />
              </svg>
              {edge.label}
            </span>
          ))}
        </div>
        {/* Zoom controls arrive just before the zoom out, and "−" presses
            as the camera pulls back: the canvas is something you zoom. */}
        <div
          className="absolute right-2 bottom-2 flex flex-col overflow-hidden rounded-md bg-surface text-meta leading-none text-muted"
          style={{
            opacity: t >= FLOW_MAP_AT - 400 ? 1 : 0,
            transition: "opacity 250ms ease",
          }}
        >
          {["+", "−"].map((sign) => {
            const pressed =
              sign === "−" && t >= FLOW_MAP_AT - 150 && t < FLOW_MAP_AT + 350;
            return (
              <span
                key={sign}
                className="flex size-5 items-center justify-center"
                style={{
                  background: pressed
                    ? "color-mix(in oklab, var(--accent) 30%, transparent)"
                    : undefined,
                  color: pressed ? "var(--text)" : undefined,
                  transition: "background-color 150ms ease, color 150ms ease",
                }}
              >
                {sign}
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* An edge from the top centre of screen `from` to the top centre of `to`,
   bowing up to `peak`: the flow map's lane shape. */
/* Arrowheads are solid triangles whose tip touches the target screen; the
   edge ends at the triangle's base so the line never pokes through it. */
const FLOW_HEAD_TIP = FLOW_PHONE_TOP - 2;
const FLOW_HEAD_LEN = 8;
const FLOW_HEAD_HALF = 5;

function flowArc(from: number, to: number, peak: number) {
  const x1 = FLOW_SCREENS[from].x + FLOW_PHONE_W / 2;
  const x2 = FLOW_SCREENS[to].x + FLOW_PHONE_W / 2;
  const start = FLOW_PHONE_TOP - 4;
  const end = FLOW_HEAD_TIP - FLOW_HEAD_LEN + 1;
  return `M ${x1} ${start} C ${x1} ${peak}, ${x2} ${peak}, ${x2} ${end}`;
}

function flowArrowHead(to: number) {
  const x = FLOW_SCREENS[to].x + FLOW_PHONE_W / 2;
  const base = FLOW_HEAD_TIP - FLOW_HEAD_LEN;
  return `M ${x - FLOW_HEAD_HALF} ${base} L ${x + FLOW_HEAD_HALF} ${base} L ${x} ${FLOW_HEAD_TIP} Z`;
}

function FlowPhone({
  index,
  visited,
  tapped,
}: {
  index: number;
  visited: boolean;
  tapped: boolean;
}) {
  const screen = FLOW_SCREENS[index];
  return (
    <>
      <div
        className="absolute rounded-[14px] border-2 bg-surface"
        style={{
          left: screen.x,
          top: FLOW_PHONE_TOP,
          width: FLOW_PHONE_W,
          height: FLOW_PHONE_H,
          borderColor: visited ? "var(--accent)" : "var(--border)",
          transition: "border-color 250ms ease",
        }}
      >
        <span className="absolute top-1.5 left-1/2 h-[5px] w-[18px] -translate-x-1/2 rounded-full bg-text" />
        <div className="absolute inset-x-[7px] top-[18px]">
          <span className="block h-[3px] w-5 rounded-full bg-border" />
          <span className="mt-1 block text-[8px] leading-[10px] font-semibold text-text">
            {screen.title}
          </span>
          <FlowScreenBody index={index} />
        </div>
        <span className="absolute inset-x-[7px] bottom-[10px] flex h-3 items-center justify-center rounded-full bg-text text-[6px] font-medium text-surface">
          {screen.action}
        </span>
        {/* Tap: a ring pulses out from the primary action. */}
        <span
          className="absolute bottom-[4px] left-1/2 size-6 -translate-x-1/2 rounded-full border-2 border-accent"
          style={{
            opacity: tapped ? 1 : 0,
            transform: `translateX(-50%) scale(${tapped ? 1.4 : 0.6})`,
            transition: tapped
              ? "opacity 100ms ease, transform 400ms ease-out"
              : "opacity 250ms ease, transform 0ms",
          }}
        />
      </div>
      <div
        className="absolute flex items-center gap-1 text-meta whitespace-nowrap text-text"
        style={{ left: screen.x, top: FLOW_PHONE_TOP + FLOW_PHONE_H + 6 }}
      >
        <span className="size-1.5 rounded-full bg-accent" />
        {screen.beat}
      </div>
    </>
  );
}

/* Just enough of each screen to tell them apart: copy, a field, a code, a
   done mark. */
function FlowScreenBody({ index }: { index: number }) {
  if (index === 0) {
    return (
      <div className="mt-1.5 flex flex-col gap-1">
        <span className="h-[3px] w-full rounded-full bg-border" />
        <span className="h-[3px] w-[70%] rounded-full bg-border" />
      </div>
    );
  }
  if (index === 1) {
    return (
      <span className="mt-2 block h-3 rounded-[3px] border border-border" />
    );
  }
  if (index === 2) {
    return (
      <div className="mt-2 flex gap-1">
        {[0, 1, 2, 3].map((box) => (
          <span key={box} className="h-3.5 flex-1 rounded-[3px] border border-border" />
        ))}
      </div>
    );
  }
  return (
    <svg className="mt-3" viewBox="0 0 16 16" width="16" height="16">
      <circle cx="8" cy="8" r="8" fill="var(--accent)" />
      <path
        d="M4.6 8.2 7 10.5 11.4 5.8"
        fill="none"
        stroke="var(--panel)"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* ---- Hireup: a returning worker sees their status, turns it on, and a
   client can find and message them again ---- */

const HIREUP_CUE = {
  welcome: 300,
  tapAvatar: 1300,
  sheet: 1500,
  tapToggle: 2600,
  open: 2750,
  tapClose: 3800,
  close: 4000,
  // The client side: the worker is back in search, then gets a message.
  listed: 4500,
  message: 5500,
  notify: 5900,
};
/* Already in the client's results before the worker comes back. */
const HIREUP_OTHERS = [
  { initials: "PS", name: "Priya S.", meta: "4km away · replies in a day" },
  { initials: "TW", name: "Tom W.", meta: "6km away · replies in 2 days" },
];
const HIREUP_ROW_H = 52;
/* Close on the worker's phone while they turn the status on, across to the
   client's search for the message, then back to show both sides. Pinned to
   the card's top-left corner, then its top-right, so the card keeps its
   margin on the side the camera is looking at. */
const HIREUP_CAMERA: CameraKey[] = [
  { at: 0, ms: 0, x: 16, y: 16, zoom: 1.5 },
  // 1.65 is the least zoom that takes the phone fully out of frame.
  { at: HIREUP_CUE.close, ms: 900, x: 544, y: 16, zoom: 1.65 },
  { at: HIREUP_CUE.notify - 200, ms: 1000, x: 544, y: 16, zoom: 1 },
];
/* Avatar, toggle, Close, then the client's Message button. */
const HIREUP_CURSOR: CursorKey[] = [
  { at: 0, ms: 0, x: 330, y: 260 },
  { at: 300, ms: 800, x: 166, y: 56, hand: true },
  { at: HIREUP_CUE.sheet + 200, ms: 700, x: 152, y: 190, hand: true },
  { at: HIREUP_CUE.open + 150, ms: 700, x: 163, y: 58, hand: true },
  { at: HIREUP_CUE.close + 100, ms: 900, x: 485, y: 108, hand: true },
  { at: HIREUP_CUE.notify - 100, ms: 700, x: 420, y: 196 },
];
const HIREUP_PRESSES = [
  HIREUP_CUE.tapAvatar,
  HIREUP_CUE.tapToggle,
  HIREUP_CUE.tapClose,
  HIREUP_CUE.message,
];

function HireupHeroScene({ t }: { t: number }) {
  const camera = cameraAt(t, HIREUP_CAMERA, HERO_W, HERO_H);
  return (
    <>
      <SceneCamera camera={camera} w={HERO_W} h={HERO_H}>
        <HireupProduct t={t} />
      </SceneCamera>
      <SceneCursor
        t={t}
        keys={HIREUP_CURSOR}
        presses={HIREUP_PRESSES}
        camera={camera}
        color="var(--hireup)"
      />
    </>
  );
}

function HireupProduct({ t }: { t: number }) {
  const sheetUp = t >= HIREUP_CUE.sheet && t < HIREUP_CUE.close;
  const open = t >= HIREUP_CUE.open;
  const listed = t >= HIREUP_CUE.listed;
  const messaged = t >= HIREUP_CUE.message;
  const notified = t >= HIREUP_CUE.notify;

  return (
    <div className="absolute inset-4 flex gap-4">
      {/* Worker app. Phone and client window sit straight on the plate, each
          16px in, so each corner is concentric with the plate's. */}
      <div className="hero-pinned relative w-[178px] shrink-0 overflow-hidden border-2 border-border bg-panel-2">
        <span className="absolute top-1.5 left-1/2 z-30 h-[5px] w-[30px] -translate-x-1/2 rounded-full bg-text" />

        {/* Home: the avatar carries the status on every page. */}
        <div className="absolute inset-0 px-3 pt-6">
          <div className="flex items-center justify-between border-b border-border pb-2">
            <span className="text-subhead-sm leading-none font-semibold text-text">
              Hi Valdir
            </span>
            <span className="relative flex items-center rounded-full bg-surface p-0.5">
              <HireupBadge open={open} />
              <span className="flex size-6 items-center justify-center rounded-full bg-hireup/25 text-[9px] font-semibold text-text">
                VJ
              </span>
            </span>
          </div>
          <div className="mt-2.5 text-meta font-semibold text-text">
            Good afternoon!
          </div>
          {/* Return-to-app comms: why the status changed while away. */}
          <div
            className="mt-2 overflow-hidden rounded-lg bg-surface text-[11px] leading-[14px] text-text-body"
            style={{
              ...reveal(t, HIREUP_CUE.welcome),
              maxHeight: open ? 0 : 80,
              padding: open ? "0 10px" : "8px 10px",
              transition:
                "opacity 250ms ease, transform 250ms ease, max-height 300ms ease, padding 300ms ease",
            }}
          >
            <span className="font-semibold text-text">Welcome back.</span>{" "}
            While you were away we set you to not open for work.
          </div>
          <div className="mt-2.5 text-meta font-semibold text-text">
            Jobs for you
          </div>
          <div className="mt-1.5 rounded-lg bg-surface p-2.5">
            <span className="block h-[5px] w-[85%] rounded-full bg-border" />
            <span className="mt-1.5 block h-[5px] w-[60%] rounded-full bg-border" />
            <span className="mt-2.5 block h-[4px] w-[45%] rounded-full bg-border/70" />
          </div>
        </div>

        {/* My Account sheet: the toggle lives with the other settings. */}
        <div
          className="absolute inset-x-0 top-5 bottom-0 z-10 rounded-t-[14px] bg-surface px-3 pt-2.5 shadow-[0_-4px_14px_rgb(0_0_0/0.12)]"
          style={{
            transform: sheetUp ? "none" : "translateY(105%)",
            transition: "transform 350ms cubic-bezier(0.2, 0.8, 0.2, 1)",
          }}
        >
          <div className="grid grid-cols-[1fr_auto_1fr] items-center border-b border-border pb-2 text-meta">
            <span />
            <span className="font-semibold text-text">My Account</span>
            <span className="relative justify-self-end text-hireup">
              Close
            </span>
          </div>
          <span className="mt-3 flex size-10 items-center justify-center rounded-full bg-hireup/25 text-[13px] font-semibold text-text">
            VJ
          </span>
          <div className="mt-1.5 text-meta font-semibold text-text">
            Valdir Junior
          </div>
          <div
            className={`mt-2 rounded-lg p-2.5 transition-colors duration-300 ${
              open ? "bg-hireup/15" : "bg-panel-2"
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] leading-[14px] font-semibold text-text">
                {open ? "You are open for work" : "You are not open for work"}
              </span>
              <span
                className={`relative h-[16px] w-[28px] shrink-0 rounded-full transition-colors duration-200 ${
                  open ? "bg-hireup" : "bg-border"
                }`}
              >
                <span
                  className="absolute top-[2px] left-[2px] size-3 rounded-full bg-surface transition-transform duration-200"
                  style={{ transform: open ? "translateX(12px)" : "none" }}
                />
              </span>
            </div>
            <p className="mt-1 mb-0 text-[11px] leading-[14px] text-text-body">
              {open
                ? "Your profile appears in search, and you will receive job alerts."
                : "Clients will know you are not looking for work, and might be slow to reply."}
            </p>
          </div>
        </div>

        {/* The payoff: a client gets in touch. It lands low so the avatar
            badge stays visible in the settled frame. */}
        <div
          className="absolute inset-x-2 bottom-2 z-20 bg-surface px-2.5 py-2 text-[11px] leading-[14px] shadow-[0_4px_14px_rgb(0_0_0/0.16)]"
          style={{
            // Concentric with the phone's inner edge: its radius less the
            // 2px frame and the 8px inset.
            borderRadius: "max(0px, calc(var(--pinned-r) - 10px))",
            opacity: notified ? 1 : 0,
            transform: notified ? "none" : "translateY(12px)",
            transition: "opacity 250ms ease, transform 300ms ease",
          }}
        >
          <div className="font-semibold text-text">Sarah sent a message</div>
          <div className="text-text-body">Hi Valdir, are you free on Tuesdays?</div>
        </div>
      </div>

      {/* Client search */}
      <div className="vignette-card hero-pinned flex min-w-0 flex-1 flex-col bg-surface p-3.5">
        {/* Hireup's own mark in the web app's header: the scene is the
            shipped product, not a mock-up. */}
        <div className="flex items-center gap-1.5 text-meta text-muted">
          <HireupMark size={13} />
          Client search
        </div>
        <div className="mt-0.5 text-meta font-semibold text-text">
          Support workers near Greenwich
        </div>
        <div className="mt-2.5 rounded-lg border border-border">
          {[null, ...HIREUP_OTHERS].map((worker, i) => {
            const isValdir = worker === null;
            return (
              <div
                key={worker?.name ?? "valdir"}
                className="overflow-hidden"
                style={{
                  height: isValdir && !listed ? 0 : HIREUP_ROW_H,
                  transition: "height 350ms ease",
                }}
              >
                <div
                  className={`flex h-full items-center gap-2.5 px-3 ${
                    i < HIREUP_OTHERS.length ? "border-b border-border" : ""
                  }`}
                  style={
                    isValdir
                      ? { ...reveal(t, HIREUP_CUE.listed + 100) }
                      : undefined
                  }
                >
                  <span
                    className={`flex size-7 shrink-0 items-center justify-center rounded-full text-[10px] font-semibold text-text ${
                      isValdir ? "bg-hireup/25" : "bg-panel-2"
                    }`}
                  >
                    {worker?.initials ?? "VJ"}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-1.5 text-meta font-semibold whitespace-nowrap text-text">
                      {worker?.name ?? "Valdir J."}
                      {isValdir && (
                        <span className="rounded-full bg-hireup/20 px-1.5 text-[10px] leading-[16px] font-medium">
                          Open for work
                        </span>
                      )}
                    </span>
                    <span className="block truncate text-[11px] text-muted">
                      {worker?.meta ?? "3km away · replies in a day"}
                    </span>
                  </span>
                  <span
                    className={`shrink-0 rounded-md border px-2 text-[11px] leading-[20px] transition-colors duration-200 ${
                      isValdir && messaged
                        ? "border-hireup bg-hireup text-on-hireup"
                        : "border-border text-text"
                    }`}
                  >
                    {isValdir && messaged ? "Sent" : "Message"}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* The bag signifier beside the avatar: crossed out while not open for work,
   checked and in the hireup once open. */
function HireupBadge({ open }: { open: boolean }) {
  return (
    <span
      className={`mr-0.5 flex size-6 items-center justify-center rounded-full transition-colors duration-300 ${
        open ? "bg-hireup/20" : "bg-panel-2"
      }`}
    >
      <svg viewBox="0 0 14 14" width="13" height="13" fill="none">
        <rect
          x="2"
          y="4"
          width="10"
          height="8"
          rx="1.5"
          stroke={open ? "var(--hireup)" : "var(--muted)"}
          strokeWidth="1.4"
        />
        <path
          d="M5 4V3a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v1"
          stroke={open ? "var(--hireup)" : "var(--muted)"}
          strokeWidth="1.4"
        />
        {open ? (
          <path
            d="M5 8l1.4 1.4L9 6.8"
            stroke="var(--hireup)"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ) : (
          <path
            d="M5.5 6.5l3 3M8.5 6.5l-3 3"
            stroke="var(--muted)"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        )}
      </svg>
    </span>
  );
}
