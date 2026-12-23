import type { ReactNode } from "react";
import { CaseStudyLayout } from "@/components/case-study-layout";
import { LivePlanEmbed } from "@/components/live-plan-embed";
import { BirthGuideAppIcon } from "@/components/scene-marks";

/**
 * Body of the birthguide case study, without the route chrome.
 *
 * Lives apart from the route so the same content can render inside the work
 * panel on the home page. `breadcrumb` is a slot the route fills and the
 * panel leaves empty, since it doesn't belong beside the index.
 */
export function BirthguideContent({
  breadcrumb,
}: {
  breadcrumb?: ReactNode;
} = {}) {
  return (
    <CaseStudyLayout
      icon={<BirthGuideAppIcon />}
      client="BirthGuide"
      title="I designed a birth plan for the person holding the phone"
      contribution="I decided what it should do, designed it and wrote the specs. An AI coding agent wrote the code, and I reviewed it."
      result="First version live in 10 days. It now has paying users."
      meta={[
        { label: "Role", value: ["Founder", "Product designer"] },
        { label: "Project type", value: "Zero to one" },
        { label: "Platform", value: ["Web", "Mobile-first"] },
      ]}
      stats={[{ value: "10 days", label: "to ship the first version" }]}
      chapters={[
        { id: "bg-problem", label: "Ticking boxes they don’t understand" },
        { id: "bg-solution", label: "What a partner needs at 2am" },
        { id: "bg-built", label: "What I kept doing myself" },
      ]}
      link={{ href: "https://www.birthguide.com.au", label: "birthguide.com.au" }}
      hero={
        // Its first screen, cut where that screen ends, as on the home page.
        <img
          src="/images/home-birthguide.jpg"
          width={1183}
          height={764}
          alt="The BirthGuide home page, which starts a birth plan from a due date"
          style={{ aspectRatio: "1183 / 764", objectFit: "cover", objectPosition: "top" }}
        />
      }
    >
      <section className="section case-study-content">
        <div className="case-study-main">

        {breadcrumb}

          <div className="cs-intro">
            <p>It’s 2am in a labour ward. The partner is holding the phone and needs to know what matters most. Most birth plans are a PDF you had to print.</p>
          </div>

          <div className="case-study-section">
            <h2 id="bg-problem">Why do parents tick boxes they don’t understand?</h2>
            <p>Traditional birth plans are PDF templates. You download one, fill it in and print it. They are written for people who already know terms like delayed cord clamping, so first-time parents tick boxes they don&rsquo;t understand.</p>
          </div>

          <div className="case-study-section">
            <h2 id="bg-solution">What does a partner need at 2am?</h2>
            <p>Two people use the plan. The parent fills it in at home, and the partner reads it in the ward. I designed the published plan for the partner, so what matters most comes first.</p>
            <p>The plan lives at a link and opens on any phone. Contacts are tap to call. The hospital bag checklist is shared, and the plan stays editable for twelve months.</p>
            <p>For the parent, the questions are in plain language, and the plan builds beside them as they answer. The basic plan is free.</p>
            <LivePlanEmbed src="https://www.birthguide.com.au/plan/your-name" title="Example BirthGuide birth plan, live" />
            <p className="img-caption">An example birth plan, live. <a href="https://www.birthguide.com.au/plan/your-name" target="_blank" rel="noopener noreferrer">Open it full screen</a>.</p>
          </div>

          <div className="case-study-section">
            <h2 id="bg-built">What I kept doing myself</h2>
            <p>Every decision about what the product should do, and a review of all the code. I had no research budget, so I watch recordings of real sessions to see where people hesitate.</p>
            <p>There is more in <a href="/writing/building-birthguide-with-ai">Building BirthGuide with AI</a>.</p>
          </div>

        </div>
      </section>
    </CaseStudyLayout>
  );
}
