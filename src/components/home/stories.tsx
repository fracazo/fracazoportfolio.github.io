import type { ReactNode } from "react";
import { AgenticDemo } from "./agentic-demo";
import { GlqlDemo } from "./glql-demo";
import s from "./home.module.css";

/* The case studies that lead the home page. The work page shows the same ones
   from here, so their words and pictures can't drift apart. */

export type Story = {
  client: string;
  title: string;
  text: string;
  facts: [fact: string, detail: string][];
  href: string;
  /** A last quiet line under the facts. */
  note?: string;
  picture: ReactNode;
};

export const stories = {
  playhq: {
    client: "Agentic design system",
    title: "Product managers can now prototype in the real product",
    text: "I rebuilt PlayHQ’s design system around the product’s own code, then tested it until AI could build a screen without my help. Now a product manager can describe an idea in plain English and get a working prototype, made from the same parts customers use.",
    facts: [
      ["4 products covered", "including the mobile apps"],
      ["38% fewer AI tokens", "for the same tasks, after I moved the design rules into the code"],
    ],
    href: "/work/playhq-design-system",
    note: "Password protected",
    picture: <AgenticDemo />,
  },
  hireup: {
    client: "Hireup",
    title: "Helping clients reach support workers who reply",
    text: "Clients kept messaging workers who had stopped using the app. I proposed switching a worker’s availability off after 30 days without activity, even though clients would see fewer people.",
    facts: [["46% of inactive workers", "logged back in"]],
    href: "/work/bringing-visibility-to-workers-status",
    note: "Figure changed to protect Hireup’s data",
    picture: (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        className={s.shot}
        data-study-picture="/work/bringing-visibility-to-workers-status"
        src="/images/hireup-status-badge.webp"
        alt="The worker home screen with a status badge beside the avatar: not open for work on the left, open for work on the right"
        width={1862}
        height={836}
        style={{ aspectRatio: "1862 / 836" }}
        loading="lazy"
      />
    ),
  },
  glql: {
    client: "GitLab",
    title: "A query language anyone can read",
    text: "SQL was the natural pick. I made the case for plain language, so anyone can read a query and fix it, even one written by AI.",
    facts: [
      ["+33% adoption", "in the first weeks after launch"],
      ["My fixes in production", "merged in the engineers’ own codebase"],
    ],
    href: "/work/glql",
    picture: (
      <div className={s.sheet} data-study-picture="/work/glql">
        <GlqlDemo />
      </div>
    ),
  },
  mrSummary: {
    client: "GitLab",
    title: "Putting people back in control of AI summaries",
    text: "People didn’t trust the AI summary, even when it was right. I moved it from the reviewer to the author, who can edit it, redo it or delete it.",
    facts: [["Three versions released", "and we switched off what didn’t work"]],
    href: "/work/mr-summary-ai",
    picture: (
      <div className={s.crop} data-study-picture="/work/mr-summary-ai">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/home-ai-summary.jpg"
          alt="The new merge request form. An AI summary sits in the description, with buttons to delete, regenerate or save it."
          width={1294}
          height={530}
          loading="lazy"
        />
      </div>
    ),
  },
  birthguide: {
    client: "BirthGuide",
    title: "A digital birth plan, live with paying users",
    text: "Made for a labour ward at 2am, with the partner holding the phone. I designed it and wrote the specs, and an AI agent wrote the code.",
    facts: [["10 days", "to ship the first version"]],
    href: "/work/birthguide",
    picture: (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        className={s.shot}
        data-study-picture="/work/birthguide"
        src="/images/home-birthguide.jpg"
        alt="The BirthGuide home page, which starts a birth plan from a due date"
        width={1183}
        height={1311}
        loading="lazy"
      />
    ),
  },
} satisfies Record<string, Story>;

/** The proof under a story: each fact with its detail, then the note. */
export function Facts({ facts, note }: Pick<Story, "facts" | "note">) {
  return (
    <div className={s.facts}>
      {facts.map(([fact, detail]) => (
        <p key={fact}>
          <b>{fact}</b> {detail}
        </p>
      ))}
      {note && <p>{note}</p>}
    </div>
  );
}
