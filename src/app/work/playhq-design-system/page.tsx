import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { notFound } from "next/navigation";
import { CaseStudyShell } from "@/components/case-study-shell";

/* Draft: not ready to publish. In a production build the page 404s and the
   study's text is left out of the bundle; in dev it renders as normal. To
   publish, follow docs/playhq-case-study-handoff.md. */
const DRAFT = true;

const PlayhqDesignSystemContent =
  DRAFT && process.env.NODE_ENV === "production"
    ? null
    : dynamic(() =>
        import("@/components/case-studies/playhq-design-system").then(
          (m) => m.PlayhqDesignSystemContent,
        ),
      );

const title = "PlayHQ: a design system AI coding agents can build from - Alex Fracazo";
const description =
  "One failed run on a real ticket changed how I tested a design system built for AI coding agents: a frozen brief, a four-part pass mark and a clean room on the client's own model.";

export const metadata: Metadata =
  DRAFT && process.env.NODE_ENV === "production"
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
  if (!PlayhqDesignSystemContent) notFound();
  return (
    <CaseStudyShell wide>
      <PlayhqDesignSystemContent />
    </CaseStudyShell>
  );
}
