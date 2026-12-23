import type { Metadata } from "next";
import { CaseStudyShell } from "@/components/case-study-shell";
import { MrSummaryAiContent } from "@/components/case-studies/mr-summary-ai";

const title = "I moved AI from the reviewer to the author - Alex Fracazo";
const description =
  "People didn’t trust the AI summary, even when it was right. I recommended giving the feature to the author, who can edit, redo or delete it.";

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

export default function MrSummaryAi() {
  return (
    <CaseStudyShell wide study="/work/mr-summary-ai">
      <MrSummaryAiContent />
    </CaseStudyShell>
  );
}
