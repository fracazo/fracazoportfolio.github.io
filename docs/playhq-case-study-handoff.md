# PlayHQ design system case study: handoff

Status on 30 Nov 2026: **draft, hidden**. Alex reviewed it and said it is not good enough to publish. The work is committed so another agent can continue.

## How it is hidden

- `src/components/work-history.tsx`: the PlayHQ role has `draft: true`. Draft roles are filtered out, so nothing on the home page, `/work` or the timeline links to it.
- `src/app/work/playhq-design-system/page.tsx`: `DRAFT = true`. In a production build the route 404s and the study's text is left out of the bundle. In dev it renders as normal, with `noindex`.
- `src/components/panel-registry.ts`: the side sheet entry is registered in dev only.

Checked with `npm run build`: the exported page is the 404, and no study text is in `out/`. Two things still ship: the `.pds-*` CSS rules and the two demo images in `public/images/`.

To view it: run the dev server and open `/work/playhq-design-system`. To see it in the work history, remove `draft: true` from the role locally.

To publish (only when Alex says so): set `DRAFT = false`, remove `draft: true` from the role, and make the panel registry entry unconditional.

## Files

- `src/components/case-studies/playhq-design-system.tsx`: the study, four chapters.
- `src/components/case-studies/playhq-diagrams.tsx`: three diagrams drawn in code (`SourceViewsDiagram`, `PrototypeAnatomyDiagram`, `RedBoxFlowDiagram`).
- `src/app/globals.css`: `.pds-*` styles at the end of the file. `--pds-red` and `--pds-blue` are intentional non-token colours.
- `src/content/work.ts`: the `playhq` entry (card title, tagline, outcome).
- `src/components/work-vignette.tsx`, `work-vignette-kinds.ts`: the `playhq` thumbnail scene.
- `public/images/playhq-ds-demo-before.png`, `playhq-ds-demo-after.png`: a sales demo before and after the system restyled it, on fictional data. Alex confirmed these are cleared for public use.

## Decisions Alex has made

- Audience is hiring managers. Lead angle: test discipline that came from one failed run.
- Name PlayHQ and include costs. Role title is "Design System Lead".
- Images should communicate the system, not show PlayHQ's UI. Diagrams are drawn in code.
- Keep one small before and after as proof.
- The study must show the tool's full potential: the prototype frame and its controls, the red and blue boxes and why they exist, and that prototypes are built from the product's real React components, not throwaway HTML.

## Rules for the copy

The facts come from the engagement's plan-vs-actual fact base (in Alex's local PlayHQ design system repo, `docs/plan-vs-actual.md`). Its rules apply to everything written here:

- Process and decisions only. No code, token names or values, private component names, ticket content or ticket keys.
- Products by name (e-scoring, admin portal, participant portal, mobile apps), never repo names.
- People by role, never by name.
- A number never travels without its counting rule.
- Do not turn "Not recorded" or "Not found" into a story. Ask Alex.
- Never describe the path as "prototype, then merge".
- Plain English, absolute dates, no em dashes.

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
