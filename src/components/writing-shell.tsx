import type { ReactNode } from "react";
import { BackToSite } from "./back-to-site";
import { PlainShell } from "./plain-shell";
import { StudyTravel } from "./study-travel";

/**
 * An essay's page: one reading column in the home page's colours. It opens
 * and closes the way a case study does (study-travel.tsx), without a picture
 * to grow, and Back returns to where the reader left the list.
 */
export function WritingShell({
  children,
  essay,
}: {
  children: ReactNode;
  /** Its route, as listed in `studyPages`. */
  essay: string;
}) {
  return (
    <PlainShell
      still
      className="plain-colors"
      // On the case studies' edge, clear of the words as they scroll under it.
      back={<BackToSite href="/work" column="1152px" />}
    >
      <StudyTravel study={essay} />
      {children}
    </PlainShell>
  );
}
