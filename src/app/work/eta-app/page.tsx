import type { Metadata } from "next";
import { CaseStudyShell } from "@/components/case-study-shell";
import { EtaAppContent } from "@/components/case-studies/eta-app";

const title = "We replaced a visa form with a passport scan - Alex Fracazo";
const description =
  "Travellers made mistakes typing passport details. We let the phone read the chip. Gold at the Sydney Design Awards.";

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

export default function EtaApp() {
  return (
    <CaseStudyShell wide study="/work/eta-app">
      <EtaAppContent />
    </CaseStudyShell>
  );
}
