"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { studyPages } from "./panel-registry";

/**
 * Opening a case study as a page, and going back. The project's picture grows
 * from its place in the list into the picture that opens the study while the
 * rest crossfades, and going back plays it in reverse, to the same spot.
 *
 * It drives the browser's own view transition rather than React's
 * <ViewTransition>, for two reasons: React skips the animation for anything
 * that goes back through history, and it would snapshot the page as one tall
 * element, which slides when the two pages are scrolled to different places.
 * Here the screen crossfades and only the picture moves. Motion in
 * globals.css, under [data-travel].
 */

type Origin = { path: string; y: number };
type Go = () => void;

/** Longest the screen may hold still for the next page before it just swaps. */
const PATIENCE = 800;
/** Longest to keep listening for it after that. */
const SLOW = 10_000;

const pause = (ms: number) => new Promise((done) => setTimeout(done, ms));

/** The study the page on screen is, if it is one. */
const studyHere = () =>
  document.querySelector<HTMLElement>("[data-study]")?.dataset.study ?? null;

/** The route without its hash, query or closing slash. */
const routeOf = (href: string) => href.replace(/[?#].*$/, "").replace(/\/+$/, "");

/** Whether the page at `href` has replaced the one the reader left. */
function at(href: string) {
  const route = routeOf(href);
  return (
    studyHere() === (route in studyPages ? route : null) &&
    !document.querySelector("[data-study-loading]")
  );
}

/** The study's picture on this page, if any of it is on screen: the one that
    opens the story on its own page, the one that stands for it elsewhere. */
function pictureOf(study: string) {
  const el =
    studyHere() === study
      ? (document.querySelector<HTMLElement>(".cs-hero .film-frame") ??
        document.querySelector<HTMLElement>(".cs-hero"))
      : document.querySelector<HTMLElement>(`[data-study-picture="${study}"]`);
  if (!el) return null;
  const { top, bottom } = el.getBoundingClientRect();
  return bottom > 0 && top < window.innerHeight ? el : null;
}

/** Holds for the picture's file, so it never grows into an empty frame. */
async function drawn(picture: HTMLElement) {
  const img = picture.querySelector("img");
  await Promise.race([img ? img.decode().catch(() => {}) : pause(30), pause(400)]);
}

/** The page change under way; a second one cuts it short and takes over. */
let latest: ViewTransition | undefined;

async function until(ready: () => boolean, patience = PATIENCE) {
  // Timers, not frames: the browser draws no frames while it holds the screen.
  for (const end = Date.now() + patience; !ready() && Date.now() < end; ) {
    await pause(10);
  }
  return ready();
}

/**
 * Runs `go`, waits for the page it leads to, then plays the change. `settle`
 * runs once that page is there, before it is shown.
 */
function travel(
  way: "in" | "back",
  study: string,
  go: Go,
  arrived: () => boolean,
  settle?: Go,
) {
  const finish = async () => {
    go();
    const there = await until(arrived);
    if (there) settle?.();
    // Slow to load: the screen stops waiting, but the way back is still kept.
    else if (settle) void until(arrived, SLOW).then((late) => late && settle());
    return there;
  };
  if (!document.startViewTransition) {
    void finish();
    return;
  }
  const root = document.documentElement;
  // Left over from a change this one cuts short.
  document
    .querySelectorAll<HTMLElement>('[style*="study-picture"]')
    .forEach((el) => (el.style.viewTransitionName = ""));
  const from = pictureOf(study);
  let to: HTMLElement | null = null;
  root.dataset.travel = way;
  if (from) from.style.viewTransitionName = "study-picture";

  const transition = document.startViewTransition(async () => {
    const there = await finish();
    if (from) from.style.viewTransitionName = "";
    to = there && from ? pictureOf(study) : null;
    if (to) {
      await drawn(to);
      to.style.viewTransitionName = "study-picture";
    }
  });
  // Skipped (a hidden tab, a second click): the page has changed all the same.
  latest = transition;
  transition.ready.catch(() => {});
  transition.finished
    .catch(() => {})
    .finally(() => {
      // The next change may already be using the same picture.
      if (latest !== transition) return;
      if (from) from.style.viewTransitionName = "";
      if (to) to.style.viewTransitionName = "";
      delete root.dataset.travel;
    });
}

/** Loads the opening picture ahead of the click, so it is there to grow into. */
export function warmStudy(study: string) {
  const { poster } = studyPages[study];
  if (poster) new Image().src = poster;
}

export function openStudy(study: string, push: Go) {
  const { pathname, search } = window.location;
  const origin: Origin = { path: pathname + search, y: window.scrollY };
  travel("in", study, push, () => at(study), () => {
    // Kept on the study's own history entry, so it survives a reload and
    // is still right after moving back and forward.
    window.history.replaceState({ ...window.history.state, origin }, "");
  });
}

/**
 * On a study page: any link to the page it was opened from goes back to it,
 * where the reader left it, and other links in the site crossfade.
 */
export function StudyTravel({ study }: { study: string }) {
  const router = useRouter();

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element).closest<HTMLAnchorElement>('a[href^="/"]');
      if (!link || link.target) return;
      e.preventDefault();

      const href = link.getAttribute("href")!;
      const origin: Origin | undefined = window.history.state?.origin;
      const isBack = link.classList.contains("back-pill");
      if (origin && (isBack || href === (routeOf(origin.path) || "/"))) {
        travel("back", study, () => window.history.back(), () => at(origin.path), () => {
          window.scrollTo({ top: origin.y, behavior: "instant" });
          document
            .querySelector<HTMLElement>(`main a[href="${study}"]`)
            ?.focus({ preventScroll: true });
        });
      } else if (href in studyPages) {
        openStudy(href, () => router.push(href));
      } else {
        travel("back", study, () => router.push(href), () => at(href));
      }
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, [router, study]);

  return <span data-study={study} hidden />;
}
