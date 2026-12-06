"use client";

import {
  useId,
  useRef,
  useState,
  useSyncExternalStore,
  type FormEvent,
  type ReactNode,
} from "react";
import {
  studyPasswordHash,
  studyPasswordSalt,
} from "@/content/locked-studies";
import { LockIcon } from "./icons";
import { panelRegistry } from "./panel-registry";
import { TextLink } from "./text-link";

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
 * On a full page, pass only `route`: the study loads from the panel registry
 * after the password is right, so its text is never in the page's HTML. In
 * the side sheet, the sheet passes its already-lazy content as `children`.
 *
 * Nothing renders until the browser has said whether this visitor already
 * unlocked, so a returning reader never sees the lock flash before the study.
 */
export function StudyLock({
  route,
  children,
}: {
  route: string;
  children?: ReactNode;
}) {
  const unlocked = useSyncExternalStore(subscribe, readUnlocked, () => null);
  const entry = panelRegistry[route];

  if (unlocked === null) return <div className="study-lock-pending" />;
  if (unlocked) {
    if (children) return <>{children}</>;
    const Content = entry?.load;
    return Content ? <Content /> : null;
  }
  return <LockForm title={entry?.title ?? "Case study"} />;
}

function LockForm({ title }: { title: string }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [checking, setChecking] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const id = useId();

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!password || checking) return;
    setChecking(true);
    const digest = await hash(password);
    setChecking(false);
    if (digest === null) {
      setError("This browser can't check the password. Try another browser.");
      return;
    }
    if (digest === studyPasswordHash) {
      markUnlocked();
      return;
    }
    setError("That password didn't work. Check it and try again.");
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
      <div className="cs-icon study-lock-icon">
        <LockIcon />
      </div>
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
            onChange={(e) => {
              setPassword(e.target.value);
              if (error) setError(null);
            }}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? `${id}-error` : undefined}
          />
          <button type="submit" className="btn btn-primary" disabled={checking}>
            Unlock
          </button>
        </div>
        <p id={`${id}-error`} className="study-lock-error" aria-live="polite">
          {error}
        </p>
      </form>
    </section>
  );
}
