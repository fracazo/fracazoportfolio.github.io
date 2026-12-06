import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { notFound } from "next/navigation";
import { CaseStudyShell } from "@/components/case-study-shell";

/* Published on the home hero since 4 Dec 2026. Set DRAFT to true to hide it
   again: a production build then 404s here and leaves the study's text out
   of the bundle (also re-add `draft: true` to its role in work-history.tsx
   and make its panel-registry entry dev only). */
const DRAFT = false;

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
  "I rebuilt PlayHQ's design system so AI builds new screens out of the product's real parts, and shows everyone the places where it could not.";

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
