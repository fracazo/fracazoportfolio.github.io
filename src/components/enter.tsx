"use client";

import { useLayoutEffect } from "react";

/** Long enough for the last section to land. Matches the delays in globals.css. */
const ENTER_MS = 2000;

let timer: ReturnType<typeof setTimeout> | undefined;
/** The first page is on the script in layout.tsx, which leaves its timer here. */
let first = true;
declare global {
  interface Window {
    __intro?: ReturnType<typeof setTimeout>;
  }
}
/** When the reader last moved through history. */
let popped = -Infinity;
if (typeof window !== "undefined") {
  addEventListener("popstate", () => (popped = performance.now()), {
    capture: true,
  });
}

/**
 * Lets a page's first sections arrive one after another ([data-enter] in
 * globals.css) when the reader moves forward to it. A full load gets the same
 * from the script in layout.tsx, before first paint. Going back plays nothing:
 * the reader returns to a page they had already opened.
 */
export function Enter() {
  useLayoutEffect(() => {
    if (first) {
      first = false;
      return;
    }
    const root = document.documentElement;
    if (root.dataset.travel === "back" || performance.now() - popped < 1500) return;
    clearTimeout(window.__intro);
    clearTimeout(timer);
    root.classList.add("intro");
    // Its picture is growing into place, so it has to stay solid.
    root.toggleAttribute("data-picture-grows", root.dataset.travel === "in");
    timer = setTimeout(() => {
      root.classList.remove("intro");
      root.removeAttribute("data-picture-grows");
      timer = undefined;
    }, ENTER_MS);
  }, []);
  return null;
}
