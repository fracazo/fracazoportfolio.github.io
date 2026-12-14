import type { ReactNode } from "react";

/**
 * The PlayHQ study's two diagrams, drawn in the site's own tokens so they
 * read at page width, in both themes, on a phone. Their content follows the
 * team's FigJam boards (19 Nov 2026), with no names, file names or private
 * component names. Styles: `.pds-*` in globals.css.
 */

function Node({
  title,
  text,
  accent = false,
}: {
  title: string;
  text: string;
  accent?: boolean;
}) {
  return (
    <div className="pds-node" data-accent={accent || undefined}>
      <b>{title}</b>
      <span>{text}</span>
    </div>
  );
}

/**
 * The system end to end: two sources feed one rebuild, which produces every
 * view; on every build the agent reads those views and the guardrails check
 * its work. Wide, an elbow carries the views back under the rebuild to the
 * agent; narrow, everything stacks.
 */
export function SourceViewsDiagram() {
  return (
    <figure
      className="pds pds-views"
      aria-label="Diagram: two sources, the code and a short spec, feed one rebuild that a person runs when a designer approves a change. The rebuild produces three views: design docs in each product, the prototype plugin, and the design system guide. On every build, the AI coding agent reads those views and builds with the real parts, and the guardrails check its work: a red box for a missing part, a blue box for missing data, and a check that stops red boxes from going any further."
    >
      <div className="pds-views-grid">
        <p className="pds-label pds-label-in">Two sources</p>
        <p className="pds-label pds-label-out">Every view, generated</p>

        <div className="pds-stack pds-in">
          <Node title="Code" text="What a part is" />
          <Node title="Spec" text="How to use it, and what never to do" />
        </div>

        <div className="pds-join pds-join-in" aria-hidden="true">
          <span className="pds-tip" />
        </div>

        <div className="pds-mid">
          <Node
            accent
            title="Rebuild"
            text="Run when a designer approves a change"
          />
        </div>

        <div className="pds-join pds-join-out" aria-hidden="true">
          <span className="pds-tip" />
          <span className="pds-tip" />
          <span className="pds-tip" />
        </div>

        <div className="pds-stack pds-out">
          <Node title="Design docs in each product" text="For AI coding agents" />
          <Node title="Prototype plugin" text="For anyone building" />
          <Node title="Design system guide" text="For engineers and PMs" />
        </div>
      </div>

      <div className="pds-run">
        <div className="pds-elbow" aria-hidden="true">
          <span className="pds-elbow-to">
            <span className="pds-tip" />
          </span>
          <span className="pds-elbow-mid" />
          <span className="pds-elbow-from" />
        </div>
        <div className="pds-join pds-join-down" aria-hidden="true">
          <span className="pds-tip" />
        </div>
        <p className="pds-label pds-label-run">Every build</p>
        <div className="pds-agent">
          <Node title="AI coding agent" text="Reads the docs, builds with the real parts" />
        </div>
        <div className="pds-join pds-join-run" aria-hidden="true">
          <span className="pds-tip" />
        </div>
        <div className="pds-guard">
          <Node
            title="Guardrails"
            text="A red box for a missing part, a blue box for missing data, and a check that stops red boxes"
          />
        </div>
      </div>
    </figure>
  );
}

const STEPS = [
  { title: "Describe", text: "Anyone, in plain English" },
  { title: "Build", text: "The agent starts from existing parts" },
  { title: "Self-check", text: "Rules, accessibility, every width" },
  { title: "Review", text: "Someone else looks it over" },
  { title: "Share", text: "A private link anyone can open" },
];

/** One lane for everyone, and what happens when the library lacks a part. */
export function RedBoxFlowDiagram() {
  return (
    <figure
      className="pds pds-flow"
      aria-label="Diagram: five steps, describe, build, self-check, review and share. When the build needs a part the library lacks, the part is drawn in a red box, and an automatic check stops any change while a box remains, until a designer either adds the part to the library or points to an existing one."
    >
      <ol className="pds-steps" role="list">
        {STEPS.map((step, i) => (
          <li key={step.title} className="pds-node">
            <span className="pds-num">{i + 1}</span>
            <b>{step.title}</b>
            <span>{step.text}</span>
          </li>
        ))}
      </ol>

      <div className="pds-branch">
        <p className="pds-label">When the library lacks a part</p>
        <div className="pds-branch-grid">
          <div className="pds-redbox" aria-hidden="true">
            <span className="pds-redbox-tag">Not in the design system</span>
            <span className="pds-bar" style={{ width: "62%" }} />
            <span className="pds-bar" style={{ width: "84%" }} />
            <span className="pds-bar" style={{ width: "46%" }} />
          </div>
          <div className="pds-branch-text">
            <b>The part is drawn in a red box.</b>
            <span>
              It stays visible in the prototype, and an automatic check stops any
              change while a box remains.
            </span>
          </div>
          <ul className="pds-outcomes" role="list">
            <li>
              <b>The designer adds the part.</b>
              <span>The box comes off.</span>
            </li>
            <li>
              <b>The designer points to an existing part.</b>
              <span>The agent rebuilds with it.</span>
            </li>
          </ul>
        </div>
      </div>
    </figure>
  );
}

/* Line glyphs for the two boxes below, drawn on Lucide's 24 grid like the
   site's own icons. */
const GLYPHS = {
  folder: (
    <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
  ),
  doc: (
    <>
      <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
      <path d="M14 2v4a2 2 0 0 0 2 2h4M10 9H8M16 13H8M16 17H8" />
    </>
  ),
  code: (
    <path d="M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1M16 21h1a2 2 0 0 0 2-2v-5c0-1.1.9-2 2-2a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1" />
  ),
  parts: (
    <>
      <path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z" />
      <path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65M22 17.65l-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65" />
    </>
  ),
  send: <path d="M12 19V5M5 12l7-7 7 7" />,
};

function Glyph({ name }: { name: keyof typeof GLYPHS }) {
  return (
    <svg
      className="pds-glyph"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {GLYPHS[name]}
    </svg>
  );
}

/** Where the AI was working, shown as a chip under a prompt. */
function PlaceChip({ place }: { place: string }) {
  return (
    <span className="pds-chip">
      <Glyph name="folder" />
      {place}
    </span>
  );
}

/**
 * What the AI had to work with: a folder and its contents, each with what
 * kind of thing it is. Plain names only, never real file names.
 */
export function FolderBox({
  place,
  items,
}: {
  place: string;
  items: { name: string; kind: string; glyph: "doc" | "code" | "parts" }[];
}) {
  return (
    <figure
      className="pds pds-folder"
      aria-label={`The ${place} folder: ${items
        .map((item) => `${item.name} (${item.kind.toLowerCase()})`)
        .join(", ")}.`}
    >
      <div className="pds-folder-head" aria-hidden="true">
        <Glyph name="folder" />
        {place}
      </div>
      <ul className="pds-folder-list" role="list" aria-hidden="true">
        {items.map((item) => (
          <li key={item.name}>
            <Glyph name={item.glyph} />
            <b>{item.name}</b>
            <span>{item.kind}</span>
          </li>
        ))}
      </ul>
    </figure>
  );
}

/** What someone typed to the AI, in their own words, and where. */
export function PromptBox({
  place,
  children,
}: {
  place: string;
  children: ReactNode;
}) {
  return (
    <figure className="pds pds-ask" aria-label={`Typed to the AI, in ${place}`}>
      <blockquote className="pds-ask-text">{children}</blockquote>
      <figcaption className="pds-ask-foot">
        <PlaceChip place={place} />
        <span className="pds-ask-send" aria-hidden="true">
          <Glyph name="send" />
        </span>
      </figcaption>
    </figure>
  );
}

function Bars({ widths }: { widths: string[] }) {
  return (
    <>
      {widths.map((width, i) => (
        <span key={i} className="pds-bar" style={{ width }} />
      ))}
    </>
  );
}

const ANATOMY = [
  {
    title: "The frame",
    text: "Drawn by the design system, never by the agent. One switch per state, and every state has its own link.",
  },
  {
    title: "Real components",
    text: "The product\u2019s own page and parts, on mock data through the real queries.",
  },
  {
    title: "Red box",
    text: "A part the library lacks. A designer decides, so it holds the work.",
  },
  {
    title: "Blue box",
    text: "Data the back end lacks. It is work to assign, so review can go on while the field is built.",
  },
];

/** What a prototype is made of: the frame, real parts, and the two boxes. */
export function PrototypeAnatomyDiagram() {
  return (
    <figure
      className="pds pds-anatomy"
      aria-label="Diagram of a prototype. A grey frame along the top holds the switches. Inside it is the product's real page built from its own components, with one part outlined in red because the library lacks it, and one field outlined in blue because the back end lacks the data."
    >
      <div className="pds-proto" aria-hidden="true">
        <div className="pds-chrome">
          <span className="pds-mark">1</span>
          <b>Prototype</b>
          <span className="pds-chrome-note">Mock data. Not the product.</span>
          <span className="pds-chrome-controls">
            <span className="pds-seg">
              <span data-on>New</span>
              <span>Old</span>
            </span>
            <span className="pds-select">Role</span>
            <span className="pds-select">State</span>
          </span>
        </div>
        <div className="pds-app">
          <div className="pds-side">
            <Bars widths={["58%", "74%", "66%", "80%", "52%", "70%"]} />
          </div>
          <div className="pds-main">
            <div className="pds-card">
              <span className="pds-mark">2</span>
              <Bars widths={["38%", "86%", "72%"]} />
              <span className="pds-pill" />
            </div>
            <div className="pds-gap" data-kind="red">
              <span className="pds-mark">3</span>
              <span className="pds-gap-tag">Not in the design system</span>
              <span className="pds-gap-name">Progress bar</span>
              <span className="pds-progress" />
            </div>
            <div className="pds-card">
              <Bars widths={["44%", "90%", "64%", "78%"]} />
            </div>
            <div className="pds-gap" data-kind="blue">
              <span className="pds-mark">4</span>
              <span className="pds-gap-tag">Data gap</span>
              <span className="pds-gap-name">A field with no data yet</span>
              <Bars widths={["60%"]} />
            </div>
          </div>
        </div>
      </div>

      <ol className="pds-legend" role="list">
        {ANATOMY.map((item, i) => (
          <li key={item.title}>
            <span className="pds-mark">{i + 1}</span>
            <b>{item.title}</b>
            <span>{item.text}</span>
          </li>
        ))}
      </ol>
    </figure>
  );
}
