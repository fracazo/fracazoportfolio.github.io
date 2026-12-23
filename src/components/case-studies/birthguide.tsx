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
      title="BirthGuide"
      subtitle="A digital birth plan"
      meta={[
        { label: "Role", value: ["Founder", "Product designer", "Sole builder"] },
        { label: "Project type", value: "Zero to one" },
        { label: "Platform", value: ["Web", "Mobile-first"] },
      ]}
      stats={[{ value: "10 days", label: "to ship the first version" }]}
      chapters={[
        { id: "bg-problem", label: "The problem" },
        { id: "bg-solution", label: "The solution" },
        { id: "bg-built", label: "How it was built" },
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

          <p className="cs-intro">Most birth plans are a PDF you download, fill in and print. BirthGuide is a birth plan that lives at a link, so it goes to the hospital on your phone.</p>

          <div className="case-study-section">
            <h2 id="bg-problem">The problem</h2>
            <p>Traditional birth plans are PDF templates. You download one, fill it in and print it. They are written for people who already know terms like delayed cord clamping, so first-time parents tick boxes they don&rsquo;t understand.</p>
          </div>

          <div className="case-study-section">
            <h2 id="bg-solution">The solution</h2>
            <p>You answer plain-language questions and watch the plan build beside you. The basic plan is free, and everything paid is unlocked in the builder.</p>
            <p>A published plan is a link, not a file. It opens on any phone, shares by QR code, and can be emailed to the birth team. Contacts are tap to call, the hospital bag checklist is shared, and the plan stays editable for twelve months.</p>
            <p>I designed it for the moment of use: a labour ward at 2am, with the partner holding the phone. They are the main reader, so what matters most comes first.</p>
            <LivePlanEmbed src="https://www.birthguide.com.au/plan/your-name" title="Example BirthGuide birth plan, live" />
            <p className="img-caption">An example birth plan, live. <a href="https://www.birthguide.com.au/plan/your-name" target="_blank" rel="noopener noreferrer">Open it full screen</a>.</p>
          </div>

          <div className="case-study-section">
            <h2 id="bg-built">How it was built</h2>
            <p>I wrote the specifications and an AI coding agent wrote the code. No funding and no engineering hire, built alongside a full-time role on Next.js, Supabase and Stripe. More in <a href="/writing/building-birthguide-with-ai">Building BirthGuide as a solo designer using AI</a>.</p>
          </div>

        </div>
      </section>
    </CaseStudyLayout>
  );
}
