"use client";

import { useState } from "react";
import s from "./home.module.css";

const fields = ["state", "health", "updated"] as const;
type Field = (typeof fields)[number];

const rows = [
  ["Sort views by any column", "Open", "On track", "2 hours ago"],
  ["Pin wiki comments to a line", "Open", "Needs attention", "yesterday"],
  ["Show epic progress in tables", "Closed", "None", "3 days ago"],
  ["Paste tables from spreadsheets", "Open", "At risk", "4 days ago"],
  ["Faster views over 100 items", "Closed", "None", "1 week ago"],
];

const healthTone: Record<string, string> = { "At risk": s.risk, None: s.quiet };

/** A GLQL query whose fields can be switched off; the table follows. */
export function GlqlDemo() {
  const [off, setOff] = useState<Field[]>([]);
  /** The field just put back, which shows green for a moment. */
  const [fresh, setFresh] = useState<Field | null>(null);
  const [said, setSaid] = useState("");

  const toggle = (field: Field) => {
    const adding = off.includes(field);
    setOff(adding ? off.filter((f) => f !== field) : [...off, field]);
    setFresh(adding ? field : null);
    setSaid(`${field} ${adding ? "added to" : "removed from"} the table`);
  };
  const head = (field: Field) => (fresh === field ? s.fresh : "");

  return (
    <div>
      <div className={s.code}>
        <div>
          <span className={s.quiet}>title:</span> Knowledge · 18.5
        </div>
        <div>
          <span className={s.quiet}>fields:</span> title
          {fields.map((field) => (
            <span key={field}>
              ,{" "}
              <button
                type="button"
                className={`${s.field} ${head(field)}`}
                aria-pressed={!off.includes(field)}
                onClick={() => toggle(field)}
              >
                {field}
              </button>
            </span>
          ))}
        </div>
        <div>
          <span className={s.quiet}>query:</span>{" "}
          label = &quot;group::knowledge&quot; and milestone = %18.5
        </div>
      </div>
      <p className={s.hint}>Select a field to take it out of the table.</p>
      <div
        className={s.table}
        role="table"
        aria-label="Query result"
        data-off={off.join(" ") || undefined}
      >
        <div className={`${s.row} ${s.rowHead}`} role="row">
          <span role="columnheader" className={s.title}>
            Title
          </span>
          <span role="columnheader" className={`${s.state} ${head("state")}`}>
            State
          </span>
          <span role="columnheader" className={`${s.health} ${head("health")}`}>
            Health
          </span>
          <span
            role="columnheader"
            className={`${s.updated} ${head("updated")}`}
          >
            Updated
          </span>
        </div>
        {rows.map(([title, state, health, updated]) => (
          <div key={title} className={s.row} role="row">
            <span role="cell" className={s.title}>
              {title}
            </span>
            <span
              role="cell"
              className={`${s.state} ${state === "Closed" ? s.quiet : ""}`}
            >
              {state}
            </span>
            <span
              role="cell"
              className={`${s.health} ${healthTone[health] ?? ""}`}
            >
              {health}
            </span>
            <span role="cell" className={`${s.updated} ${s.quiet}`}>
              {updated}
            </span>
          </div>
        ))}
      </div>
      <span className="sr-only" role="status">
        {said}
      </span>
    </div>
  );
}
