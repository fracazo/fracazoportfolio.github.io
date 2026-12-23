import type { Metadata } from "next";
import { EffortAndImpactContent } from "@/components/writing/effort-and-impact-are-not-the-same-thing";
import { WritingShell } from "@/components/writing-shell";

export const metadata: Metadata = {
  title: "Effort and impact are not the same thing Alex Fracazo",
  description:
    "Why effort and impact are not the same thing, and the four words that changed how I mentor designers.",
  openGraph: {
    title: "Effort and impact are not the same thing Alex Fracazo",
    description:
      "Why effort and impact are not the same thing, and the four words that changed how I mentor designers.",
    images: ["/images/opengraph.jpg"],
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "Effort and impact are not the same thing Alex Fracazo",
    description:
      "Why effort and impact are not the same thing, and the four words that changed how I mentor designers.",
    images: ["/images/opengraph.jpg"],
  },
};

export default function Page() {
  return (
    <WritingShell essay="/writing/effort-and-impact-are-not-the-same-thing">
      <EffortAndImpactContent />
    </WritingShell>
  );
}
