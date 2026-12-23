# PlayHQ design system case study: handoff

Status on 14 Dec 2026: live behind the study password. Retold as a design engineering case study on 14 Dec 2026 (not committed). Alex asked for it to lead the home page hero.

## Where it shows

- Home hero, first of three: Agentic design system, GLQL, Hireup (`src/app/page.tsx`). Flow prototype left the hero.
- Its hero scene is `src/components/agentic-scene.tsx`: a plain-English ask is typed, the AI builds a card into the product screen, then the Gaps control shows a red box (not in the design system) and a blue box (needs back-end data). The small thumbnail in `work-vignette.tsx` is the same idea in bars.
- Work history: its own role above GitLab, named for the project ("Agentic design system", 2026 – Present), not the client. The study's own title and body still say PlayHQ.
- To hide it again: set `DRAFT = true` in `src/app/work/playhq-design-system/page.tsx`, add `draft: true` to the role in `work-history.tsx`, and make the panel-registry entry dev only.

## Files

- `src/components/case-studies/playhq-design-system.tsx`: the study, seven chapters: the failed test, the test method, four decisions, the prototype, the shared styles, what shipped, what I'd build next. The hero is the film (`playhq-film.tsx`), a re-enactment drawn in code, not a recording of a real run.
- `src/components/case-studies/playhq-diagrams.tsx`: three diagrams drawn in code (`SourceViewsDiagram`, `PrototypeAnatomyDiagram`, `RedBoxFlowDiagram`). `SourceViewsDiagram` sits under the intro and is the architecture diagram: sources, rebuild, views, then on every build the agent and the guardrails. The flow diagram's last step is Share, not Merge.
- `src/app/globals.css`: `.pds-*` styles at the end of the file. `--pds-red` and `--pds-blue` are intentional non-token colours.
- `src/content/work.ts`: the `playhq` entry (card title, tagline, outcome). Tagline since 14 Dec 2026: "Closing the gap between design and code, so anyone on the team can prototype with the product's real components." Outcome: "Design engineering · Prototypes built directly from repo", two pills (Alex, 14 Dec 2026).
- `src/components/work-vignette.tsx`, `work-vignette-kinds.ts`: the `playhq` thumbnail scene.
- `public/images/playhq-ds-admin-current.png`, `-admin-proposed.png`, `-portal-current.png`, `-portal-proposed.png`: the admin and participant portals before and after the proposed single token set, on mock data. From Alex's `playhq-vision` export. Alex confirmed on 4 Dec 2026 the token set is his to show.
- `public/images/playhq-ds-proto-*.png`: six captures of the admin portal "Dashboard summary cards" prototype on mock data (product, bar, gaps shown, red close-up, blue close-up, red fixed), taken 4 Dec 2026 by the skill's own red and blue boxes, none drawn by hand. Source: `~/Developer/playhq-vision/export/case-study-shots/`. They replace the drawn anatomy diagram in the prototype chapter; `PrototypeAnatomyDiagram` is still in `playhq-diagrams.tsx` but unused.
- `public/images/playhq-ds-demo-before.png`, `playhq-ds-demo-after.png`: a sales demo before and after the system restyled it, on fictional data. Alex confirmed these are cleared for public use.

## Decisions Alex has made

- Audience is hiring managers. Lead angle: test discipline that came from one failed run.
- Name PlayHQ and include costs. Role title is "Design System Lead".
- Images should communicate the system, not show PlayHQ's UI. Diagrams are drawn in code.
- Keep one small before and after as proof.
- Alex designed and built this alone. Do not credit PlayHQ's AI engineer or anyone else for decisions or work, and keep office politics out of the copy. The retire-then-return story (skill retired 5 Nov, docs-only run drifted 9 Nov, prototype skills shipped as a plugin from 12 Nov) is told as Alex's own test and correction.
- The study must show the tool's full potential: the prototype frame and its controls, the red and blue boxes and why they exist, and that prototypes are built from the product's real React components, not throwaway HTML.

## Design engineering retell (14 Dec 2026)

Input came from the session where Alex prepared a five minute talk for Netwealth's technology leaders. The talk's conclusion, which the home page line echoes: code is becoming part of design, and the distance between design and code got much shorter.

- The study now leads with the system and its decisions. Depth comes from decisions and evidence, never from steps someone could copy. No real code. If Alex ever wants code on the page, it must be a small demo on fictional data, and Propel owns the method, so he checks with Propel first.
- Keeping the code as the source of truth was Alex's call. When PlayHQ's engineering offered a new design system library (4 Nov 2026), he kept the code. Never write that engineering pushed him to code.
- The purple button turned up while Alex set up the PMs' machines in the last week, the day before the handover meeting, not after handover.
- Never say engineers ship a prototype instead of rebuilding it. Prototype branches are blocked from merging by design.
- Numbers on the page and their counting rules:
  - 38% fewer AI tokens: guide in the code (DESIGN.md v2) against the instructions the AI had to load (skill v1.1). Rule: all tokens (input, output, cache reads and writes, from `modelUsage` in the last result) of the 6 valid runs a side, 2 e-scoring jobs x 3, same prompts and model, 1 to 2 Nov 2026. 46.5M against 28.6M, 38.5% less; by job 41% and 37%. It is not "against no design system": there one job was level and the other swung on a single run.
  - Removed on 24 Dec 2026 at Alex's request: 9 to 70 minutes, and every dollar figure.
  - 0 differences across 216 style values rebuilt from the code (round-trip test, 29 Oct 2026).
  - 4 of 4 checks on the e-scoring brief, 8 of 8 in the admin portal.
  - 591 uses of retired parts across the three web products (scan, 27 Oct 2026).
  - Design docs merged in all four product repos by 25 Nov 2026.
- Not used yet: maturity 1.2 to 1.3 of 4 on the Sparkbox model (27 Oct 2026 audit). It needs the model explained to mean anything.

## Writing rules (Alex, 4 Dec 2026, these win over the fact base's "absolute dates" rule)

- Plain words a nine year old could follow.
- Say what happened. Never point at an event by its date, run number or version ("the 9 Nov run").
- Keep the method light enough that nobody could rebuild the system from the page.

## Rules for the copy

The facts come from the engagement's plan-vs-actual fact base (in Alex's local PlayHQ design system repo, `docs/plan-vs-actual.md`). Its rules apply to everything written here:

- Process and decisions only. No code, token names or values, private component names, ticket content or ticket keys.
- Products by name (e-scoring, admin portal, participant portal, mobile apps), never repo names.
- People by role, never by name.
- A number never travels without its counting rule.
- Do not turn "Not recorded" or "Not found" into a story. Ask Alex.
- Never describe the path as "prototype, then merge".
- Plain English, absolute dates, no em dashes.

## Asked for, not done yet

- The 3D lab scene at `/lab/blocks` was a test. Alex said it is not good enough for the portfolio.

## Directions Alex rejected

- A before and after of two e-scoring screens (netball and beach volleyball): no visible difference.
- A before and after of two agent runs on the admin portal: both looked bad.
- Cropping the sidebar out of a screenshot.

## Open questions for Alex

- The hackathon prototype is on the page (What shipped) since 14 Dec 2026, drafted without a date, names or the feature. Alex still to confirm the wording.
- Whether to label the film as a re-enactment, as Alex did in his talk. Not added yet.
- Card label "Agentic design system · 2026" differs from the other cards, which name the company. Kept as Alex's choice; ask before changing it to "PlayHQ · 2026".

- What makes it "not good enough". He has not said yet. Ask before reworking.
- The 26 Nov 2026 date for the sales demo restyle comes from a file's modified date and is unconfirmed.
- The blue box example in the anatomy diagram is generic. No recorded case was found.
- Whether the anatomy diagram should be a real capture of a prototype instead of a drawing.
- The study is now seven chapters. The original brief was a one-screen read.
- Role order: PlayHQ sits below Side projects and above GitLab.
- Propel (the agency) is not mentioned. The résumé and home page are untouched.
- The demo screenshots are 1x and look soft on retina screens.

## Not yet verified

- The thumbnail's hover animation.
- The diagrams inside the side sheet.
- Hover and focus states.
- The anatomy diagram on a phone after the last clipping fix (measured, not screenshotted).
- The flow diagram and the toggle after they moved to chapter four.
