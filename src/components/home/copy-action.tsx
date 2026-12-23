"use client";

import { useEffect, useState } from "react";
import s from "./home.module.css";

/** A row's install command. Selecting the row copies it. */
export function CopyAction({ command }: { command: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => {
    if (status === "idle") return;
    const timer = window.setTimeout(() => setStatus("idle"), 1600);
    return () => clearTimeout(timer);
  }, [status]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(command);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  };
  const message = { idle: "", copied: "Copied", failed: "Couldn’t copy" }[status];

  return (
    <>
      <button
        type="button"
        className={s.action}
        data-done={status === "copied" || undefined}
        aria-label={`Copy ${command}`}
        onClick={copy}
      >
        <span>{message || command}</span>
        {status === "copied" ? (
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m3.5 9.5 3.75 3.75L14.5 5.5" />
          </svg>
        ) : (
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true">
            <rect x="6.25" y="6.25" width="9" height="9" rx="2" />
            <path d="M11.75 4.25v-.5a1.5 1.5 0 0 0-1.5-1.5h-6a1.5 1.5 0 0 0-1.5 1.5v6a1.5 1.5 0 0 0 1.5 1.5h.5" />
          </svg>
        )}
      </button>
      <span className="sr-only" role="status">
        {message}
      </span>
    </>
  );
}
