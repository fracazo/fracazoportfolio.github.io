import type { ReactNode } from "react";
import { Arrow } from "./home/arrow";
import { TitleWithArrow } from "./home/title-with-arrow";
import { PanelButton } from "./panel-button";
import { PanelLink } from "./panel-link";
import { vars } from "./pixel-face";
import { WorkTimeline } from "./work-timeline";
import { LandOnEntry } from "./work/land-on-entry";
import s from "./work/work.module.css";

const RESUME_PDF = "/files/Alex Fracazo - Resume.pdf";

/* One project: a tile in the history and a dot on the timeline, which jumps
   to it. */
type Project = {
  id: string;
  title: string;
  /** Shorter name for the timeline. */
  dot?: string;
  text: string;
  result?: string;
  /** A real screen in /images/work/tiles, 784 x 524. Without one, the logo. */
  image?: string;
  alt: string;
  /** Case study page. */
  href?: string;
  /** Short write-up with no page of its own (see panel-registry). */
  stub?: string;
  /** Client logo on the timeline, once per client. */
  logo?: { file: string; w: number; h: number };
};

type Row = { title: string; note?: string; text: string; href?: string };

type Role = {
  id: string;
  company: string;
  role: ReactNode;
  dates: string;
  context?: ReactNode;
  /** Name and years under the timeline. */
  short: string;
  years: string;
  /** Kept in the code, left off the site. */
  draft?: boolean;
  /** Newest first, except where a stronger one leads. */
  projects: Project[];
  /** Project ids oldest first, where the timeline can't just reverse them. */
  oldestFirst?: string[];
  rows?: Row[];
};

/* In page order: jobs newest first, then my own products. */
const allRoles: Role[] = [
  {
    id: "propel",
    company: "Propel Ventures",
    role: "Design System Lead",
    dates: "2026 to now",
    context:
      "A consultancy that works inside client teams. I built an agentic design system for a sports administration platform, across four products.",
    short: "Propel",
    years: "2026",
    projects: [
      {
        id: "playhq-design-system",
        title: "A design system AI agents can build from",
        dot: "Agentic system",
        text: "Product managers can now prototype in the real product. I rebuilt the design system around its own code, so AI builds with the parts customers use.",
        result: "38% fewer AI tokens for the same work",
        alt: "Two dashboard cards an AI agent built from the design system",
        href: "/work/playhq-design-system",
      },
    ],
  },
  {
    id: "gitlab",
    company: "GitLab",
    role: "Senior Product Designer",
    dates: "Nov 2022 to Jul 2026",
    context:
      "Took GLQL from research to general availability, shipped production code, and mentored designers across the design org.",
    short: "GitLab",
    years: "2022–26",
    projects: [
      {
        id: "gitlab-wiki",
        title: "Wiki comments",
        text: "Designed a way to tie each discussion to the exact words it’s about.",
        image: "wiki",
        alt: "A wiki page with comments beside the highlighted text",
        href: "/work/wiki-contextual-comments",
      },
      {
        id: "gitlab-pages",
        title: "GitLab Pages",
        dot: "Pages",
        text: "Nobody was assigned to build it, so I found a team that could.",
        result: "Shipped in one release",
        image: "pages",
        alt: "GitLab Pages showing the live site and its recent deployments",
        href: "/work/gitlab-pages",
      },
      {
        id: "glql",
        title: "GitLab Query Language",
        dot: "GLQL",
        text: "Made the case for plain language, so anyone can read a query and fix it.",
        result: "+33% adoption in the first weeks after launch",
        image: "glql",
        alt: "A table of issues made from a GLQL query",
        href: "/work/glql",
      },
      {
        id: "mr-summary",
        title: "AI merge request summaries",
        dot: "AI summaries",
        text: "People didn’t trust it, so I moved it to the author, who can edit or delete it.",
        result: "Three versions released",
        image: "mr",
        alt: "A new merge request with an AI summary the author can redo or save",
        href: "/work/mr-summary-ai",
        logo: { file: "gitlab.svg", w: 78, h: 17 },
      },
    ],
  },
  {
    id: "hireup",
    company: "Hireup",
    role: "Principal Product Designer",
    dates: "Mar 2021 to Oct 2022",
    context:
      "Australia’s largest disability support marketplace. I led design for the iOS and Android apps.",
    short: "Hireup",
    years: "2021–22",
    projects: [
      {
        id: "hireup-worker-status",
        title: "Worker status",
        text: "Clients kept messaging workers who had stopped using the app. I proposed switching those workers off in search after 30 days.",
        result: "46% of inactive workers logged back in",
        image: "hireup",
        alt: "A support worker’s account with the open for work switch on",
        href: "/work/bringing-visibility-to-workers-status",
        logo: { file: "hireup.svg", w: 69, h: 18 },
      },
    ],
  },
  {
    id: "arq",
    company: "Arq Group and Outware Mobile",
    role: "Forward Deployed Product Designer (Team Lead)",
    dates: "Jul 2016 to Jun 2020",
    context: "Worked inside client product teams, from discovery through to launch.",
    short: "Arq Group",
    years: "2016–20",
    oldestFirst: [
      "qantas-app",
      "qantas-entertainment",
      "qantas-chatbot",
      "telstra",
      "isentia",
      "eta",
      "beat-covid",
      "yarra-trams",
    ],
    projects: [
      {
        id: "eta",
        title: "Australian visa app",
        dot: "Visa app",
        text: "People made mistakes typing passport details. We let the phone read the chip.",
        result: "Sydney Design Awards Gold 2021",
        image: "eta",
        alt: "The visa app matching a traveller’s face",
        href: "/work/eta-app",
        logo: { file: "home-affairs.svg", w: 42, h: 31 },
      },
      {
        id: "yarra-trams",
        title: "Tram stop displays",
        dot: "Tram displays",
        text: "Clear messages for disruptions and special events, so people on unfamiliar trips know what’s happening.",
        image: "tram",
        alt: "A Yarra Trams stop display beside a tram in Melbourne",
        logo: { file: "yarra-trams.png", w: 82, h: 15 },
      },
      {
        id: "beat-covid",
        title: "Beat Covid-19 Now",
        dot: "Symptom tracker",
        text: "A daily symptom tracker that maps new hotspots for health authorities, designed with a Swinburne professor.",
        image: "covid",
        alt: "Beat Covid-19 Now, with a daily check-in and a live map",
        logo: { file: "beat-covid.png", w: 45, h: 30 },
      },
      {
        id: "isentia",
        title: "Isentia news app",
        dot: "Media app",
        text: "Helps client teams act together as a story breaks.",
        result: "Discovery to launch in four months",
        image: "isentia",
        alt: "The Isentia app, with a list of feeds and a news story",
        logo: { file: "isentia.png", w: 69, h: 19 },
      },
      {
        id: "telstra",
        title: "Telstra design system",
        dot: "Design system",
        text: "One visual language across every Telstra app and site. I ran the workshops that helped teams take it up.",
        alt: "Telstra",
        logo: { file: "telstra.svg", w: 69, h: 19 },
      },
      {
        id: "qantas-chatbot",
        title: "Qantas chatbot",
        dot: "Chatbot",
        text: "Cut live chat waits from 2 hours to 45 minutes.",
        result: "60% of questions answered on its own",
        image: "bot",
        alt: "A conversation with the Qantas chatbot",
      },
      {
        id: "qantas-entertainment",
        title: "Qantas Entertainment",
        dot: "Entertainment",
        text: "The app did nothing on the ground. I made it useful before and after the flight.",
        result: "Ad revenue from AUD 225k to AUD 675k a year",
        image: "qent",
        alt: "The Qantas Entertainment app greeting a traveller before a flight",
        href: "/work/qantas-entertainment-app",
      },
      {
        id: "qantas-app",
        title: "Qantas app",
        dot: "Flagship app",
        text: "Told travellers about the entertainment app before they boarded.",
        result: "Yearly download growth up from 58% to 70%",
        image: "qapp",
        alt: "The Qantas app home screen with a trip to Brisbane",
        href: "/work/qantas-app",
        logo: { file: "qantas.svg", w: 78, h: 16 },
      },
    ],
    rows: [
      {
        title: "Hackathons with Qantas",
        text: "120 ideas explored, more than 20 in production.",
      },
      {
        title: "Skill Share",
        text: "Connects designers with experienced colleagues for advice.",
      },
      {
        title: "Career planning tool",
        text: "Designers check their skills and plan their next goals.",
      },
    ],
  },
  {
    id: "vodafone",
    company: "Vodafone",
    role: "Senior Product Designer",
    dates: "Jun 2015 to Aug 2016",
    short: "Vodafone",
    years: "2015–16",
    projects: [
      {
        id: "mymix",
        title: "MyMix",
        text: "The sponsor wanted sliders. We tested them against buttons, and the buttons shipped.",
        result: "72 combinations in four taps",
        image: "mymix",
        alt: "Vodafone’s recharge screen, with choices for expiry and data",
        href: "/work/vodafone-mymix",
        logo: { file: "vodafone.png", w: 76, h: 20 },
      },
    ],
  },
  {
    id: "b2w",
    company: "B2W Digital",
    role: "Senior Product Designer",
    dates: "Jun 2013 to May 2015",
    context: (
      <>
        Latin America’s largest <span className={s.together}>e-commerce</span>{" "}
        company.
      </>
    ),
    short: "B2W",
    years: "2013–15",
    projects: [
      {
        id: "b2w-mobile",
        title: "Americanas, Submarino and Shoptime",
        dot: "Mobile apps",
        text: "Rebuilt mobile shopping for three of Brazil’s largest brands. Apple featured the iOS 7 app.",
        result: "Mobile revenue grew ten times in a year",
        image: "b2w",
        alt: "A hand holding an iPhone with the Americanas shopping app",
        stub: "stub:b2w",
      },
    ],
  },
  {
    id: "brazil",
    company: "Startups in Brazil",
    role: (
      <>
        First designer, co-founder,{" "}
        <span className={s.together}>front-end</span> engineer
      </>
    ),
    dates: "2005 to 2013",
    short: "Brazil",
    years: "2005–13",
    projects: [
      {
        id: "coursify",
        title: "Coursify.me",
        text: "A platform to create online courses and sell them.",
        result: "50,000 students",
        image: "coursify",
        alt: "Coursify.me, setting up an online school",
        stub: "stub:coursify",
      },
      {
        id: "bem-direto",
        title: "Bem Direto",
        text: "Brazil’s first real estate marketplace for agents, designed from scratch.",
        image: "bem",
        alt: "The Bem Direto home page",
        stub: "stub:bem-direto",
      },
    ],
    rows: [
      {
        title: "Smartia",
        note: "2011 to 2012",
        text: "Brazil’s first car insurance comparison platform.",
      },
      {
        title: "Artia",
        note: "2009 to 2011",
        text: "Front-end engineer on Ruby on Rails.",
      },
      {
        title: "Sitevip",
        note: "2005 to 2009",
        text: "Front-end coder at an agency.",
      },
    ],
  },
  {
    id: "side-projects",
    company: "My own products",
    role: "Founder and product designer",
    dates: "2026",
    short: "My own",
    years: "2026",
    projects: [
      {
        id: "birthguide",
        title: "BirthGuide",
        text: "A birth plan that lives online and goes to the hospital on your phone.",
        result: "Live with paying users",
        image: "bg",
        alt: "The BirthGuide home page",
        href: "/work/birthguide",
      },
      {
        id: "flow-prototype",
        title: "Flow prototype",
        dot: "Flow",
        text: "Every screen your coding agent builds, on one canvas you can zoom.",
        image: "flow",
        alt: "Every screen of an app on one canvas",
        href: "/tools/flow-prototype",
      },
    ],
    rows: [
      {
        title: "Jacaranda",
        text: "A design system with its rules in the linter.",
        href: "https://github.com/fracazo/design-system",
      },
      {
        title: "Birth Plans",
        text: "A birth plan builder for anywhere in the world.",
        href: "https://birthplans.app",
      },
      {
        title: "Triage Agent",
        text: "The model suggests and the code decides.",
        href: "https://github.com/fracazo/triage-agent",
      },
      {
        title: "Contrast Lab",
        text: "Colour contrast checks inside Raycast.",
        href: "https://www.raycast.com/fracazo/contrast-lab",
      },
      {
        title: "Don Draper",
        text: "A creative director’s read on your pitch.",
        href: "https://github.com/fracazo/don-draper-skill",
      },
    ],
  },
];

const roles = allRoles.filter((role) => !role.draft);

const writing: Row[] = [
  {
    title: "Titles are a trap",
    text: "Essay",
    href: "/writing/titles-are-a-trap",
  },
  {
    title: "Effort and impact are not the same thing",
    text: "Essay",
    href: "/writing/effort-and-impact-are-not-the-same-thing",
  },
  {
    title: "Building BirthGuide with AI",
    text: "Essay",
    href: "/writing/building-birthguide-with-ai",
  },
  {
    title: "UX Forum: Rich Links",
    text: "Video, GitLab, 2026",
    href: "https://www.youtube.com/watch?v=wuM58BBGSg0",
  },
  {
    title: "The future of work tracking in GitLab",
    text: "Blog post, GitLab, 2025",
    href: "https://about.gitlab.com/blog/embedded-views-the-future-of-work-tracking-in-gitlab/",
  },
];

/** Each case study's route mapped to its entry here, so a case study can
    link back to its own place in the history (/work#entry). */
export const caseStudyAnchors: Record<string, string> = Object.fromEntries(
  roles.flatMap((role) =>
    role.projects.flatMap(({ href, id }) => (href ? [[href, id]] : [])),
  ),
);

const timelineOrder = ({ projects, oldestFirst }: Role) =>
  oldestFirst
    ? oldestFirst.map((id) => projects.find((project) => project.id === id)!)
    : [...projects].reverse();

const mark = (file: string) => vars({ "--mark": `url(/images/brands/${file})` });

/* Oldest first, with my own products at the end. */
const [own, ...jobs] = [...roles].reverse();
const line = [...jobs, own];

const employers = line.map(({ short, years, projects }) => ({
  name: short,
  years,
  span: projects.length,
}));

const stops = line.flatMap((role) =>
  timelineOrder(role).map(({ id, title, dot, logo }) => ({
    id,
    // A single project still needs room for its name and years.
    weight: role.projects.length === 1 ? 2 : 1,
    // The mark shows once per client, on the project that carries it.
    brand: logo
      ? { name: id, logo: { ...logo, src: `/images/brands/${logo.file}` } }
      : { name: id, hideMark: true },
    label: dot ?? title,
    name: `${title}, ${role.company}, ${role.years}`,
  })),
);

function Tile({
  project: { id, title, text, result, image, alt, href, stub, logo },
  alone,
}: {
  project: Project;
  alone: boolean;
}) {
  const lead = id === "playhq-design-system";
  return (
    <article
      id={id}
      className={[
        s.tile,
        lead ? s.lead : alone ? s.alone : "",
        href || stub ? "" : s.still,
      ].join(" ")}
    >
      {!image && !lead && logo ? (
        <div className={`${s.picture} ${s.brand}`} role="img" aria-label={alt}>
          <span style={mark(logo.file)} />
        </div>
      ) : (
        <div className={s.picture} data-study-picture={href}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={
              lead
                ? "/images/home-agentic-built.png"
                : `/images/work/tiles/${image}.jpg`
            }
            alt={alt}
            // The size holds its place, so coming back lands on the same spot.
            width={lead ? 1107 : 784}
            height={lead ? 444 : 524}
            loading={lead ? "eager" : "lazy"}
          />
        </div>
      )}
      <div>
        <h3>
          {href ? (
            <PanelLink href={href} className={s.target}>
              <TitleWithArrow>{title}</TitleWithArrow>
            </PanelLink>
          ) : stub ? (
            <PanelButton panelKey={stub} className={s.target}>
              <TitleWithArrow>{title}</TitleWithArrow>
            </PanelButton>
          ) : (
            title
          )}
        </h3>
        <p>{text}</p>
        {result && <p className={s.result}>{result}</p>}
      </div>
    </article>
  );
}

function Rows({ rows }: { rows: Row[] }) {
  return (
    <ul role="list" className={s.rows}>
      {rows.map(({ title, note, text, href }) => {
        const out = href?.startsWith("http");
        return (
          <li key={title}>
            <h3>
              {!href ? (
                title
              ) : out ? (
                <a href={href} className={s.target}>
                  {title}
                </a>
              ) : (
                <PanelLink href={href} className={s.target}>
                  {title}
                </PanelLink>
              )}
              {note && <small>{note}</small>}
            </h3>
            <p>
              {text}
              {href && (
                <Arrow
                  to={out ? "out" : "right"}
                  className={out ? s.out : undefined}
                />
              )}
            </p>
          </li>
        );
      })}
    </ul>
  );
}

/**
 * The work history: a timeline of every project, then each role with its
 * work beside it. The role stays in view while its projects scroll. Not a
 * résumé; the PDF carries that.
 */
export function WorkHistory() {
  return (
    <>
      <LandOnEntry />
      <section className={s.intro} aria-labelledby="work-title">
        <h1 id="work-title" data-enter="0">Work history</h1>
        <p data-enter="1">
          From Brazil’s first real estate marketplace to AI features at GitLab,
          with a Qantas app featured at Apple’s WWDC and a government visa app in
          between.
        </p>
        <div className={s.actions} data-enter="2">
          <a href={RESUME_PDF} download>
            Download résumé
            <Arrow to="down" />
          </a>
          <a href="https://www.linkedin.com/in/fracazo">
            LinkedIn
            <Arrow to="out" className={s.out} />
          </a>
        </div>
      </section>

      <div className={s.line} data-enter="3">
        <WorkTimeline
          stops={stops}
          employers={employers}
          label="Jump to a project"
        />
      </div>

      {roles.map(({ id, company, role, dates, context, projects, rows }) => (
        <section key={id} id={id} className={s.role} aria-labelledby={`${id}-title`}>
          <div className={s.about}>
            <p className={s.dates}>{dates}</p>
            <h2 id={`${id}-title`}>{company}</h2>
            <p>{role}</p>
            {context && <p className={s.context}>{context}</p>}
          </div>
          <div>
            <div className={s.grid}>
              {projects.map((project) => (
                <Tile
                  key={project.id}
                  project={project}
                  alone={projects.length === 1}
                />
              ))}
            </div>
            {rows && <Rows rows={rows} />}
          </div>
        </section>
      ))}

      <section className={s.role} aria-labelledby="writing-title">
        <div className={s.about}>
          <h2 id="writing-title">Writing and talks</h2>
        </div>
        <Rows rows={writing} />
      </section>
    </>
  );
}
