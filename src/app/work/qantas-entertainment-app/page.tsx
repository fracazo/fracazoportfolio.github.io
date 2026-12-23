import type { Metadata } from "next";
import { CaseStudyShell } from "@/components/case-study-shell";
import { QantasEntertainmentAppContent } from "@/components/case-studies/qantas-entertainment-app";

const title = "I made an in-flight app worth opening before the flight - Alex Fracazo";
const description =
  "The Qantas Entertainment app did nothing on the ground. I redesigned it to be useful before and after the flight.";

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

export default function QantasEntertainmentApp() {
  return (
    <CaseStudyShell wide study="/work/qantas-entertainment-app">
      <QantasEntertainmentAppContent />
    </CaseStudyShell>
  );
}
