"use client";

import { useEffect } from "react";

/* Arriving from another page with a #entry (a case study's More work) lands
   at the top: the router does not scroll to the hash after a page change.
   Jump there once it is done, and mark the entry by class, because :target
   does not update on a router navigation either. */
export function LandOnEntry() {
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    const entry = id ? document.getElementById(id) : null;
    if (!entry) return;
    const jump = () => {
      entry.scrollIntoView({ block: "start", behavior: "instant" });
      entry.dataset.arrived = "";
    };
    const timer = window.setTimeout(jump, 50);
    // On a fresh load something resets the scroll after the first jump.
    const retry = window.setTimeout(() => {
      if (Math.abs(entry.getBoundingClientRect().top) > 120) jump();
    }, 450);
    return () => {
      clearTimeout(timer);
      clearTimeout(retry);
    };
  }, []);
  return null;
}
