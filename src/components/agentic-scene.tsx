import {
  cameraAt,
  SceneCamera,
  SceneCursor,
  type CameraKey,
  type CursorKey,
} from "./scene-cursor";

/**
 * Agentic design system, for the featured stage: someone asks for a change
 * in plain English, the AI builds it into the real product, and the Gaps
 * control shows the two places it could not build properly. Red is a part
 * the design system does not have; blue is information the product cannot
 * supply yet.
 *
 * Like the other hero scenes it is a plain function of the clock `t`
 * (milliseconds into the replay, or Infinity for the settled frame). The
 * product chrome is drawn in the site's neutral tokens so the only colour on
 * stage is the two boxes. Colours: `.agentic-scene` in globals.css.
 */

const W = 560;
const H = 350;

const PROMPT = "Show how full each grade is";
const TYPE_MS = 48;
const CUE = {
  type: 350,
  send: 350 + PROMPT.length * TYPE_MS + 450,
  card: 0,
  filled: 0,
  bar: 0,
  waitlist: 0,
  promptOut: 0,
  gaps: 0,
};
CUE.card = CUE.send + 250;
CUE.filled = CUE.card + 250;
CUE.bar = CUE.card + 450;
CUE.waitlist = CUE.card + 700;
CUE.promptOut = CUE.card + 1100;
const GAPS_PRESS = CUE.promptOut + 1300;
CUE.gaps = GAPS_PRESS + 120;

export const AGENTIC_LOOP_MS = CUE.gaps + 4300;

/* Scene points the pointer visits. The card sits 16px in from the stage. */
const SEND = { x: 470, y: 303 };
const GAPS = { x: 497, y: 30 };

/* Close on the prompt while it is typed, back for the build, in on the two
   boxes once they show, then back to the whole screen. Pinned to the
   card's bottom right, then its top right, so the card keeps its margin on
   the side the camera looks at. */
const CAMERA: CameraKey[] = [
  { at: 0, ms: 0, x: 544, y: 334, zoom: 1.4 },
  { at: CUE.send + 100, ms: 900, x: 544, y: 334, zoom: 1 },
  { at: CUE.gaps + 250, ms: 900, x: 544, y: 16, zoom: 1.34 },
  { at: CUE.gaps + 2700, ms: 900, x: 544, y: 16, zoom: 1 },
];
const CURSOR: CursorKey[] = [
  { at: 0, ms: 0, x: 420, y: 232 },
  { at: CUE.send - 700, ms: 600, ...SEND, hand: true },
  { at: CUE.promptOut + 300, ms: 850, ...GAPS, hand: true },
  { at: CUE.gaps + 350, ms: 800, x: 306, y: 168 },
];

const NAV = ["Home", "Competitions", "Participants", "Game day", "Reports"];
const GRADES = [
  { name: "Monday Under 12 Boys", teams: "8 teams", visible: true },
  { name: "Tuesday Under 14 Girls", teams: "6 teams", visible: true },
  { name: "Thursday Senior Mens", teams: "10 teams", visible: false },
];

function typed(t: number, start: number, text: string, charMs: number) {
  return text.slice(
    0,
    Math.max(0, Math.min(text.length, Math.floor((t - start) / charMs))),
  );
}

function reveal(t: number, at: number, from = "translateY(5px)") {
  const shown = t >= at;
  return {
    opacity: shown ? 1 : 0,
    transform: shown ? "none" : from,
    transition: "opacity 250ms ease, transform 250ms ease",
  };
}

export function AgenticHeroScene({ t }: { t: number }) {
  const camera = cameraAt(t, CAMERA, W, H);
  return (
    <div className="agentic-scene absolute inset-0">
      <SceneCamera camera={camera} w={W} h={H}>
        <Product t={t} />
      </SceneCamera>
      <SceneCursor
        t={t}
        keys={CURSOR}
        presses={[CUE.send, GAPS_PRESS]}
        camera={camera}
        color="var(--accent)"
      />
    </div>
  );
}

function Product({ t }: { t: number }) {
  const built = t >= CUE.card;
  const gaps = t >= CUE.gaps;
  const sending = t >= CUE.send && t < CUE.promptOut;
  const promptShown = t < CUE.promptOut;
  const text = typed(t, CUE.type, PROMPT, TYPE_MS);
  const typing = t >= CUE.type && t < CUE.send;

  return (
    <div className="vignette-card hero-pinned absolute inset-4 overflow-hidden bg-surface">
      {/* The prototype bar: the same on every prototype, never drawn by
          the AI. */}
      <div className="flex h-7 items-center gap-2 bg-panel-2 px-3 text-[11px] leading-none">
        <span className="font-semibold text-text">Prototype</span>
        <span className="text-muted">Mock data. Not the product.</span>
        <span className="ml-auto flex items-center gap-1 rounded-md border border-border px-1.5 py-[3px] text-text-body">
          Role
          <span className="font-semibold text-text">Admin</span>
        </span>
        <span
          className="flex items-center gap-1 rounded-md border px-1.5 py-[3px] font-semibold"
          style={{
            borderColor: gaps ? "var(--text)" : "var(--border)",
            background: gaps ? "var(--text)" : "transparent",
            color: gaps ? "var(--surface)" : "var(--text)",
            transition:
              "background-color 200ms ease, color 200ms ease, border-color 200ms ease",
          }}
        >
          <span className="size-[9px] rounded-[2px] border border-dashed border-current" />
          Gaps
          <span
            className="tabular-nums"
            style={{ opacity: built ? 1 : 0.45, transition: "opacity 200ms ease" }}
          >
            {built ? 2 : 0}
          </span>
        </span>
      </div>

      <div className="absolute inset-x-0 top-7 bottom-0 flex">
        {/* The product's own navigation. */}
        <div className="w-[104px] shrink-0 border-r border-border px-2.5 pt-3">
          <span className="mb-2.5 block h-[7px] w-[46px] rounded-full bg-text" />
          {NAV.map((item, i) => (
            <span
              key={item}
              className={`relative block rounded-md px-1.5 py-[5px] text-[11px] leading-none ${
                i === 1 ? "bg-panel-2 font-semibold text-text" : "text-muted"
              }`}
            >
              {item}
            </span>
          ))}
        </div>

        <div className="min-w-0 flex-1 px-3.5 pt-3">
          <div className="flex items-center justify-between">
            <span className="text-[11px] leading-none text-muted">
              Competitions /{" "}
              <span className="font-semibold text-text">Summer 2026</span>
            </span>
            <span className="rounded-md bg-text px-2 py-[5px] text-[10px] leading-none font-semibold text-surface">
              Add grade
            </span>
          </div>

          {/* What the AI adds: it opens above the table and the table
              moves down, as a real part would. */}
          <div
            className="overflow-hidden"
            style={{
              height: built ? 92 : 0,
              transition: "height 420ms cubic-bezier(0.2, 0.8, 0.2, 1)",
            }}
          >
            <div className="mt-2.5 grid h-[78px] grid-cols-[1.45fr_1fr] gap-2.5 rounded-lg border border-border p-2.5">
              <Gap kind="red" label="Not in the design system" on={gaps}>
                <div style={reveal(t, CUE.filled)}>
                  <span className="block text-[10px] leading-none text-muted">
                    Places filled
                  </span>
                  <span className="mt-1.5 block text-subhead-sm leading-none font-semibold text-text tabular-nums">
                    64 of 80
                  </span>
                  <span className="mt-2 block h-[6px] overflow-hidden rounded-full bg-panel-2">
                    <span
                      className="block h-full rounded-full bg-text"
                      style={{
                        width: t >= CUE.bar ? "80%" : "0%",
                        transition: "width 700ms cubic-bezier(0.2, 0.8, 0.2, 1)",
                      }}
                    />
                  </span>
                </div>
              </Gap>
              <Gap kind="blue" label="Needs back-end data" on={gaps}>
                <div style={reveal(t, CUE.waitlist)}>
                  <span className="block text-[10px] leading-none text-muted">
                    On the waitlist
                  </span>
                  <span className="mt-1.5 block text-subhead-sm leading-none font-semibold text-text tabular-nums">
                    12
                  </span>
                  <span className="mt-2 block text-[10px] leading-none text-muted">
                    players
                  </span>
                </div>
              </Gap>
            </div>
          </div>

          <div className="mt-2.5">
            {GRADES.map((grade) => (
              <div
                key={grade.name}
                className="grid h-[30px] grid-cols-[1fr_62px_58px] items-center border-t border-border text-[11px] leading-none"
              >
                <span className="truncate font-semibold text-text">
                  {grade.name}
                </span>
                <span className="text-muted">{grade.teams}</span>
                <span
                  className={`justify-self-start rounded-full px-1.5 py-[3px] text-[10px] ${
                    grade.visible
                      ? "bg-accent/20 text-text"
                      : "bg-panel-2 text-muted"
                  }`}
                >
                  {grade.visible ? "Visible" : "Hidden"}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* The ask, in plain English. It leaves once the screen is built. */}
      <div
        className="absolute bottom-3.5 left-[166px] flex h-[34px] w-[306px] items-center gap-2 rounded-[10px] border border-accent bg-surface pr-1.5 pl-3 shadow-[0_6px_20px_rgb(0_0_0/0.22)]"
        style={{
          opacity: promptShown ? 1 : 0,
          transform: promptShown ? "none" : "translateY(10px)",
          transition: "opacity 300ms ease, transform 300ms ease",
        }}
      >
        <span className="text-[12px] leading-none whitespace-nowrap text-text">
          {text}
          {typing && (
            <span className="ml-px inline-block h-[12px] w-px translate-y-[2px] bg-accent" />
          )}
          {!text && !typing && (
            <span className="text-muted">Describe a change</span>
          )}
        </span>
        <span className="ml-auto flex size-[22px] shrink-0 items-center justify-center rounded-md bg-accent">
          {sending ? (
            <span className="size-2.5 animate-spin rounded-full border-2 border-[var(--background)]/30 border-t-[var(--background)]" />
          ) : (
            <svg viewBox="0 0 12 12" width="11" height="11" fill="none">
              <path
                d="M6 9.5v-7M3 5.2l3-3 3 3"
                stroke="var(--background)"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )}
        </span>
      </div>
    </div>
  );
}

/**
 * A gap box, as the prototype draws one: a dashed outline around the
 * smallest thing that shows the gap, with its reason on a tag. Off, it takes
 * the same room and draws nothing, so the screen never jumps.
 */
function Gap({
  kind,
  label,
  on,
  children,
}: {
  kind: "red" | "blue";
  label: string;
  on: boolean;
  children: React.ReactNode;
}) {
  const color = kind === "red" ? "var(--ag-red)" : "var(--ag-blue)";
  return (
    <div
      className="relative rounded-md border-[1.5px] border-dashed px-2 py-1.5"
      style={{
        borderColor: on ? color : "transparent",
        background: on
          ? `color-mix(in oklab, ${color} 9%, transparent)`
          : "transparent",
        transition: "border-color 250ms ease, background-color 250ms ease",
      }}
    >
      <span
        className="absolute -top-[7px] left-1.5 rounded-[3px] px-1 py-[2px] text-[7.5px] leading-none font-bold tracking-[0.04em] whitespace-nowrap uppercase"
        style={{
          background: color,
          color: "var(--ag-on)",
          opacity: on ? 1 : 0,
          transform: on ? "none" : "translateY(3px)",
          transition: "opacity 250ms ease, transform 250ms ease",
        }}
      >
        {label}
      </span>
      {children}
    </div>
  );
}
