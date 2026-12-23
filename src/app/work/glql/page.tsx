import type { Metadata } from "next";
import { CaseStudyShell } from "@/components/case-study-shell";
import { GlqlContent } from "@/components/case-studies/glql";

const title = "I argued for a query language anyone can read - Alex Fracazo";
const description =
  "SQL was the natural pick. I made the case for testing the syntax with the people we wanted to reach, and plain language won.";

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

export default function Glql() {
  return (
    <CaseStudyShell wide study="/work/glql">
      <GlqlContent />
    </CaseStudyShell>
  );
}
