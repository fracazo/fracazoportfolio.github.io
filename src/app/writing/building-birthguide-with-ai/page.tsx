import type { Metadata } from "next";
import { BuildingBirthguideWithAiContent } from "@/components/writing/building-birthguide-with-ai";
import { WritingShell } from "@/components/writing-shell";

export const metadata: Metadata = {
  title: "Building BirthGuide with AI, Alex Fracazo",
  description:
    "How I built BirthGuide from zero to production with AI tools.",
  openGraph: {
    title: "Building BirthGuide with AI, Alex Fracazo",
    description:
      "How I built BirthGuide from zero to production with AI tools.",
    images: ["/images/opengraph.jpg"],
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "Building BirthGuide with AI, Alex Fracazo",
    description:
      "How I built BirthGuide from zero to production with AI tools.",
    images: ["/images/opengraph.jpg"],
  },
};

export default function Page() {
  return (
    <WritingShell essay="/writing/building-birthguide-with-ai">
      <BuildingBirthguideWithAiContent />
    </WritingShell>
  );
}
