import dynamic from "next/dynamic";

/**
 * Everything that can open in the side panel, keyed by the route it mirrors.
 *
 * Each entry is a lazy import, so a click pulls only the content it needs
 * rather than shipping it all in the home page bundle. Case studies are not
 * here: they open as pages (`studyPages`, below). Content components render the body alone: no shell, no breadcrumb, no footer, since
 * the panel supplies its own chrome.
 */
export const panelRegistry: Record<
  string,
  { title: string; load: React.ComponentType }
> = {
  "stub:b2w": {
    title: "Mobile for Americanas, Submarino and Shoptime",
    load: dynamic(() => import("@/components/stubs/b2w").then((m) => m.B2wStub)),
  },
  "stub:bem-direto": {
    title: "Bem Direto",
    load: dynamic(() =>
      import("@/components/stubs/bem-direto").then((m) => m.BemDiretoStub),
    ),
  },
  "stub:coursify": {
    title: "Coursify.me",
    load: dynamic(() =>
      import("@/components/stubs/coursify").then((m) => m.CoursifyStub),
    ),
  },
  "/about": {
    title: "About me",
    load: dynamic(() =>
      import("@/components/about-content").then((m) => m.AboutContent),
    ),
  },
  "/writing/titles-are-a-trap": {
    title: "Titles are a trap",
    load: dynamic(() =>
      import("@/components/writing/titles-are-a-trap").then(
        (m) => m.TitlesAreATrapContent,
      ),
    ),
  },
  "/writing/effort-and-impact-are-not-the-same-thing": {
    title: "Effort and impact are not the same thing",
    load: dynamic(() =>
      import("@/components/writing/effort-and-impact-are-not-the-same-thing").then(
        (m) => m.EffortAndImpactContent,
      ),
    ),
  },
  "/writing/building-birthguide-with-ai": {
    title: "Building BirthGuide with AI",
    load: dynamic(() =>
      import("@/components/writing/building-birthguide-with-ai").then(
        (m) => m.BuildingBirthguideWithAiContent,
      ),
    ),
  },
};

/**
 * Case studies. They open as a page, the project's picture growing into place
 * (study-travel.tsx), instead of in the sheet. `poster` is the picture that
 * opens the study, loaded ahead of the click; a study without one opens on
 * something drawn or hosted elsewhere.
 */
export const studyPages: Record<string, { poster?: string }> = {
  "/work/playhq-design-system": {},
  "/work/glql": { poster: "/images/glql-duo-result.png" },
  "/work/mr-summary-ai": { poster: "/images/mr-summary-author-poster.jpg" },
  "/work/gitlab-pages": { poster: "/images/gitlab-pages-hero.webp" },
  "/work/wiki-contextual-comments": { poster: "/images/wiki-comments-sidebar.png" },
  "/work/bringing-visibility-to-workers-status": {
    poster: "/images/hireup-status-badge.webp",
  },
  "/work/eta-app": { poster: "/images/62dc274f132cbe543717e126_work1-p-2000.jpg" },
  "/work/qantas-entertainment-app": {
    poster: "/images/62dbf18c99bfd636c45d7ceb_Experience-2.webp",
  },
  "/work/qantas-app": {
    poster: "/images/62db651e9b61420fa9ab20ce_formfactor.webp",
  },
  "/work/vodafone-mymix": { poster: "/images/vodafone/mymix-hero-phone.webp" },
  "/work/birthguide": { poster: "/images/home-birthguide.jpg" },
  "/tools/flow-prototype": { poster: "/images/flow-demo-poster.jpg" },
};

export function isPanelTarget(href: string) {
  return href in panelRegistry;
}
