# Plan: from 2-4 to a 9 out of 10 pipeline (Dec 1, 2026)

**Bar (Chase):** a 35-year-old staff PM hiring manager opens it and sees something Apple, Anthropic and Figma could have made together. Chase rates today 2 to 4 of 10.
**Constraints:** tokens are limited; the job search comes first (see `pmo/job-hunt/tracker.md`). So every item below is ranked by visible impression per token, has a cap, and ends at a stop point.

## What the hiring manager actually sees (the 5-minute path)
1. A chat box that turns a few sentences into an app (MVP-o-matic front door).
2. One generated app on a phone that looks like a real consumer product.
3. A catalog (Storybook) that looks like a design system, not a dump.
4. One honest eval case study ("I measured my own pipeline; it said not proven; here is why and what I changed").
Anything outside these four is invisible and waits.

## Decision (Chase, Dec 1): the base is for mainstream consumers
- Building Blocks follows real standards. Verified today from the W3C page: WCAG 2.2 target size minimum is 24 CSS px (AA) and enhanced is 44 (AAA); text contrast 4.5:1 (AA) and 7:1 (AAA); non-text contrast 3:1. Apple HIG (44 pt) and Material 3 (48 dp) pages are script-rendered and could not be read here, so those two numbers are **unverified** until a thread reads them another way.
- Baseline: 44 pt targets, 4.5:1 text, 3:1 controls, text scales with the phone. This is already the v2 rule.
- **Easy view moves out of the base** into an opt-in layer (`/easy`: 48 pt, 17 pt and up, 7:1) that only Hearth turns on. Extensible later, not built further now.
- Past graders and rubrics were Hearth-biased. They are re-aimed at the hiring-manager persona (W1).

## Workstreams, in order
| # | Work | Owner thread | Visible payoff | Cap | Stop point |
|---|---|---|---|---|---|
| W1 | **Re-aim the grader.** New rubric written from the persona and the standards above (Apple, Material, WCAG), frozen before measuring. Rerun the v1-to-v2 pairwise with 3 votes. Chase marks the daily taste sheet (replaces the 20 blind pairs, Dec 2); grader agreement: pending until the sheet backs a number. | Building Blocks v1-to-v2 thread | Turns "not proven" into a real answer; becomes the case study | 1 rerun, about 90 grader calls | Verdict written. No third rerun. |
| W2 | **Easy view out of the base.** Split into the opt-in layer, Hearth enables it, golden tokens updated, UX-R16 (dark danger badge) fixed. | Building Blocks thread | Base looks like a mainstream kit | 1 PR plus a Hearth import PR | Both merged on green |
| W3 | **One hero app.** Run MVP-o-matic on one consumer idea, then review rounds on phone screenshots only (staff-pm ranks, ux-reviewer re-aimed, fix P1 and up). Stop at no P1, even if not perfect. | New thread after W1 | The thing they judge in 5 seconds | 3 review rounds | Round 3 done or no P1 left |
| W4 | **Showcase.** Storybook catalog polish (one landing page, light and dark), a 60-second capture of chat to app, README top screen. | New thread after W3 | The first impression | 1 PR per repo | Chase reviews screenshots |
| W5 | **Case study.** One page: the bet, the eval loop, the grader bias, the fix, the numbers, the limits. Reuse `docs/cycles/building-blocks/V1-V2.md` and the evals explainer thread. | positioning agent | The staff-AI-PM proof | 1 doc, 1 LinkedIn post | Chase approves |
| W6 | **Portfolio hook.** Three storefront rows (MVP-o-matic, Building Blocks, case study). Waits for Chase to lift the Polish Freeze. | Portfolio thread | Where recruiters land | 1 PR | Chase's go (merge to main deploys) |

## Cut list (explicitly not now)
gluestack integration; the old-way versus MVP-o-matic A/B; new components beyond the open gaps; new agents; Hearth native work; any hidden product; further grader rubrics beyond the one in W1; nightly runs unless Chase turns them on.

## Budget and gates
- Whole plan: about 3 working days of agent time, then back to applications. Checkpoint after W1 and after W3: Chase sees one screenshot set and one number, and says go or stop.
- If a workstream hits its cap, it stops and reports; no extra rounds without a card.
- Claim only what logs and scores show. Hearth is not changed except to enable Easy view.

## Risks
- The pairwise question rewards bigger controls; the new rubric must say so explicitly or v1 wins again for the wrong reason.
- Fewer than 20 of Chase's marks means no claim beyond "model-graded".
- Real-phone, VoiceOver and TalkBack checks are not yet done anywhere; W3 needs one Expo Go look by a person.
