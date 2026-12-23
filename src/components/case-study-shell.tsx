import type { ReactNode } from "react";
import { BackToSite } from "./back-to-site";
import { MoreWork } from "./more-work";
import { caseStudyAnchors } from "./work-history";
import { PlainShell } from "./plain-shell";
import { StudyTravel } from "./study-travel";

/**
 * Case study chrome: a sidebar-free reading page, matching the writing
 * articles. The full page is what a shared link, a reload or a new tab lands
 * on, and the reader came for the study, not the site nav: the fixed back
 * pill carries the way back, to the work history the studies live under.
 * It wears the home page's colours, and its picture grows into place from
 * wherever the study was opened (study-travel.tsx).
 */
export function CaseStudyShell({
  children,
  backHref = "/work",
  wide = false,
  study,
}: {
  children: ReactNode;
  /** Where the back pill lands when the study was opened directly. */
  backHref?: string;
  /** Room for CaseStudyLayout's rail beside the story. */
  wide?: boolean;
  /** Its route, as listed in `studyPages`. */
  study: string;
}) {
  return (
    <PlainShell
      still
      className="plain-colors"
      back={<BackToSite href={backHref} column={wide ? "1152px" : "800px"} />}
    >
      <div
        className={`mx-auto grid w-full gap-16 [&>*]:min-w-0 ${
          wide ? "max-w-[1200px] pt-20 max-md:pt-10" : "max-w-[800px] pt-24 max-md:pt-10"
        }`}
      >
        <StudyTravel study={study} />
        {children}
        <MoreWork anchors={caseStudyAnchors} />
      </div>
    </PlainShell>
  );
}
