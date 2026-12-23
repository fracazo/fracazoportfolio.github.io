import type { Metadata } from "next";
import { CaseStudyShell } from "@/components/case-study-shell";
import { GitlabPagesContent } from "@/components/case-studies/gitlab-pages";

const title = "I shipped a redesign without a team - Alex Fracazo";
const description =
  "The answer to “is my site live?” was spread across four blocks and two pages. I designed the fix and found another team to build it.";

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

export default function GitlabPages() {
  return (
    <CaseStudyShell wide study="/work/gitlab-pages">
      <GitlabPagesContent />
    </CaseStudyShell>
  );
}
