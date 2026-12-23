import type { Metadata } from "next";
import { CaseStudyShell } from "@/components/case-study-shell";
import { BirthguideContent } from "@/components/case-studies/birthguide";

const title = "I designed a birth plan for the person holding the phone - Alex Fracazo";
const description =
  "A birth plan that lives at a link, designed for a partner in a labour ward at 2am. First version live in 10 days.";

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

export default function Birthguide() {
  return (
    <CaseStudyShell wide study="/work/birthguide">
      <BirthguideContent />
    </CaseStudyShell>
  );
}
