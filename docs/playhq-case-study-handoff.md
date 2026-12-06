# PlayHQ design system case study: handoff

Status on 4 Dec 2026: **unhidden in the code, not committed or pushed**. Alex asked for it to lead the home page hero.

## Where it shows

- Home hero, first of three: Agentic design system, GLQL, Hireup (`src/app/page.tsx`). Flow prototype left the hero.
- Its hero scene is `src/components/agentic-scene.tsx`: a plain-English ask is typed, the AI builds a card into the product screen, then the Gaps control shows a red box (not in the design system) and a blue box (needs back-end data). The small thumbnail in `work-vignette.tsx` is the same idea in bars.
- Work history: its own role above GitLab, named for the project ("Agentic design system", 2026 – Present), not the client. The study's own title and body still say PlayHQ.
- To hide it again: set `DRAFT = true` in `src/app/work/playhq-design-system/page.tsx`, add `draft: true` to the role in `work-history.tsx`, and make the panel-registry entry dev only.

## Files

- `src/components/case-studies/playhq-design-system.tsx`: the study, four chapters.
- `src/components/case-studies/playhq-diagrams.tsx`: three diagrams drawn in code (`SourceViewsDiagram`, `PrototypeAnatomyDiagram`, `RedBoxFlowDiagram`).
- `src/app/globals.css`: `.pds-*` styles at the end of the file. `--pds-red` and `--pds-blue` are intentional non-token colours.
- `src/content/work.ts`: the `playhq` entry (card title, tagline, outcome).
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

- What makes it "not good enough". He has not said yet. Ask before reworking.
- The 26 Nov 2026 date for the sales demo restyle comes from a file's modified date and is unconfirmed.
- "The work cannot merge while a box remains" and the Review and Merge steps in the workflow diagram may break the "never prototype, then merge" rule.
- The blue box example in the anatomy diagram is generic. No recorded case was found.
- Whether the anatomy diagram should be a real capture of a prototype instead of a drawing.
- The study is four chapters and four figures. The original brief was a one-screen read.
- Role order: PlayHQ sits below Side projects and above GitLab.
- Propel (the agency) is not mentioned. The résumé and home page are untouched.
- The demo screenshots are 1x and look soft on retina screens.

## Not yet verified

- The thumbnail's hover animation.
- The diagrams inside the side sheet.
- Hover and focus states.
- The anatomy diagram on a phone after the last clipping fix (measured, not screenshotted).
- The flow diagram and the toggle after they moved to chapter four.
