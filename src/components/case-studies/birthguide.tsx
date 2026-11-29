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
        { label: "Platform", value: ["Web", "Mobile-first", "ChatGPT app"] },
      ]}
      stats={[{ value: "10 days", label: "to ship the first version" }]}
      chapters={[
        { id: "bg-problem", label: "The problem" },
        { id: "bg-solution", label: "The solution" },
        { id: "bg-chatgpt", label: "In ChatGPT" },
        { id: "bg-built", label: "How it was built" },
      ]}
      link={{ href: "https://www.birthguide.com.au", label: "birthguide.com.au" }}
      hero={
        <div className="cs-hero-video">
          <iframe
            src="https://www.loom.com/embed/66f9b4629e6840c8ae2b28b67aa6da4b?hide_owner=true&hide_share=true&hide_title=true&hideEmbedTopBar=true"
            title="Demo: making a BirthGuide birth plan in ChatGPT"
            allow="fullscreen; picture-in-picture"
            allowFullScreen
          />
        </div>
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
            <h2 id="bg-chatgpt">In ChatGPT</h2>
            <p>Parents already ask ChatGPT what a birth plan is. I wanted them to leave that conversation with a plan, so I built a ChatGPT app for BirthGuide. A parent answers seven questions in chat, and ChatGPT hands back a summary card with a link to their own birth plan page. No account, no form, no email address.</p>
            <p>I submitted it to the ChatGPT app directory in November 2026 and it is in review. <a href="https://www.loom.com/share/66f9b4629e6840c8ae2b28b67aa6da4b" target="_blank" rel="noopener noreferrer">Watch the demo on Loom</a>.</p>

            <h3>Decisions I made</h3>
            <ul>
              <li><strong>Ask for less.</strong> The app collects fixed-choice answers and an optional first name. It never asks for a surname, due date, hospital, contact details or medical history. Less data meant less risk for parents and a simpler review.</li>
              <li><strong>Consent before saving.</strong> ChatGPT tells the parent their answers will be saved to a web page that anyone with the link can view, links the privacy policy, and saves only after they agree.</li>
              <li><strong>Free in chat, paid on the website.</strong> The plan made in ChatGPT is the same free plan a parent gets on the website. Everything paid lives in the website&rsquo;s builder, so the chat has no prices and no upgrade prompts.</li>
              <li><strong>Two links, one page.</strong> The parent&rsquo;s link lets them edit. The link they share from the page lets other people view only.</li>
              <li><strong>Hard to guess.</strong> Every page address ends in twelve random characters, and search engines are asked not to index it.</li>
            </ul>

            <h3>What was hard</h3>
            <p>The hardest part was editing without accounts. My first version gave the editable link only to the card&rsquo;s button. In testing I opened a plan from the link in ChatGPT&rsquo;s reply and found no way to edit it. I changed the app so every link it hands the parent opens the editable page.</p>
            <p>The app also has two readers. The tool description is read by a model and the card by a parent, and each needed plain wording that says what happens and nothing more.</p>
          </div>

          <div className="case-study-section">
            <h2 id="bg-built">How it was built</h2>
            <p>I wrote the specifications and an AI coding agent wrote the code. No funding and no engineering hire, built alongside a full-time role on Next.js, Supabase and Stripe. The ChatGPT app uses the OpenAI Apps SDK: one tool, one card, one page. More in <a href="/writing/building-birthguide-with-ai">Building BirthGuide as a solo designer using AI</a>.</p>
          </div>

        </div>
      </section>
    </CaseStudyLayout>
  );
}
