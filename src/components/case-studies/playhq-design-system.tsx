import { BeforeAfterToggle } from "@/components/before-after-toggle";
import { CaseStudyLayout } from "@/components/case-study-layout";
import {
  PrototypeAnatomyDiagram,
  RedBoxFlowDiagram,
  SourceViewsDiagram,
} from "@/components/case-studies/playhq-diagrams";

/**
 * PlayHQ design system, a short study. Facts come from the engagement's
 * plan-vs-actual fact base (27 Nov 2026): process and decisions only, people
 * by role, every number with its counting rule. The images show the system,
 * not the client's product: two diagrams drawn in code (playhq-diagrams.tsx).
 * One pair of screens stays as proof: a sales demo before and after the
 * system restyled it (26 Nov 2026), on fictional data.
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
        { value: "4 of 4", label: "checks passed on the frozen e-scoring ticket, versions 1.2 and 1.3" },
        { value: "8 of 8", label: "checks passed on the admin portal ticket, version 1.3" },
      ]}
      chapters={[
        { id: "pds-failure", label: "One failed run" },
        { id: "pds-method", label: "What the failure changed" },
        { id: "pds-negatives", label: "What did not hold up" },
        { id: "pds-prototype", label: "A prototype made of the real product" },
      ]}
      hero={<SourceViewsDiagram />}
    >
      <section className="section case-study-content">
        <div className="case-study-main">
          <p className="cs-intro">PlayHQ, a sports administration platform, wanted its design system to work for AI coding agents as well as for people. I audited it across four products and rebuilt it as something an agent can follow. What I would take to the next job is how I tested it.</p>

          <div className="case-study-section">
            <h2 id="pds-failure">One failed run</h2>
            <p>I started with a skill for the agent and a set of golden questions, a method from Atlassian&rsquo;s public work on AI-native design systems. Each question is a real prompt with a written &ldquo;pass if&rdquo;, run several times with the system and several times without, then marked blind. With no system, no run earned a full yes: 0 of 4 runs on each of the two questions.</p>
            <p>On 3 Nov 2026 I ran the skill on a real e-scoring ticket: add beach volleyball scoring, from the brief alone. It reused the existing screens and took its values from the system. It also copied one part&rsquo;s styles into a new part, and on a phone it put the scorecard inline, where the netball screen keeps it in a bottom sheet. Nothing in my process had caught either.</p>
          </div>

          <div className="case-study-section">
            <h2 id="pds-method">What the failure changed</h2>
            <p>That day I froze the ticket as a test. The brief is never edited, and every release reruns it. A release passes only if four things hold.</p>
            <ul>
              <li><strong>On-brand.</strong> Measured against a sibling screen, at three widths.</li>
              <li><strong>No self-check misses.</strong> The agent checks its own work before handing over, and the count must be zero.</li>
              <li><strong>Clean room.</strong> A fresh checkout with none of my settings or memory, on Sonnet, the model PlayHQ gives its people. A run on my own setup would have proved nothing about theirs.</li>
              <li><strong>Brief only.</strong> No hints and no follow-up help.</li>
            </ul>
            <p>Each release also carries checksums of its files, so two runs are only compared when the rules were identical.</p>
            <p>Version 1.1 failed. Version 1.2 passed 4 of 4. Version 1.3 passed 4 of 4 on e-scoring and 8 of 8 on the admin portal, which has its own ticket and its own checks.</p>
            <p>The last test was one I had not planned. On 26 Nov 2026 the system was pointed at a sales demo that someone else had written by hand: one file, 121 screens (one screen is one captured state). Agents restyled it to look like the real product using only the tokens and the design docs, in CSS alone, with no change to its content.</p>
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
              caption={<>The same screen before and after, on fictional data. The sidebar, icons, buttons, status pills and table now match the product, and nothing in the markup changed. The demo&rsquo;s own control bar is cropped off the top.</>}
            />
          </div>

          <div className="case-study-section">
            <h2 id="pds-negatives">What did not hold up</h2>
            <p>Two results went against me. My headline claim for the first demo was that the spread between runs would shrink, and it did not. And a test of the skill against a plain design file in the repo was stopped after one pair, short of its own two-pair rule, so it concluded nothing.</p>
            <p>So the tests did not pick the final shape. PlayHQ&rsquo;s AI engineer argued that the code is what ships, so the code should be the source, and that a design doc in each product&rsquo;s repo might be enough. I agreed on packaging grounds: a file in the repo needs no install and loads for every engineer. On one question it also ran at about half the cost, about 4.68 against 8.85 US dollars a run (the tool&rsquo;s reported cost at API prices). I retired the skill as a product on 5 Nov 2026 and kept the test discipline for what replaced it: the code and a short spec as the two sources, and every view rebuilt from them.</p>
          </div>

          <div className="case-study-section">
            <h2 id="pds-prototype">A prototype made of the real product</h2>
            <p>What people at PlayHQ use is a pair of prototype skills. Anyone describes a change in plain English, and the agent builds it inside the product&rsquo;s own repo: the real page, the product&rsquo;s React components and the real queries, with only the values made up. It is not a throwaway HTML mock, and moving to real data needs no rewrite.</p>
            <PrototypeAnatomyDiagram />
            <p>Each piece exists because a run went wrong. On 9 Nov 2026 a test run built on a side route, drew its own yellow control bar and invented parts, so the frame moved out of the agent&rsquo;s hands. A prototype that looks finished hides its gaps, so a missing part is boxed in red and missing data in blue, each with its name on screen and its reason in the handover. Nothing is hidden or made up quietly.</p>
            <p>It is one workflow for everyone, designer or not. The work cannot merge while a box remains. The first real prototype was published through it on 18 Nov 2026, as one private link.</p>
            <RedBoxFlowDiagram />
          </div>
        </div>
      </section>
    </CaseStudyLayout>
  );
}
