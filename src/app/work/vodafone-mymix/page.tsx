import type { Metadata } from "next";
import { CaseStudyShell } from "@/components/case-study-shell";
import { VodafoneMymixContent } from "@/components/case-studies/vodafone-mymix";

const title = "The sponsor wanted sliders. We tested them against buttons - Alex Fracazo";
const description =
  "Vodafone prepaid customers wanted 1GB, and the sliders couldn’t give it. The buttons shipped and stayed on sale for more than two years.";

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

export default function VodafoneMymix() {
  return (
    <CaseStudyShell wide study="/work/vodafone-mymix">
      <VodafoneMymixContent />
    </CaseStudyShell>
  );
}
