import type { Metadata } from "next";
import { CaseStudyShell } from "@/components/case-study-shell";
import { BirthguideContent } from "@/components/case-studies/birthguide";

const title =
  "BirthGuide: a digital birth plan - Alex Fracazo";
const description =
  "Traditional birth plans are PDFs you download, fill in and print. I built a digital one that lives on your phone.";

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
