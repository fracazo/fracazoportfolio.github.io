"use client";

import { useEffect, useRef } from "react";

/** Long enough for the page change to finish on the poster. */
export const START_AFTER = 1200;

/**
 * The film that opens a study which grows into place (study-travel.tsx). It
 * holds its poster until the page has settled, so the picture never changes
 * while it is moving. The size reserves its shape before it loads.
 */
export function OpeningVideo({
  src,
  poster,
  width,
  height,
  label,
}: {
  src: string;
  poster: string;
  width: number;
  height: number;
  label: string;
}) {
  const video = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const timer = setTimeout(() => {
      // Refused in some power-saving modes: the poster stays.
      video.current?.play().catch(() => {});
    }, START_AFTER);
    return () => clearTimeout(timer);
  }, []);
  return (
    <video
      ref={video}
      muted
      loop
      playsInline
      preload="metadata"
      poster={poster}
      width={width}
      height={height}
      aria-label={label}
      style={{ aspectRatio: `${width} / ${height}`, objectFit: "cover" }}
    >
      <source src={src} type="video/mp4" />
    </video>
  );
}
