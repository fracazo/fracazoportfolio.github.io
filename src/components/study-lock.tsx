"use client";

import dynamic from "next/dynamic";
import {
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
  type ComponentType,
  type FormEvent,
} from "react";
import {
  studyPasswordHash,
  studyPasswordSalt,
} from "@/content/locked-studies";
import { PixelFace, type Mood } from "./pixel-face";
import { TextLink } from "./text-link";

/** Holds the page's height. The page change waits for it to go. */
const Pending = () => <div className="study-lock-pending" data-study-loading />;

/** The locked studies themselves, loaded only once unlocked. */
const locked: Record<string, { title: string; Content: ComponentType }> = {
  "/work/playhq-design-system": {
    title: "Product managers can now prototype in the real product",
    Content: dynamic(
      () =>
        import("@/components/case-studies/playhq-design-system").then(
          (m) => m.PlayhqDesignSystemContent,
        ),
      { loading: Pending },
    ),
  },
};

/* ---- Unlock state, shared by every lock on the page and across tabs ---- */

const STORAGE_KEY = "study-unlock";
const CHANGE_EVENT = "study-unlock-change";
/** Fallback when storage is blocked (private mode, blocked site data). */
let unlockedInMemory = false;

function readUnlocked(): boolean {
  if (unlockedInMemory) return true;
  try {
    return localStorage.getItem(STORAGE_KEY) === studyPasswordHash;
  } catch {
    return false;
  }
}

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

function markUnlocked() {
  unlockedInMemory = true;
  try {
    localStorage.setItem(STORAGE_KEY, studyPasswordHash);
  } catch {
    /* Remembered for this page view only. */
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

async function hash(password: string): Promise<string | null> {
  if (!globalThis.crypto?.subtle) return null;
  const bytes = new TextEncoder().encode(studyPasswordSalt + password);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest), (b) =>
    b.toString(16).padStart(2, "0"),
  ).join("");
}

/**
 * Password gate for a case study (see content/locked-studies.ts).
 *
 * The study loads only after the password is right, so its text is never in
 * the page's HTML.
 *
 * Nothing renders until the browser has said whether this visitor already
 * unlocked, so a returning reader never sees the lock flash before the study.
 */
export function StudyLock({ route }: { route: string }) {
  const unlocked = useSyncExternalStore(subscribe, readUnlocked, () => null);
  const { title, Content } = locked[route];

  if (unlocked === null) return <Pending />;
  return unlocked ? <Content /> : <LockForm title={title} />;
}

/** How long the frown lasts before the face goes back to waiting. */
const FROWN_FOR = 1600;
/** Time for the smile to draw and be seen before the study takes over. */
const SMILE_FOR = 900;

function LockForm({ title }: { title: string }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [checking, setChecking] = useState(false);
  const [mood, setMood] = useState<Mood>("waiting");
  /* Counts wrong tries, so each one gets its own frown. */
  const [tries, setTries] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const id = useId();

  useEffect(() => {
    if (mood !== "no") return;
    const timer = setTimeout(() => setMood("waiting"), FROWN_FOR);
    return () => clearTimeout(timer);
  }, [mood, tries]);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!password || checking) return;
    setChecking(true);
    const digest = await hash(password);
    if (digest === studyPasswordHash) {
      /* Still "checking", so nothing can be sent again. The timer is not
         tied to this form: closing the sheet mid-smile still unlocks. */
      setError(null);
      setMood("yes");
      setTimeout(markUnlocked, SMILE_FOR);
      return;
    }
    setChecking(false);
    if (digest === null) {
      setError("This browser can’t check the password. Try another browser.");
      return;
    }
    setMood("no");
    setTries((n) => n + 1);
    setError("That password didn’t work. Check it and try again.");
    const input = inputRef.current;
    input?.select();
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      input?.animate(
        [0, -6, 5, -3, 2, 0].map((x) => ({ transform: `translateX(${x}px)` })),
        { duration: 320, easing: "ease-out" },
      );
    }
  };

  return (
    <section className="study-lock" aria-labelledby={`${id}-title`}>
      <PixelFace key={tries} mood={mood} />
      <h1 id={`${id}-title`} className="cs-title">
        {title}
      </h1>
      <p className="cs-subtitle">Password protected</p>
      <p className="study-lock-text">
        This work isn’t public yet. Message me on{" "}
        <TextLink href="https://www.linkedin.com/in/fracazo">LinkedIn</TextLink>{" "}
        or by <TextLink href="mailto:fracazo@duck.com">email</TextLink> and
        I’ll send you the password.
      </p>
      <form className="study-lock-form" onSubmit={submit} noValidate>
        <label htmlFor={`${id}-input`} className="sr-only">
          Password
        </label>
        <div className="study-lock-field">
          <input
            ref={inputRef}
            id={`${id}-input`}
            className="form-input"
            type="password"
            autoComplete="current-password"
            placeholder="Password"
            value={password}
            readOnly={mood === "yes"}
            onChange={(e) => {
              setPassword(e.target.value);
              if (error) setError(null);
              if (mood === "no") setMood("waiting");
            }}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? `${id}-error` : undefined}
          />
          <button type="submit" className="btn btn-primary" disabled={checking}>
            Unlock
          </button>
        </div>
        <p id={`${id}-error`} className="study-lock-status" aria-live="polite">
          {mood === "yes" ? "That’s it. Opening the case study." : error}
        </p>
      </form>
    </section>
  );
}
