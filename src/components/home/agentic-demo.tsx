"use client";

import { useEffect, useRef, useState } from "react";
import s from "./home.module.css";

const views = [
  {
    label: "What the AI built",
    note: "It looks finished, but parts of it aren’t real.",
    src: "/images/home-agentic-built.png",
    alt: "Two dashboard cards built by the AI: 3 open registrations and 42 games this week. They look like the finished product.",
  },
  {
    label: "What it made up",
    note: "Red: a card that isn’t in the design system. Blue: a number the product doesn’t have yet.",
    src: "/images/home-agentic-flagged.png",
    alt: "The same cards in dashed red boxes labelled not in design system. The numbers inside sit in blue boxes labelled no backend field.",
  },
];

/** How long the finished look holds before the flags come in. */
const HOLD_MS = 1600;

/**
 * What an AI built, then the same screen with everything it made up boxed.
 * Once it is in view it switches by itself, one time, so the point lands
 * without a click. Picking a view first cancels that.
 */
export function AgenticDemo() {
  const [view, setView] = useState(0);
  const [said, setSaid] = useState("");
  const picked = useRef(false);
  const frame = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = frame.current;
    if (!el) return;
    let timer = 0;
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        seen.disconnect();
        const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
        timer = window.setTimeout(
          () => {
            if (!picked.current) setView(1);
          },
          still ? 0 : HOLD_MS,
        );
      },
      { threshold: 0.9 },
    );
    seen.observe(el);
    return () => {
      seen.disconnect();
      clearTimeout(timer);
    };
  }, []);

  return (
    <div>
      <div className={s.views} role="group" aria-label="Prototype view">
        {views.map(({ label, note }, i) => (
          <button
            key={label}
            type="button"
            aria-pressed={view === i}
            onClick={() => {
              picked.current = true;
              setView(i);
              setSaid(note);
            }}
          >
            {label}
          </button>
        ))}
      </div>
      <div
        ref={frame}
        className={s.screen}
        data-study-picture="/work/playhq-design-system"
      >
        {views.map(({ src, alt }, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={src}
            src={src}
            alt={alt}
            width={1107}
            height={444}
            aria-hidden={view !== i}
            data-shown={view === i || undefined}
          />
        ))}
      </div>
      <p className={s.hint}>{views[view].note}</p>
      <span className="sr-only" role="status">
        {said}
      </span>
    </div>
  );
}
