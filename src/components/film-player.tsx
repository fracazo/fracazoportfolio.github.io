"use client";

import {
  type CSSProperties,
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

/**
 * A short illustrated film: a scene drawn on a fixed 1920 × 1080 stage,
 * scaled to the frame's width, and played from a clock the reader can scrub.
 * Every frame is a plain function of the time `t`, so scrubbing, pausing and
 * replaying all land on exactly the same picture.
 *
 * It plays once, on its own, the first time most of it is on screen, and
 * pauses while scrolled away. With reduced motion it waits on its poster
 * frame until the reader presses play. The stage is decoration for sighted
 * readers; `description` says what happens, for everyone else.
 * Styles: `.film-*` in globals.css.
 */

export type FilmChapter = { at: number; label: string };

export const FILM_W = 1920;
export const FILM_H = 1080;

const SPEEDS = [1, 1.5, 2];

function clock(ms: number) {
  const s = Math.max(0, Math.round(ms / 1000));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

function chapterAt(chapters: FilmChapter[], t: number) {
  let current = chapters[0];
  for (const chapter of chapters) if (t >= chapter.at) current = chapter;
  return current;
}

export function FilmPlayer({
  duration,
  chapters,
  poster,
  hold = 0,
  label,
  description,
  caption,
  render,
}: {
  duration: number;
  chapters: FilmChapter[];
  /** The frame shown before it plays, and with reduced motion. */
  poster: number;
  /** How long it waits on the poster before it plays by itself. */
  hold?: number;
  label: string;
  description: string;
  caption?: ReactNode;
  render: (t: number) => ReactNode;
}) {
  const frameRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [t, setT] = useState(poster);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [scale, setScale] = useState(0);
  const started = useRef(false);
  /* Paused by scrolling away, not by the reader: resume on return. */
  const parked = useRef(false);
  const tRef = useRef(t);
  tRef.current = t;

  /* Fit the stage to the frame's width. */
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const fit = () => setScale(stage.clientWidth / FILM_W);
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  /* The clock. */
  useEffect(() => {
    if (!playing) return;
    let last = performance.now();
    let frame = requestAnimationFrame(function tick(now) {
      const next = Math.min(duration, tRef.current + (now - last) * speed);
      last = now;
      setT(next);
      if (next >= duration) {
        setPlaying(false);
        return;
      }
      frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [playing, speed, duration]);

  /* Play once on first sight; pause off screen, resume on return. */
  useEffect(() => {
    const frame = frameRef.current;
    if (!frame || typeof IntersectionObserver === "undefined") return;
    let timer = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!started.current) {
            started.current = true;
            if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
              return;
            timer = window.setTimeout(() => {
              // The reader got there first.
              if (tRef.current !== poster) return;
              setT(0);
              setPlaying(true);
            }, hold);
          } else if (parked.current) {
            parked.current = false;
            setPlaying(true);
          }
        } else {
          clearTimeout(timer);
          if (tRef.current === poster) started.current = false;
          setPlaying((was) => {
            if (was) parked.current = true;
            return false;
          });
        }
      },
      { threshold: 0.6 },
    );
    observer.observe(frame);
    return () => {
      observer.disconnect();
      clearTimeout(timer);
    };
  }, [hold, poster]);

  const ended = t >= duration;
  const toggle = useCallback(() => {
    started.current = true;
    parked.current = false;
    if (playing) {
      setPlaying(false);
      return;
    }
    if (tRef.current >= duration) setT(0);
    setPlaying(true);
  }, [playing, duration]);

  const chapter = chapterAt(chapters, t);
  const progress = (t / duration) * 100;

  return (
    <figure className="film" aria-label={label}>
      <div className="film-frame" ref={frameRef}>
        <div className="film-stage" ref={stageRef}>
          <p className="film-description">{description}</p>
          <div
            className="film-canvas"
            aria-hidden="true"
            inert
            style={{
              width: FILM_W,
              height: FILM_H,
              transform: `scale(${scale})`,
              visibility: scale ? "visible" : "hidden",
            }}
          >
            {render(t)}
          </div>
        </div>
        <div className="film-controls">
          <button
            type="button"
            className="film-button film-play"
            onClick={toggle}
            aria-label={playing ? "Pause film" : ended ? "Replay film" : "Play film"}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              {playing ? (
                <path d="M8 5.5v13M16 5.5v13" />
              ) : ended ? (
                <path d="M3.5 12a8.5 8.5 0 1 0 2.6-6.1M3.5 4.5v4h4" />
              ) : (
                <path d="M7.5 5.2v13.6a.8.8 0 0 0 1.2.7l11-6.8a.8.8 0 0 0 0-1.4l-11-6.8a.8.8 0 0 0-1.2.7z" />
              )}
            </svg>
          </button>
          <div className="film-track" style={{ "--film-p": `${progress}%` } as CSSProperties}>
            <input
              type="range"
              className="film-seek"
              min={0}
              max={duration}
              step={100}
              value={Math.round(t)}
              aria-label="Seek"
              aria-valuetext={`${chapter.label}, ${clock(t)}`}
              onChange={(event) => {
                started.current = true;
                setT(Number(event.currentTarget.value));
              }}
            />
            {/* Chapter marks cut into the track; one steps aside while
                the thumb passes over it. */}
            {chapters.slice(1).map((c) => {
              const at = (c.at / duration) * 100;
              return (
                <span
                  key={c.at}
                  className="film-tick"
                  style={{
                    left: `${at}%`,
                    opacity: Math.abs(at - progress) < 1.6 ? 0 : 1,
                  }}
                  aria-hidden="true"
                />
              );
            })}
          </div>
          <span className="film-chapter" aria-hidden="true">
            {chapter.label}
          </span>
          <span className="film-time" aria-hidden="true">
            {clock(t)} / {clock(duration)}
          </span>
          <button
            type="button"
            className="film-button film-speed"
            onClick={() =>
              setSpeed((s) => SPEEDS[(SPEEDS.indexOf(s) + 1) % SPEEDS.length])
            }
            aria-label={`Playback speed ${speed} times`}
          >
            {speed}×
          </button>
        </div>
      </div>
      {caption && <figcaption className="img-caption">{caption}</figcaption>}
    </figure>
  );
}
