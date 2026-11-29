"use client";

import { useEffect, useRef } from "react";

/** The phone the embedded page is laid out for. */
const WIDTH = 375;
const HEIGHT = 720;

/**
 * A live page shown as a phone screen inside a case study.
 *
 * The page always lays out at a real phone width and is scaled down when the
 * column is narrower, so it never renders at a width no phone has. Until it
 * paints, the frame shows a quiet label on the panel colour: the iframe sits
 * on top of it and covers it once loaded, so no load event is needed.
 */
export function LivePlanEmbed({ src, title }: { src: string; title: string }) {
  const frame = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = frame.current;
    if (!el) return;
    const fit = () =>
      el.style.setProperty("--embed-scale", String(Math.min(1, el.clientWidth / WIDTH)));
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="live-embed" ref={frame} style={{ aspectRatio: `${WIDTH} / ${HEIGHT}`, maxWidth: WIDTH }}>
      <p className="live-embed-status" aria-hidden="true">Loading the live plan</p>
      <iframe src={src} title={title} loading="lazy" width={WIDTH} height={HEIGHT} />
    </div>
  );
}
