import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyShell } from "@/components/case-study-shell";
import { StudyLock } from "@/components/study-lock";

/* Published on the home hero since 4 Dec 2026. Set DRAFT to true to hide it
   again: a production build then 404s here and leaves the study's text out
   of the bundle (also re-add `draft: true` to its role in work-history.tsx
   and make its panel-registry entry dev only). */
const DRAFT = false;

const HIDDEN = DRAFT && process.env.NODE_ENV === "production";

const title = "PlayHQ: a design system AI coding agents can build from - Alex Fracazo";
const description =
  "I rebuilt PlayHQ's design system so AI prototypes with the product's real components, not HTML that engineers have to rebuild.";

export const metadata: Metadata =
  HIDDEN
    ? { robots: { index: false, follow: false } }
    : {
        title,
        description,
        robots: DRAFT ? { index: false, follow: false } : undefined,
        openGraph: {
          title,
          description,
          images: ["/images/opengraph.jpg"],
          type: "website",
        },
        twitter: {
          card: "summary_large_image",
          title,
          description,
          images: ["/images/opengraph.jpg"],
        },
      };

export default function PlayhqDesignSystem() {
  if (HIDDEN) notFound();
  return (
    <CaseStudyShell wide study="/work/playhq-design-system">
      {/* Password protected (content/locked-studies.ts): the study loads
          from study-lock.tsx once unlocked, so its text stays out of
          this page's HTML. */}
      <StudyLock route="/work/playhq-design-system" />
    </CaseStudyShell>
  );
}
