import type { Metadata } from "next";
import { CaseStudyShell } from "@/components/case-study-shell";
import { BringingVisibilityToWorkersStatusContent } from "@/components/case-studies/bringing-visibility-to-workers-status";

const title = "I took inactive workers out of search so clients could reach people who reply - Alex Fracazo";
const description =
  "Clients on Hireup kept messaging workers who had stopped using the app. I proposed switching availability off after 30 days without activity.";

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

export default function BringingVisibilityToWorkersStatus() {
  return (
    <CaseStudyShell wide study="/work/bringing-visibility-to-workers-status">
      <BringingVisibilityToWorkersStatusContent />
    </CaseStudyShell>
  );
}
