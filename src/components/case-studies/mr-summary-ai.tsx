import type { ReactNode } from "react";
import { CaseStudyLayout } from "@/components/case-study-layout";
import { OpeningVideo } from "@/components/opening-video";
import { ExternalLinkIcon } from "@/components/icons";
import { TanukiMark } from "@/components/scene-marks";

/**
 * Body of the mr-summary-ai case study, without the route chrome.
 *
 * Lives apart from the route so the same content can render inside the work
 * panel on the home page. `breadcrumb` is a slot the route fills and the
 * panel leaves empty, since it doesn't belong beside the index.
 */
export function MrSummaryAiContent({
  breadcrumb,
}: {
  breadcrumb?: ReactNode;
} = {}) {
  return (
    <CaseStudyLayout
      icon={<TanukiMark size={36} />}
      client="GitLab merge request summaries"
      title="I moved AI from the reviewer to the author"
      contribution="I mapped the review cycle, found that people didn’t trust the summaries or feel in control of them, and recommended giving the feature to the author."
      result="Three versions released, the first inside GitLab. In the last one, authors can edit, redo or delete the summary. We switched off the earlier ones."
      meta={[
        { label: "Role", value: "Product Designer" },
        { label: "Project type", value: ["Experiment to product", "AI feature"] },
        { label: "Platform", value: ["GitLab SaaS", "Self-managed"] },
      ]}
      chapters={[
        { id: "mr-challenge", label: "The obvious idea" },
        { id: "mr-v1", label: "Useful, but too late" },
        { id: "mr-v2", label: "Before the review starts" },
        { id: "mr-trust", label: "Why didn’t people trust it?" },
        { id: "mr-role", label: "AI in the wrong role" },
        { id: "mr-success", label: "How do you measure trust?" },
        { id: "mr-learned", label: "What I’d keep" },
      ]}
      hero={
        <OpeningVideo
          src="/images/mr-summary-author.mp4"
          poster="/images/mr-summary-author-poster.jpg"
          width={1600}
          height={800}
          label="The final design: on the new merge request form, the author selects Summarize my code changes, AI writes a summary into the description, and the author can regenerate or save it"
        />
      }
    >
      <section className="section case-study-content">
        <div className="case-study-main">

        {breadcrumb}

          <div className="cs-intro">
            <p>A reviewer opens a merge request, and the description no longer matches the code. The obvious fix was an AI summary for the reviewer. We built it, and people didn’t trust it. I recommended giving the AI to the author, who knows the code and can correct it.</p>
          </div>

          <div className="case-study-section">
            <h2 id="mr-challenge">What if the obvious idea is wrong?</h2>
            <p>A merge request holds changes across many files, and its description explains why. As the review goes on, the code changes and the description goes stale.</p>
            <p>I found one of the longest merge requests in GitLab’s history, with a huge description, dozens of changed files and weeks of comments. Getting up to speed on it was real work. A short AI summary looked like the answer.</p>
            <p>I was the product designer on the Code Review team. Before designing anything, I mapped every step between author and reviewer, from draft to merge, so we could choose where AI belonged.</p>
          </div>

          <div className="case-study-section">
            <h2 id="mr-v1">The summary was useful, but it came too late</h2>
            <img src="/images/merge-request-changes-summary-ai.gif" alt="A quick action in the comment box that posts an AI summary of the changes as a comment" className="gitlab-contrib-img" />
            <p>We started inside GitLab with the simplest version, a command in the comment box that posted a summary as a comment. People found the content helpful.</p>
            <p>But summaries were scattered across the page, with nothing to say who asked for them. And by the time someone reached the comment box, they had already read the whole description.</p>
          </div>

          <div className="case-study-section">
            <h2 id="mr-v2">Getting it there before the review starts</h2>
            <p>I used the map to pick a better moment. Reviewers got the summary in their to-do item and email when a review was requested. On the page, a side drawer kept a dated history, labelled as experimental and written by AI.</p>
            <img src="/images/review_cycle_flowchart.png" alt="The review cycle from draft to merge, with the points where AI could help marked" className="gitlab-contrib-img" />
            <div className="wiki-cc-video">
              <div className="wiki-cc-video-embed">
                <iframe width="100%" height="100%" src="https://www.youtube.com/embed/fwTfD7EpbvA" title="UX Showcase: Summarize my merge request with AI" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>
              </div>
              <p className="glql-video-caption">A UX Showcase presenting the first experiment&rsquo;s results, the review cycle map with the points where AI could help, and the second iteration: to-do notifications and the summary side drawer.</p>
            </div>
            <img src="/images/To_do_list_-_summary.png" alt="A to-do item for a requested review, with the AI summary of the merge request" className="gitlab-contrib-img" />
            <img src="/images/MR_-_Summary_notes_-_side_drawer.png" alt="The summary notes side drawer on the merge request page, listing AI summaries in date order, labelled Experimental" className="gitlab-contrib-img" />
            <p>I had designed a view that showed only the latest summary. The team shipped a plain dated list first, to test the idea before adding more. That was the right call.</p>
          </div>

          <div className="case-study-section">
            <h2 id="mr-trust">Why didn’t people trust it, even when it was right?</h2>
            <img src="/images/merge_request_ai_summary.gif" alt="The AI summary shown on the merge request page next to the author's own description" className="gitlab-contrib-img" />
            <p>Once the summary sat on the merge request page itself, new feedback came in: the summaries were often wrong. We improved the prompts several times, and they still weren&rsquo;t reliably right. I recorded a walkthrough for the team with the workflow problems and my recommendation, then ran a broader survey to test it.</p>
            <div className="wiki-cc-video">
              <div className="wiki-cc-video-embed">
                <iframe width="100%" height="100%" src="https://www.youtube.com/embed/yLQDJKmplVc" title="Recommendations for AI feature: Summarise changes in a Merge Request" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>
              </div>
              <p className="glql-video-caption">My walkthrough for the team: the workflow problems, what users told us, and the recommendation to move from a reviewer-facing summary to helping the author write.</p>
            </div>
            <p>The survey confirmed two problems that better prompts couldn&rsquo;t fix:</p>
            <ul>
              <li><strong>No trust.</strong> People didn’t trust the AI summary even when it was right. With an AI summary next to a human description, they spent time checking one against the other.</li>
              <li><strong>No control.</strong> There was no way to edit, remove or regenerate the summary. It felt imposed: something added to their merge request that they hadn&rsquo;t written and couldn&rsquo;t take off.</li>
            </ul>
            <p>Even when the AI got it right, two texts covering the same ground meant more reading for no extra value. We had been confident that better prompts would make the summaries nearly perfect. If we had designed for the accuracy we really had, we could have got here sooner.</p>
          </div>

          <div className="case-study-section">
            <h2 id="mr-role">We had put AI in the wrong role</h2>
            <p>The real problem was a stale description. I recommended putting the help where the description is written.</p>
            <p>The new merge request form offers “Summarize my code changes”. The author decides whether to use it, then edits, redoes or removes the text before saving. The page has one description, checked by the person who wrote the code.</p>
            <p>Shipping that meant switching off what we had built: the summaries in to-dos and emails, and the one on the merge request page.</p>
          </div>

          <div className="case-study-section">
            <h2 id="mr-success">How do you measure trust?</h2>
            <p>With the reviewer version, AI text just appeared, so there was nothing to count. With the author version, two choices would show trust: an author asks for a summary, and then keeps it.</p>
          </div>

          <div className="case-study-section">
            <h2 id="mr-learned">What I’d keep</h2>
            <p>A correct answer can still feel imposed. People need to be able to ask for the AI’s text, change it and throw it away.</p>
          </div>

          <div className="case-study-section">
            <h2>Links</h2>
            <ul>
              <li><a href="https://gitlab.com/gitlab-org/gitlab/-/work_items/429882" target="_blank" rel="noopener">Add AI summary on a new merge request screen<ExternalLinkIcon size={12} className="external-mark" /></a>, the issue for the final, author-facing design</li>
            </ul>
          </div>

        </div>
      </section>
    </CaseStudyLayout>
  );
}
