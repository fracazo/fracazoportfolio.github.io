import Link from "next/link";
import { Arrow } from "@/components/home/arrow";
import { CopyAction } from "@/components/home/copy-action";
import { TitleWithArrow } from "@/components/home/title-with-arrow";
import { HomeFace } from "@/components/home/face";
import s from "@/components/home/home.module.css";
import { Facts, stories, type Story } from "@/components/home/stories";
import { TopBar } from "@/components/home/top-bar";
import { PanelLink } from "@/components/panel-link";
import { PanelShell } from "@/components/panel-shell";
import { vars } from "@/components/pixel-face";
import { PlainShell } from "@/components/plain-shell";

/* Drawn in one colour through a mask, sized by eye so they weigh the same. */
const clients = [
  { name: "GitLab", file: "gitlab.svg", width: 112, height: 24 },
  { name: "Qantas", file: "qantas.svg", width: 125, height: 25 },
  { name: "Australian Government", file: "home-affairs.svg", width: 70, height: 53 },
  { name: "Telstra", file: "telstra.svg", width: 98, height: 26 },
  { name: "Vodafone", file: "vodafone.png", width: 117, height: 29 },
  { name: "Hireup", file: "hireup.svg", width: 100, height: 26 },
];

/* What people I work with say, by role only: no names, no company. */
const strengths = [
  {
    title: "I explain my work clearly",
    quote:
      "Super clear communication, really easy to brainstorm and iterate with and his eye for detail is top notch.",
    by: "Design lead, current project",
  },
  {
    title: "I ask the right questions early",
    quote: "They’re all the right questions. […] I’m glad somebody’s asking them.",
    by: "Technical writer, current project",
  },
  {
    title: "I look past the single task",
    quote:
      "You’re thinking about it not just as this individual task, but how it connects to everything.",
    by: "Design lead, current project",
  },
  {
    title: "I set the rules for using AI",
    quote:
      "The thought leadership around the skills, along with the governance required for this type of technology, is amazing.",
    by: "Colleague, agentic design system",
  },
];

const moreWork = [
  {
    href: "/work/gitlab-pages",
    title: "GitLab Pages",
    text: "Nobody was assigned to build it, so I found a team that could.",
    result: "Shipped in one release",
  },
  {
    href: "/work/eta-app",
    title: "Australian visa app",
    text: "People made mistakes typing passport details. We let the phone read the chip.",
    result: "Sydney Design Awards Gold 2021",
  },
  {
    href: "/work/qantas-entertainment-app",
    title: "Qantas Entertainment",
    text: "The app did nothing on the ground. I made it useful before and after the flight.",
    result: "Ad revenue from AUD 225k to AUD 675k a year",
  },
];

const tools: { title: string; text: string; command?: string; url?: string }[] = [
  {
    title: "Jacaranda",
    text: "A design system with its rules in the linter, so people and AI agents build to the same bar.",
    command: "pnpm add @fracazo/design-system",
  },
  {
    title: "Flow prototype",
    text: "Every screen of a prototype on one canvas you can zoom.",
    command: "npx skills add fracazo/flow-prototype",
  },
  {
    title: "Triage Agent",
    text: "A support agent where the model suggests and the code decides.",
    url: "github.com/fracazo/triage-agent",
  },
  {
    title: "Contrast Lab",
    text: "Colour contrast checks inside Raycast.",
    url: "raycast.com/fracazo/contrast-lab",
  },
];

/** One story: the claim and its proof on the left, the product on the right. */
function Project({ client, title, text, facts, href, note, picture }: Story) {
  return (
    <section className={s.project} aria-label={title}>
      <div>
        <p className={s.client}>{client}</p>
        <h2>
          <PanelLink href={href} className={s.target}>
            <TitleWithArrow>{title}</TitleWithArrow>
          </PanelLink>
        </h2>
        <p className={s.quiet}>{text}</p>
        <Facts facts={facts} note={note} />
      </div>
      {picture}
    </section>
  );
}

export default function Home() {
  return (
    <PanelShell>
      <PlainShell wide className={s.shell}>
        <div className={s.home}>
          <TopBar />

          <section className={s.hero} aria-labelledby="hero-title">
            <div>
              <h1 id="hero-title" data-enter="0">
                <span>I take products </span>
                <span>from idea to </span>
                <span>working software</span>
              </h1>
              <p data-enter="1">
                I’m Alex Fracazo, a product designer. I work out what’s worth
                building, then design it and build it with AI agents. Right now
                I’m helping product teams turn ideas into working prototypes.
                Before that, I designed for GitLab, Hireup, Qantas and the
                Australian Government.
              </p>
            </div>
            <HomeFace />
          </section>

          <section className={s.clients} aria-label="Clients" data-enter="3">
            <p>I’ve designed for</p>
            <ul role="list">
              {clients.map(({ name, file, width, height }) => (
                <li
                  key={name}
                  role="img"
                  aria-label={name}
                  style={{ width, height, ...vars({ "--mark": `url(/images/brands/${file})` }) }}
                />
              ))}
            </ul>
          </section>

          {Object.values(stories).map((story) => (
            <Project key={story.href} {...story} />
          ))}

          <section className={s.section} aria-labelledby="strengths-title">
            <h2 id="strengths-title">What it’s like to work with me</h2>
            {strengths.map(({ title, quote, by }) => (
              <div key={title} className={`${s.item} ${s.strength}`}>
                <h3>{title}</h3>
                <blockquote>“{quote}”</blockquote>
                <p>{by}</p>
              </div>
            ))}
          </section>

          <section className={`${s.section} ${s.quote}`} aria-label="Recommendation">
            <blockquote>
              “On GitLab Query Language (GLQL) he thought through how every
              decision impacts customers and built for long-term scale, not just
              the immediate need.”
            </blockquote>
            <div className={s.person}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/testimonial-matthew-macfarlane.jpg"
                alt=""
                width={44}
                height={44}
                loading="lazy"
              />
              <p>
                Matthew Macfarlane
                <span>Senior Product Manager at GitLab</span>
              </p>
            </div>
          </section>

          <section className={s.section} aria-labelledby="more-title">
            <h2 id="more-title">More work</h2>
            {moreWork.map(({ href, title, text, result }) => (
              <div key={href} className={`${s.item} ${s.work}`}>
                <h3>
                  <PanelLink href={href} className={s.target}>
                    <TitleWithArrow>{title}</TitleWithArrow>
                  </PanelLink>
                </h3>
                <p>{text}</p>
                <p className={s.result}>{result}</p>
              </div>
            ))}
          </section>

          <section className={s.section} aria-labelledby="tools-title">
            <h2 id="tools-title">Tools I’ve published</h2>
            {tools.map(({ title, text, command, url }) => (
              <div key={title} className={s.item}>
                <h3>{title}</h3>
                <p>{text}</p>
                {command && <CopyAction command={command} />}
                {url && (
                  <a className={s.action} href={`https://${url}`}>
                    <span>{url}</span>
                    <Arrow to="out" className={s.out} />
                  </a>
                )}
              </div>
            ))}
          </section>

          <footer className={s.contact}>
            <h2>Get in touch</h2>
            <p>Hybrid or remote, on Australian east coast time.</p>
            <div className={s.links}>
              <a href="mailto:fracazo@duck.com">Email</a>
              <a href="https://www.linkedin.com/in/fracazo">LinkedIn</a>
              <a className={s.phoneLink} href="https://github.com/fracazo">
                GitHub
              </a>
              <Link href="/work">Work history</Link>
            </div>
          </footer>
        </div>
      </PlainShell>
    </PanelShell>
  );
}
