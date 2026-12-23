import type { ReactNode } from "react";
import { CaseStudyLayout } from "@/components/case-study-layout";
import { HireupMark } from "@/components/scene-marks";

/**
 * Body of the bringing-visibility-to-workers-status case study, without the route chrome.
 *
 * Lives apart from the route so the same content can render inside the work
 * panel on the home page. `breadcrumb` is a slot the route fills and the
 * panel leaves empty, since it doesn't belong beside the index.
 */
export function BringingVisibilityToWorkersStatusContent({
  breadcrumb,
}: {
  breadcrumb?: ReactNode;
} = {}) {
  return (
    <CaseStudyLayout
      icon={<HireupMark size={36} />}
      client="Hireup"
      title="I took inactive workers out of search so clients could reach people who reply"
      contribution="I proposed switching availability off after 30 days without activity. I redesigned how workers see and change their status, and planned the messages that warned them first."
      result="46% of inactive workers logged back in. By the end of the trial, about 99% of clients in the experiment group were messaging active workers."
      resultNote="Figures changed to protect Hireup’s data. Direction and scale are accurate."
      meta={[
        { label: "Role", value: "Principal Product Designer" },
        { label: "Project type", value: ["Growth", "New feature"] },
        { label: "Platform", value: ["iOS", "Android"] },
      ]}
      stats={[
        { value: "99%", label: "of clients messaging active workers" },
        { value: "46%", label: "of inactive workers logged back in" },
        { value: "2×", label: "workers who opened My Account and updated their availability" },
      ]}
      statsNote="Figures changed to protect Hireup’s data. Direction and scale are accurate."
      chapters={[
        { id: "hireup-problem", label: "Why weren’t workers replying?" },
        { id: "hireup-decision", label: "Off after 30 days" },
        { id: "hireup-returning", label: "Switch them back on?" },
        { id: "hireup-toggle", label: "Why not the home screen?" },
        { id: "hireup-badge", label: "A status on every screen" },
        { id: "hireup-rollout", label: "Warning people first" },
        { id: "hireup-results", label: "What changed" },
        { id: "hireup-learned", label: "What I took from it" },
      ]}
      link={{ href: "https://hireup.com.au", label: "hireup.com.au" }}
      hero={
        <img src="/images/hireup-status-badge.webp" width={1862} height={836} alt="The worker home screen with the status badge beside the avatar: not open for work on the left, open for work on the right" />
      }
    >
      <section className="section case-study-content">
        <div className="case-study-main">

        {breadcrumb}

          <div className="cs-intro">
            <p>Hireup is Australia’s largest disability support marketplace. A person who needs support finds a worker, writes to them and waits. Clients kept writing to workers who had stopped using the app, and never heard back.</p>
          </div>

          <div className="case-study-section">
            <h2 id="hireup-problem">Why weren’t workers replying?</h2>
            <p>Many had stopped using the app while their profile still said they were open for work.</p>
            <p>I sent workers a short survey. Most had set their status to open during onboarding and never touched it again. Some left it open in case the right job came along.</p>
            <p>Changing it was also hard. Workers had to tap their avatar, scroll through My Account to find My Availability, and switch it there.</p>
            <img src="/images/62fdcd93d56ca3a042cc5291_current-flow.gif" alt="The old flow: avatar, then My Account, then My Availability, then the switch" className="img-xs" />
            <img src="/images/62fb7e3f6533969785087587_Current-experience.png" alt="The screens a worker passed through to change their availability before the redesign" />
            <p>Fewer than 1 in 10 workers who opened My Account went on to update it.</p>
            <img src="/images/62fc2b5863456152bfa022e5_flow-report.png" alt="Flow report before the redesign: most workers who opened My Account never reached Update availability" />
          </div>

          <div className="case-study-section">
            <h2 id="hireup-decision">Switching availability off after 30 days</h2>
            <p>I proposed switching a worker’s availability off after 30 days without activity. They would leave client search until they switched it back on.</p>
            <p>The business was worried about losing available workers, and that was the real cost. Clients would see fewer people. I thought it was worth it, because the people they did see were more likely to reply.</p>
            <p>The PM and the data team agreed, and we went ahead. A warning went out at 25 days, so workers had time to come back first.</p>
          </div>

          <div className="case-study-section">
            <h2 id="hireup-returning">Should we switch them back on automatically?</h2>
            <p>I could see a second problem coming. I asked the data team about workers who come back, and they showed a large spike every January and February. Those workers would return switched off without knowing it, and miss out on work.</p>
            <img src="/images/62fc0f9fc79dbff73d588373_Reactivation-metrics.png" alt="Reactivations of inactive support workers, peaking in January and February" />
            <p>Some on the team suggested switching returning workers back on automatically. I argued against it. Opening the app doesn&rsquo;t mean you want work, in the same way that logging in to LinkedIn doesn&rsquo;t mean you want your profile to say &ldquo;open to work&rdquo;. Workers needed a status they could see and change themselves.</p>
          </div>

          <div className="case-study-section">
            <h2 id="hireup-toggle">Why not put the switch on the home screen?</h2>
            <p>The PM wanted the switch in a new home screen module, one tap away. I argued for keeping it in My Account, for three reasons.</p>
            <ul>
              <li>Workers already look for settings there. A second switch means two places to check.</li>
              <li>The home screen has one question to answer: what is my status right now? A small badge can do that on every page.</li>
              <li>If one setting earns a home screen module, every future setting will ask for one.</li>
            </ul>
            <p>The team agreed.</p>
            <img src="/images/62fb817e7d3362906fa43868_My-Account.png" alt="My Account with the availability card at the top" />
            <p>I also rewrote the labels. &ldquo;Looking for support work&rdquo; became &ldquo;You are open for work&rdquo;, with a line underneath that says what it means: your profile appears in search and you receive job alerts.</p>
            <img src="/images/62fc90125c97db0ee5c84b53_open-for-work---not-open-for-work.gif" alt="The availability card switching between open for work and not open for work" className="img-xs" />
            <img src="/images/62fc52776345612371bb29d8_My-account---thought-process.png" alt="Iterations of the My Account availability card" />
            <p className="img-caption">How the availability card changed through testing and critique.</p>
          </div>

          <div className="case-study-section">
            <h2 id="hireup-badge">A status you can see from every screen</h2>
            <p>Next to the worker&rsquo;s avatar at the top of every main page, a small badge shows their status. It uses the same bag icon as jobs in the rest of the app, so workers recognise it without having to learn it.</p>
            <img src="/images/62fbe16ca13a8d3ee01e9078_Home-page---thought-process.png" alt="Iterations of the status badge" />
            <p className="img-caption">How the badge changed through testing and critique.</p>
            <p>I checked each build with the engineers.</p>
            <img src="/images/62fc5222cf2458417e3c4205_Final-design.png" alt="The final design across the home screen and My Account" />
            <img src="/images/62fc9b36aee467542d9116cf_final-design.gif" alt="Prototype: a worker checks their status and switches it on" className="img-xs" />
          </div>

          <div className="case-study-section">
            <h2 id="hireup-rollout">Warning people before we switched them off</h2>
            <p>Nobody should find out by missing a job. With the marketing team, I planned a warning by push, SMS and email after 25 days without activity, then a notice at 30 days when availability went off.</p>
            <img src="/images/62fc4c700a231f91c8fcf134_Implementing-the-solution.png" alt="The warning and switch-off messages sent to inactive workers" className="img-md" />
            <p>Some people would miss those messages, so a “What’s new” screen explained the change when they next opened the app.</p>
            <img src="/images/62fc51dad208697fbaaaf774_whats-new.png" alt="The What's new screen shown to returning workers" />
            <p>We released to cohorts, with a control group of workers in Sydney and Melbourne.</p>
          </div>

          <div className="case-study-section">
            <h2 id="hireup-results">What changed</h2>
            <p>I changed the figures to protect Hireup&rsquo;s data. The direction and scale of each change are accurate.</p>
            <p>In the experiment group, about 99% of clients were messaging active workers by the end of the trial.</p>
            <p>46% of inactive workers logged back in.</p>
            <img src="/images/62fc4eb12b9343326b9c9ecc_first-results.png" alt="Share of inactive workers who logged back in" className="img-small" />
            <p>Twice as many workers who opened My Account went on to update their availability.</p>
            <img src="/images/62fc1ff1d055b02593cac784_flow-report-future.png" alt="Flow report after the redesign, with more workers reaching Update availability" />
            <p>Response and connection rates both rose in the experiment group, while the control group&rsquo;s fell.</p>
            <img src="/images/62fc1fc75683e24e4d73f378_Response-rate.png" alt="Response rate before and after, control and experiment groups" className="img-small" />
            <img src="/images/62fc1fbd85376430031ca998_Connection-rate.png" alt="Connection rate before and after, control and experiment groups" className="img-small" />
          </div>

          <div className="case-study-section">
            <h2 id="hireup-learned">What I took from it</h2>
            <p>People set a status once and forget it. Asking them to keep it up to date wasn’t enough, so the product had to help: switch it off when they stop using the app, and show it on every screen when they come back.</p>
          </div>

        </div>
      </section>
    </CaseStudyLayout>
  );
}
