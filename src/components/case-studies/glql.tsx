import type { ReactNode } from "react";
import { CaseStudyLayout } from "@/components/case-study-layout";
import { ExternalLinkIcon } from "@/components/icons";
import { OpeningVideo } from "@/components/opening-video";
import { TanukiMark } from "@/components/scene-marks";

/**
 * Body of the glql case study, without the route chrome.
 *
 * Lives apart from the route so the same content can render inside the work
 * panel on the home page. `breadcrumb` is a slot the route fills and the
 * panel leaves empty, since it doesn't belong beside the index.
 */
export function GlqlContent({
  breadcrumb,
}: {
  breadcrumb?: ReactNode;
} = {}) {
  return (
    <CaseStudyLayout
      icon={<TanukiMark size={36} />}
      client="GitLab Query Language (GLQL)"
      title="I argued for a query language anyone can read, even when AI writes it"
      contribution="I made the case for testing the syntax before we locked it in. With our researcher, I compared three options with twelve people, then argued for plain language over SQL."
      result="+33% adoption in the first weeks after launch. That came from the whole team’s work and the launch push. We set up measurement too late to credit one design choice."
      meta={[
        { label: "Role", value: "Product Designer" },
        { label: "Project type", value: ["Experiment to product", "AI feature", "Design engineering"] },
        { label: "Platform", value: ["GitLab SaaS", "Self-managed"] },
      ]}
      stats={[
        { value: "+33%", label: "adoption in the first weeks after launch" },
      ]}
      chapters={[
        { id: "glql-challenge", label: "Who were we leaving out?" },
        { id: "glql-syntax", label: "Why not just use SQL?" },
        { id: "glql-starting-point", label: "Everyone started from the docs" },
        { id: "glql-duo-embed", label: "Can people skip the language?" },
        { id: "glql-outcomes", label: "What people touch first" },
      ]}
      link={{ href: "https://docs.gitlab.com/user/glql/", label: "docs.gitlab.com/user/glql" }}
      hero={
        <OpeningVideo
          src="/images/glql-duo-embed.mp4"
          poster="/images/glql-duo-result.png"
          width={1948}
          height={1584}
          label="Duo embed: a plain-language prompt becomes a live embedded view"
        />
      }
    >
      <section className="section case-study-content">
        <div className="case-study-main">

        {breadcrumb}

          <div className="cs-intro">
            <p>A project manager tracks work with filters and boards. To use GitLab’s query language, GLQL, they had to start from an empty code block.</p>
            <p>A query is a filter you write down, like <code>from:boss is:unread</code> in Gmail’s search bar. The GLQL team had built a powerful one for technical people. Many of the people who needed it had never written a query.</p>
          </div>

          <div className="case-study-section">
            <h2 id="glql-challenge">Who were we leaving out?</h2>
            <p>I was the designer for the Knowledge group. Research had not been part of how GLQL was built, so I ran GitLab’s UX scorecard on it, which means walking through the main jobs as a new user. It gave the team a list of issues to work through. I took it to the PM and made the case for proper research.</p>
            <p>Our researcher and I ran a study with twelve people, half from GitLab and half from outside. First they wrote real queries with the documentation open. Then they compared three kinds of syntax.</p>
            <p>They didn’t read a query before running it. They typed, hit an error, and used the error message to find their way. When the message was vague, they were stuck.</p>

            <figure className="glql-video-figure">
              <video controls playsInline preload="metadata" className="glql-proto-video">
                <source src="/images/Screen_Recording_2024-08-05_at_17.15.37.mov" type="video/mp4" />
                Your browser does not support the video element.
              </video>
              <figcaption className="glql-video-caption">Early prototype recording (Aug 2024), made with one of the GLQL engineers to show what GLQL could already do before any design work. We used it internally to gather feedback and agree on what the feature could become.</figcaption>
            </figure>
          </div>

          <div className="case-study-section">
            <h2 id="glql-syntax">Why not just use SQL?</h2>
            <p>SQL was the natural pick. It was clean, and the technical people GLQL was built for already knew it.</p>
            <p>I argued that the syntax is the first thing people touch, so we should test it with the people we wanted to reach before locking it in.</p>
            <p>The results changed the team’s mind. Non-technical people found plain language easier. People who knew SQL arrived expecting things our language couldn’t do.</p>
            <p>We shipped plain language. The cost was that SQL users lost a form they already knew. Every existing query kept working, so nobody had to rewrite anything.</p>

            <div className="glql-syntax-group">
              <div className="glql-syntax-card">
                <div className="glql-syntax-label">Option 1: YAML frontmatter + query <span className="glql-syntax-tag glql-syntax-tag--current">Current</span></div>
                <img className="glql-syntax-img" src="/images/glql-syntax-frontmatter.png" width={541} height={231} alt={`GLQL with YAML frontmatter, marked deprecated: a --- fenced block with display: table and fields: state, title, labels("workflow"), then the query project = "gitlab-org/gitlab" and milestone = "17.4" and label = "group::knowledge"`} />
                <p className="glql-syntax-note">Presentation options live in YAML frontmatter above the query. The query itself is a plain expression. Separation is visual but the two live inside the same code block.</p>
              </div>

              <div className="glql-syntax-card">
                <div className="glql-syntax-label">Option 2: Mix YAML, query as a property <span className="glql-syntax-tag glql-syntax-tag--winner">Plain-language winner</span></div>
                <img className="glql-syntax-img" src="/images/glql-syntax-mix-yaml.png" width={520} height={192} alt={`The winning mix YAML syntax: display: table, fields: state, title, labels("workflow"), and query: type = Issue AND group = "gitlab-org" AND assignee = currentUser() AND state = opened`} />
                <p className="glql-syntax-note">Every line is a key and a value. The query becomes a <code>query:</code> property next to the display settings, with no frontmatter delimiter. Reads like a sentence and behaves predictably.</p>
              </div>

              <div className="glql-syntax-card">
                <div className="glql-syntax-label">Option 3: SQL-style syntax</div>
                <img className="glql-syntax-img" src="/images/glql-syntax-sql.png" width={478} height={164} alt={`SQL-style GLQL: SELECT state, title, labels("workflow") WHERE project = "gitlab-org/gitlab" AND milestone = "17.4" AND label = "group::knowledge" DISPLAY AS table`} />
                <p className="glql-syntax-note">Full SQL-adjacent syntax. Familiar to data-literate users but risks importing SQL expectations that GLQL doesn&rsquo;t fully support.</p>
              </div>
            </div>
          </div>

          <div className="case-study-section">
            <h2 id="glql-starting-point">Everyone started from the docs</h2>
            <p>I hadn’t designed for this. People found an example in the documentation, copied it, pasted it into GitLab and changed it. Each time they got stuck, they went back.</p>

            <img src="/images/glql-decision2.gif" alt="The GitLab documentation page for GLQL embedded views, the source users copied examples from" />
            <p className="img-caption">The starting point in almost every session: an example copied straight from the GLQL documentation, then pasted into GitLab to try.</p>

            <p>So I designed a starting point inside the editor, with working examples and templates one click away.</p>

            <figure className="glql-video-figure">
              <video controls playsInline preload="metadata" className="glql-proto-video">
                <source src="/images/glql-table.mp4" type="video/mp4" />
                Your browser does not support the video element.
              </video>
            </figure>

            <p>People also had to know GLQL existed. I led that work: a prompt inside the editor while someone is writing, a main spot in the release post, and a place in GitLab’s What’s New.</p>

            <figure className="glql-figure-pair">
              <div className="glql-figure-pair-grid">
                <img src="/images/discoverability-popover.png" alt="A discoverability popover surfacing GLQL inside the editor while a user is writing" />
                <img src="/images/discoverability-popover2.png" alt="A second view of the in-editor discoverability popover promoting GLQL embedded views" />
              </div>
            </figure>

            <p>I fixed small problems in the product’s code too. An empty view showed no count, so on a page of views you had to open each one to see which had no results. The cause was a shared component used in over fifty places. My fix went through the same review as the engineers’ work and was merged.</p>

            <figure className="glql-beforeafter-figure">
              <div className="glql-beforeafter">
                <div className="glql-ba-col">
                  <div className="glql-ba-label">Before</div>
                  <div className="glql-ba-desc">No count shown for empty results</div>
                  <div className="glql-ba-shot">
                    <img src="/images/shipping-into-code-before.png" alt="An empty GLQL embedded view titled 'My new table' with no count badge in the header" />
                  </div>
                </div>
                <div className="glql-ba-col">
                  <div className="glql-ba-label">After</div>
                  <div className="glql-ba-desc">Shows “0” for empty results</div>
                  <div className="glql-ba-shot">
                    <img src="/images/shipping-into-code-after.png" alt="The same empty GLQL embedded view now showing a 0 count badge next to the title" />
                  </div>
                </div>
              </div>
            </figure>
          </div>

          <div className="case-study-section">
            <h2 id="glql-duo-embed">Can people skip the language completely?</h2>
            <p>Plain language was easier, but it was still writing. I designed a view builder that opened on a live result. Putting a view together still took effort.</p>
            <p>When GitLab released Duo’s AI agents, I designed Duo embed. You describe the view you want in your own words, Duo writes the query, and the live table appears before you insert anything.</p>

            <figure className="glql-video-figure">
              <video controls playsInline preload="metadata" className="glql-proto-video">
                <source src="/images/glql-duo-embed.mp4" type="video/mp4" />
                Your browser does not support the video element.
              </video>
              <figcaption className="glql-video-caption">The final Duo embed prototype.</figcaption>
            </figure>

            <img src="/images/glql-duo-flow.png" alt="The four-step flow: Duo embed in the editor's insert menu, an empty prompt in the Embedded view with Duo dialog, the prompt turned into filters with a live table, and the Query code tab showing the generated GLQL" />
            <p className="img-caption">The whole flow starts where people already write: one item in the insert menu, one prompt, a live view, and the query behind it.</p>

            <img src="/images/glql-duo-result.png" alt="A plain-language prompt turned into editable filter tokens for label and author, with a live GLQL table of results below" />
            <p className="img-caption">The prompt becomes filters you can see and change, with the live result underneath and a display switch for table, list, or ordered list.</p>

            <p>You can always check what the AI understood. The filters show up as tokens you can remove or swap, and one tab shows the exact query, ready to edit. That works because the language is readable. A project manager can look at what the AI wrote and correct it.</p>

            <img src="/images/glql-duo-query-code.png" alt="The Query code tab of the same dialog showing the generated GLQL, editable, above the same live table" />
            <p className="img-caption">Same view, Query code tab: the generated GLQL is right there to read, edit, and rerun.</p>

          </div>

          <div className="case-study-section">
            <h2 id="glql-outcomes">Whatever people touch first is the interface</h2>
            <p>For GLQL, that was the syntax, then an error message, then an example copied from the docs. I learned to look for the first thing people touch, and design that.</p>
            <p>I’d do two things sooner: set up the measurement before launch, and push for the visual layer that non-technical people needed from the start.</p>
          </div>

          <div className="case-study-section">
            <h2 id="glql-links">Links</h2>
            <ul>
              <li><a href="https://about.gitlab.com/blog/embedded-views-the-future-of-work-tracking-in-gitlab/" target="_blank" rel="noopener">Blog post<ExternalLinkIcon size={12} className="external-mark" /></a>, about.gitlab.com</li>
              <li><a href="https://docs.gitlab.com/user/glql/" target="_blank" rel="noopener">Documentation<ExternalLinkIcon size={12} className="external-mark" /></a>, docs.gitlab.com</li>
            </ul>
            <p>The scorecard run and the research studies behind these decisions sit in confidential GitLab issues and epics, so they cannot be linked here.</p>
          </div>

        </div>{/* /case-study-main */}
      </section>
    </CaseStudyLayout>
  );
}
