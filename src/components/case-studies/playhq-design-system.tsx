import { BeforeAfterToggle } from "@/components/before-after-toggle";
import { CaseStudyLayout } from "@/components/case-study-layout";
import { PlayhqFilm } from "@/components/case-studies/playhq-film";
import {
  FolderBox,
  PromptBox,
  RedBoxFlowDiagram,
  SourceViewsDiagram,
} from "@/components/case-studies/playhq-diagrams";

/**
 * PlayHQ design system. Facts come from the engagement's plan-vs-actual fact
 * base (27 Nov 2026): process and decisions only, people by role.
 *
 * Writing rules for this study (Alex, 4 Dec 2026): plain words a nine year
 * old could follow. Say what happened, never point at an event by its date
 * ("the 9 Nov run"). Keep the method light enough that nobody could rebuild
 * the system from this page.
 *
 * Real screens appear twice, both on mock or fictional data: a sales demo
 * before and after the system restyled it, and the admin and participant
 * portals under the proposed shared styles (Alex confirmed on 4 Dec 2026
 * that the token set is his to show).
 */
export function PlayhqDesignSystemContent() {
  return (
    <CaseStudyLayout
      title="PlayHQ design system"
      subtitle="A design system AI coding agents can build from"
      meta={[
        { label: "Role", value: "Design System Lead" },
        { label: "Project type", value: ["Design system", "AI tooling"] },
        { label: "Platform", value: ["Web", "Mobile apps"] },
      ]}
      stats={[
        { value: "4 of 4", label: "checks passed when the AI built a real e-scoring feature from the brief alone" },
        { value: "8 of 8", label: "checks passed on the same kind of test in the admin portal" },
      ]}
      chapters={[
        { id: "pds-failure", label: "The first real test failed" },
        { id: "pds-method", label: "A test with no shortcuts" },
        { id: "pds-negatives", label: "A guide was not enough" },
        { id: "pds-prototype", label: "A prototype made of the real product" },
        { id: "pds-tokens", label: "One shared set of styles" },
      ]}
      hero={<PlayhqFilm />}
    >
      <section className="section case-study-content">
        <div className="case-study-main">
          <p className="cs-intro">PlayHQ, a sports administration platform, wanted AI to help its teams build new screens. Most AI design tools hand engineers HTML that has to be rebuilt, and the AI makes up its own buttons and colours along the way. I rebuilt the design system so the AI builds with the components already in PlayHQ&rsquo;s code. That way a finished prototype is already real code. Guardrails stop it from faking what it can&rsquo;t do: a red box for a part the system doesn&rsquo;t have yet, a blue box for data an engineer still has to connect.</p>
          <SourceViewsDiagram />

          <div className="case-study-section">
            <h2 id="pds-failure">The first real test failed</h2>
            <p>I gave the AI a real job: add beach volleyball scoring to the e-scoring app. It had the written brief, the app&rsquo;s code and the design system, and nothing else to go on.</p>
            <FolderBox
              place="PlayHQ / E-scoring app"
              items={[
                { name: "Beach volleyball brief", kind: "Written brief", glyph: "doc" },
                { name: "E-scoring app", kind: "Product code", glyph: "code" },
                { name: "PlayHQ design system", kind: "Parts and rules", glyph: "parts" },
              ]}
            />
            <PromptBox place="PlayHQ / E-scoring app">
              Add beach volleyball scoring to the <span style={{ whiteSpace: "nowrap" }}>e-scoring</span> app. Everything you need is in the brief.
            </PromptBox>
            <p>It reused the right screens and the right colours. It also copied one part&rsquo;s styling into a new part of its own, and on a phone it put the scorecard in the wrong place. Nothing in my process had caught either mistake.</p>
          </div>

          <div className="case-study-section">
            <h2 id="pds-method">A test with no shortcuts</h2>
            <p>So I turned that job into a permanent test. The brief never changes, and every new version of the system has to do the job again. A version passes only if four things are true.</p>
            <ul>
              <li><strong>It looks like the product.</strong> The new screen is measured against a screen that already exists.</li>
              <li><strong>The AI finds no mistakes in its own work.</strong> It checks itself before handing over.</li>
              <li><strong>It works on a clean computer.</strong> None of my settings, and the same AI model PlayHQ&rsquo;s people use.</li>
              <li><strong>Nobody helps.</strong> No hints and no second tries.</li>
            </ul>
            <p>The next version failed the test. The one after it passed all four checks. The one after that passed again, and passed a second, harder test in the admin portal with eight checks.</p>
            <p>One more test came by surprise. Someone had built a sales demo by hand, and it did not look like the product. The system restyled all 121 of its screens to match, without changing a word of the content.</p>
            <BeforeAfterToggle
              labels={["Original demo", "Restyled"]}
              before={{
                src: "/images/playhq-ds-demo-before.png",
                alt: "A competition screen from the hand-written sales demo: a blue sidebar with emoji for icons, small square buttons, green status pills and a loosely spaced table of divisions",
              }}
              after={{
                src: "/images/playhq-ds-demo-after.png",
                alt: "The same screen restyled with the design system: the product's dark sidebar and line icons, pill-shaped buttons, blue status pills and a tighter table with an action icon set on each row",
              }}
              caption={<>The same screen before and after, on fictional data. The sidebar, icons, buttons, status pills and table now match the product. The demo&rsquo;s own control bar is cropped off the top.</>}
            />
          </div>

          <div className="case-study-section">
            <h2 id="pds-negatives">A guide was not enough</h2>
            <p>At first the system was a set of instructions the AI had to load. I tried something simpler: a written guide that lives inside each product&rsquo;s code, where every engineer&rsquo;s AI reads it without being asked. It needed no setup and cost less to run, so I switched to it.</p>
            <p>Then I asked the AI to build a new home page for the admin portal. It invented its own parts, drew its own toolbar and put the page at an address of its own. A guide can tell the AI what to do. It cannot show anyone where the AI ignored it. So I built a tool that does.</p>
          </div>

          <div className="case-study-section">
            <h2 id="pds-prototype">A prototype made of the real product</h2>
            <p>Anyone at PlayHQ can now describe a change in plain English, and the AI builds it inside the real product, out of the product&rsquo;s own parts. It is not a mock-up that someone has to throw away and build again.</p>
            <BeforeAfterToggle
              labels={["Product", "Prototype"]}
              before={{
                src: "/images/playhq-ds-proto-product.png",
                alt: "The admin portal home page on mock data, with a new row of four summary cards: open registrations, games this week, pending requests and unpaid orders. It looks like the live product.",
              }}
              after={{
                src: "/images/playhq-ds-proto-bar.png",
                alt: "The same page with the prototype toolbar along the top: the prototype's name, a note that the data is mock, a busy or quiet week switch, and a control to show or hide gaps",
              }}
              caption={<>A row of summary cards for the admin portal&rsquo;s home page, built by the AI on mock data. Without the toolbar it looks like the product, because it is the product&rsquo;s own page. The toolbar switches between a busy and a quiet week, and shows or hides the gaps.</>}
            />
            <p>The toolbar at the top is the same in every prototype, so the AI can never draw its own again. When the AI needs a part the design system does not have, it puts a red box around it, and a designer either adds the part or points to one that exists. When a screen needs information the product cannot supply yet, the box is blue, and that becomes a job for an engineer. Nothing is hidden and nothing is quietly made up.</p>
            <BeforeAfterToggle
              labels={["Gaps hidden", "Gaps shown"]}
              before={{
                src: "/images/playhq-ds-proto-bar.png",
                alt: "The prototype with gaps hidden: four summary cards with no boxes around them",
              }}
              after={{
                src: "/images/playhq-ds-proto-gaps.png",
                alt: "The prototype with gaps shown: each card sits in a dashed red box labelled not in design system, and its number sits in a dashed blue box labelled no backend field",
              }}
              caption={<>Every card gets a red box and a blue box. Red says the card itself is not in the design system. Blue says its number has nowhere to come from yet.</>}
            />
            <figure className="pds-gap-pair">
              <div className="pds-gap-frame">
                <img
                  src="/images/playhq-ds-proto-red.png"
                  alt="Close up of one card inside a dashed red box labelled not in design system: summary card"
                  width={699}
                  height={583}
                  style={{ maxWidth: 350 }}
                />
              </div>
              <p><strong>Red.</strong> The product&rsquo;s card has a title, a description and a link, but no icon or big number, so the AI made its own card and boxed it.</p>
              <div className="pds-gap-frame">
                <img
                  src="/images/playhq-ds-proto-blue.png"
                  alt="Close up of a number inside a dashed blue box labelled no backend field: open registrations"
                  width={595}
                  height={333}
                  style={{ maxWidth: 298 }}
                />
              </div>
              <p><strong>Blue.</strong> Nothing in the product counts open registrations yet, so the number is made up and boxed until an engineer adds it.</p>
            </figure>
            <p>Every gap that gets fixed stays fixed, so the next prototype has fewer boxes. People share a finished prototype as one private link.</p>
            <BeforeAfterToggle
              labels={["Red box", "Fixed"]}
              before={{
                src: "/images/playhq-ds-proto-gaps.png",
                alt: "The prototype with gaps shown: each summary card in a red box, its number in a blue box",
              }}
              after={{
                src: "/images/playhq-ds-proto-fixed.png",
                alt: "The same prototype after the fix: the cards now use the product's existing card, with the count in the title, such as 3 open registrations. The red boxes are gone and each card sits in a blue box.",
              }}
              caption={<>Fixed by pointing the AI at the card the product already has. The red boxes are gone and the count moves into the title. The numbers are still made up, so the blue boxes stay.</>}
            />
            <RedBoxFlowDiagram />
          </div>

          <div className="case-study-section">
            <h2 id="pds-tokens">One shared set of styles</h2>
            <p>Each of PlayHQ&rsquo;s four products had its own list of colours, fonts and spacing. As a proposal, I wrote one small shared list and laid it over the running apps, on my own copy of the code. No screen was redrawn, and every item stayed where it is today.</p>
            <BeforeAfterToggle
              labels={["Current", "Proposed"]}
              before={{
                src: "/images/playhq-ds-admin-current.png",
                alt: "The admin portal today, on mock data: a heavy dark purple sidebar, a yellow main button, dark filled action buttons on each row and small grey status pills in capitals",
              }}
              after={{
                src: "/images/playhq-ds-admin-proposed.png",
                alt: "The same admin screen with the shared styles applied: a light sidebar, one blue main button, lighter icons, quiet text buttons on each row and green pills for visible grades, grey for hidden",
              }}
              caption={<>The admin portal, running from its own code on mock data. One font, one blue main button, lighter icons and one border colour. Status pills now mean something: green for visible, grey for hidden.</>}
            />
            <BeforeAfterToggle
              labels={["Current", "Proposed"]}
              before={{
                src: "/images/playhq-ds-portal-current.png",
                alt: "The participant portal today, on mock data: a fixture page under a dark header, with its own button, pill and border styles",
              }}
              after={{
                src: "/images/playhq-ds-portal-proposed.png",
                alt: "The same participant portal page with the shared styles applied: the blue main button, the same pills and the same borders as the admin portal",
              }}
              caption={<>The participant portal under the same styles. Two products now share one button, one pill and one border.</>}
            />
          </div>
        </div>
      </section>
    </CaseStudyLayout>
  );
}
