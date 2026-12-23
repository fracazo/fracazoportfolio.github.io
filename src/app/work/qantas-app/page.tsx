import type { Metadata } from "next";
import { CaseStudyShell } from "@/components/case-study-shell";
import { QantasAppContent } from "@/components/case-studies/qantas-app";

const title = "I told travellers about the entertainment app before they boarded - Alex Fracazo";
const description =
  "A notice on the Qantas flight card that knows your aircraft. 27k people tapped Download in the first 24 hours.";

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

export default function QantasApp() {
  return (
    <CaseStudyShell wide study="/work/qantas-app">
      <QantasAppContent />
    </CaseStudyShell>
  );
}
