import type { Metadata } from "next";
import { CaseStudyShell } from "@/components/case-study-shell";
import { WikiContextualCommentsContent } from "@/components/case-studies/wiki-contextual-comments";

const title = "I designed wiki comments that stay beside the words they’re about - Alex Fracazo";
const description =
  "One panel that holds every comment beside the page, without the clutter Confluence users complain about.";

export const metadata: Metadata = {
  title,
  description,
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

export default function WikiContextualComments() {
  return (
    <CaseStudyShell wide study="/work/wiki-contextual-comments">
      <WikiContextualCommentsContent />
    </CaseStudyShell>
  );
}
