# Handoff: PM tools
<!-- status
stage: live
goal: agent-team
milestone: PMT-M3
now: Standard-stack conversion plan drafted (docs/PLAN-STANDARD-STACK.md), approved Nov 28 (3 lanes); before that Studio Console hidden (Nov 18, PR open); before that Studio standard (Nov 1): ONBOARDING project-instructions block points at studio-agents docs/studio-standard.md; intakes filed in 6 product repos
next: Product repos add the status header from their intake issues; Chase merges the portfolio PR
waiting_on_chase:
  - Paste the ONBOARDING project-instructions block into each of the 7 projects once (Studio standard)
  - Merge the portfolio Studio Console PR (a merge to main deploys the site)
blockers:
  - Agent Roster stays empty until studio-agents #27 (cloud run-log hook) merges
-->

_Read this before starting work on this repo. Update it in the same commit whenever you make progress._

Updated: 2026-11-19 (board sweep of old threads; Studio standard: ONBOARDING paste points at studio-agents docs/studio-standard.md; ONBOARDING: cloud setup-script line merged; PR queue rule: PR QUEUE block in the project-instructions paste and STUDIO-STATUS; intro by role in TONE; Studio Console PMT-M3 scoped in PLAN.md; demo banner standard DEMO-BAR: slim Demo bar with a push-down drawer; intakes as GitHub issues, docs/INTAKE.md; story-keeper agent in ONBOARDING and the project-instructions paste; STACK.md: Role Radar on TypeScript; open-PR cleanup; STUDIO-STATUS refreshed; shared messenger library STU-DEC-1, AGPL-3.0, merged; security audit and kit merged; TypeScript: scripts and tests are .ts; studio refresh: agents by default in this repo; ONBOARDING: agents forced by CI, one refresh paste for every product; studio architect agent: ONBOARDING row, STACK.md gate; STACK.md: API row with GraphQL as an option; STUDIO-STATUS: Role Radar and Hearth demos, ccwatts intake, Charlie and Crew Clock; night shift: demo bar rename, 44px back link)

## Megascans asset guard (Dec 12)
- Chase (Dec 12): raw Quixel Megascans never go in a public repo (Fab EULA 5a, `fab.com/eula`); private repos are fine; the public site shows pure Megascans only as renders first, then a packed live build.
- Done: `scripts/asset-guard.ts` (`findLicensedAssets`) is wired into `npm run check:private`; it fails on any tracked file under a quixel, megascans or megaplants directory, and on fab/quixel/megascans manifest files. Tests in `tests/asset-guard.test.ts` (11, red then green, 3x).
- Next: Chase signs in to Fab once; the Abundance Town thread confirms formats and asks him to approve the starter list. Copy the guard into other public repos that will carry the site (abundance-town if public, the site repo).
- Decisions to review: none. Portfolio / public presence: none.

## Studio inventory (Dec 11)
- Chase: keep an inventory of everything built so the Sunday Dec 13 step-back can ask "what can we achieve with all these pieces".
- Done: `docs/inventory/pieces.json` (public registry, 49 pieces (Dec 13 refresh: asset guard, Gemini plan-review); Dec 11 evening additions: model caller, build/borrow/buy skill, Gemini visual pass; private registry now also holds the team channel, tuning kit, three.js and mock work, parked) renders to `docs/INVENTORY.md` via `node scripts/inventory.ts`; `npm test` fails if the registry is invalid or the Markdown stale; `--scan <dir of clones>` lists registered paths that vanished and new agents, skills or tools nobody listed. Private-repo and project-files pieces plus the experiment map (habit to chaos, effort, checkability, keep/park) live in the private project folder (`inventory/pieces-private.json` and generated `INVENTORY-FULL.md`), merged with `--extends docs/inventory/pieces.json`.
- Keep it current: a PR that adds, moves or retires a piece edits the registry in the same PR; the nightly tidy runs `--scan` and files gaps.
- Exact next step: Sunday morning ET the thread posts the step-back card (combinations, experiment map, 1-2 to keep).
- Decisions to review: verdict calls (keep the tornado episode, the active focus, and the forecast scoreboard; park the rest) are recommendations.
- Portfolio / public presence: none. Docs and a script only.

## Dependabot sweep (Dec 7)
Done: every open Dependabot PR was red. Causes: the handoff check (bump PRs don't touch HANDOFF.md) and, in pm-tools, `npm ci` failing on majors blocked upstream (eslint-plugin-react-native@5 peers eslint <=9; typescript-eslint@8 peers typescript <6.1). Dependabot now ignores eslint, @eslint/js and typescript majors here (`.github/dependabot.yml`); PRs #82, #95, #96 are closed as superseded. Next: drop the ignores when those plugins publish support.
## Rename check and repo consolidation checklist (Dec 7)
- Dec 7 sweep: `persona-twins` is now `stakeholder-twins` (refs fixed in studio-agents); `portfolio` is the Oct 21 rename to `holroydchase-afk.github.io`. Chase has not renamed the account yet; he will rename to `chaseholroyd` and consolidate tonight or tomorrow.
- Done: `docs/REPO-CONSOLIDATION-CHECKLIST.md` (grouping from Chase's rule: own repo only if an agent needs it or a PM or engineer would fork it; 7 public repos recommended, ref inventory, post-rename fix-up list). Nothing executed.
- Next: Chase renames, says "renamed"; one scripted fix-up pass; then consolidate. Decisions to review: grouping, keep history or start fresh, charlie and crew-clock placement.

## Mentor personas for plan review (Dec 3)
Done: `docs/reviewers/staff-pm-mentor.md` and `principal-engineer-mentor.md` added, README table updated. They are used by the studio-agents skill `plan-sanity-check` (separate PR there). In progress: studio-agents PR for the skill and checker. Next step: after that PR merges, run the check on most plans Dec 4 to Dec 11 (learning week), then one card to Chase. Decisions to review: none. Blockers: none.

## Taste sheet replaces blind pairs (Dec 3)
- Chase (Dec 2): the daily taste sheet replaces the 20 blind pairs as the calibration key; the "16 of 20 agree" claim is retired. Done: HANDOFF and `docs/PLAN-9-OF-10.md` W1 updated (intake #93). Docs only.
- Portfolio / public presence: none.

## Intake audit and nightly job (Dec 2)
- Chase: validate every open intake, then run intakes without him while he works on the job search. Done: audited 83 open intakes across 11 repos; closed about 45 as done, duplicate or moot (hidden products), labeled the rest (`needs-chase`, `paused`, `polish-freeze`); `docs/INTAKE-NIGHTLY.md` has the audit rules and a ready-to-paste prompt for other projects.
- In progress: the nightly scheduled task for Product Studio (runs check-only while the Dec 2 pause holds).
- Exact next step: Chase says go to lift the pause; other projects paste the prompt if they want the same job.
- Portfolio / public presence: none. Docs only.

## Plan to a 9 of 10 pipeline (Dec 1)
- Chase: Building Blocks, MVP-o-matic and agents are at 2 to 4 of 10 against a hiring-manager bar; base kit targets mainstream consumers, Easy view becomes a Hearth-only opt-in layer. Done: `docs/PLAN-9-OF-10.md` (six workstreams ranked by impression per token, caps, stop points, cut list).
- In progress: W1 (re-aim the grader and rerun the v1-to-v2 pairwise) and W2 (Easy view out of the base) in the Building Blocks thread.
- Exact next step: Building Blocks thread writes the persona rubric, freezes it, reruns the pairwise; Chase marks the daily taste sheet (it replaces the 20 blind pairs, Dec 2); grader agreement is pending until the sheet backs a number.
- Decisions to review: Apple 44 pt and Material 48 dp are unverified (pages need scripts); W6 portfolio rows wait for the Polish Freeze to lift.
- Portfolio / public presence: none. Docs only.

## Plan: one product at a time, stack review (Nov 30)
- Chase: do it like Hearth, one product at a time until up to snuff; check each product's stack; everything that can or should be React Native or web, the portfolio eventually; show quality and scale. Done: `docs/PLAN-STANDARD-STACK.md` has the run mode, per-product stack review (first read) and the "up to snuff" evidence pack. Three lanes are superseded.
- In progress: Hearth finishes first, ccwatts in flight second. Dad app spec only until ccwatts is signed off.
- Exact next step: Chase picks the order and stack calls S1 and S2 (card in the thread); then the Hearth evidence pack and stack review page.
- Decisions to review: S2 content-site stack (Vite vs Expo Router static), order.
- Portfolio / public presence: none. Docs only.

## Standard-stack plan updated for Building Blocks (Nov 30)
- Chase: Building Blocks is ready to use; give dependent plans and updated sizes. Done: `docs/PLAN-STANDARD-STACK.md` has a dependency table per plan and new sizes (total 16 to 24 agent days, was 20 to 28). Building Blocks main verified: all layers plus `create-app`; `/chat`, the v0.1.0 tag, GETTING-STARTED and a phone proof are still missing.
- In progress: lanes C (ccwatts took tokens from Building Blocks, RPG-1..4 merged) and D run in their own threads.
- Exact next step: build `/chat` in building-blocks (intake issue, not an edit from here); a person proves a generated app in Expo Go.
- Decisions to review: whether the ccwatts playground uses tokens and CSS only (default) or react-native-web components.
- Portfolio / public presence: none. Docs only.

## Standard-stack conversion plan (Nov 28)
- Chase: convert all storefront products, in series, to Building Blocks, React, TypeScript and Supabase/Expo/Backblaze where they fit, and do not veer until done. Done: `docs/PLAN-STANDARD-STACK.md` (SS-1..7 done test, order, per-product scope and done test, effort 23 to 32 agent days). Order proposed: Building Blocks, Hearth, dad app, MVP-o-matic, ccwatts, pm-tools tools, studio-agents, portfolio site last. Hidden products untouched.
- Reassessed (Chase, Nov 28, with the Building Blocks rules pasted): order unchanged, not yet approved. Step 0 shrinks to 2 to 3 days (building-blocks is through PR 16: state patterns, object store, tiles, media pieces on main; kit gaps, parseStored, withTimeout, fake backend, create-app remain). ccwatts no longer needs a web layer (tokens.json and themes.css exist). Total 20 to 28 days. Step 1 waits for Chase to say Hearth is done.
- Parallel option added (Chase, Nov 28): lanes A building-blocks, B Hearth, C studio CI template then ccwatts, pm-tools, site, D dad app spec and backend then app then MVP-o-matic. Critical path 10 to 12 days (about 2 weeks); max 3 lanes, 2 open PRs each. APPROVED (Chase, Nov 28): 3 lanes, same plan. Next: coordinator starts threads for lanes A, C, D; lane B waits for Chase to say Hearth is done.
- Exact next step: Chase answers the web-stack card and the job-hunt checkpoint date; then Hearth stack review page and evidence-pack numbers (finish Building Blocks: building-blocks issue 4 queue, then `create-app` and a minimal `/web` tokens layer) and set `next:` in this file's status header.
- Decisions to review: order; dad app first-release scope and repo name; which pm-tools tools stay visible.
- Portfolio / public presence: none. Docs only.

## Stop intakes stacking up (Nov 27)
- Chase: "How do we prevent them from stacking up like this" (23 open). Done: closed 5 superseded or moot portfolio intakes (#49, #55, #97, #98, #99) with comments; added four rules to docs/INTAKE.md (supersede means close, audits are reports, portfolio intakes batch into one PR per night, the Intake check closes done or moot items and labels stale after 7 days).
- Next exact step: change the scheduled "Intake check" prompt in each project to match; review the rest of the list (studio-agents #43 and pm-tools #59 look stale, unverified).
- Portfolio / public presence: none. Docs only.

## Studio inbox between projects (Nov 23)
- Chase: "couldn't we build an mcp so you can talk to the other coordinators". Already existed: intakes are GitHub issues labeled `intake` in the owning repo (docs/INTAKE.md, Oct 30) plus a 4x-a-day Intake check. Added: the INBOX rule (check every thread start and before asking Chase; replies are comments on the issue) in INTAKE.md and ONBOARDING block 1, and a line in studio-standard section 6. No MCP: pull via issues is enough; push would need a server. Next: intake issue in each product repo to adopt the INBOX line; Chase's one re-paste of ONBOARDING block 1 covers the project instructions.
- Portfolio / public presence: none. Docs only.

## Choice cards first (Nov 23)
- Chase: when he'd answer, approve or pick, post a choice card with the recommendation marked, not a copy-paste box; paste boxes only for text he must put outside the app. ONBOARDING block 1 and short form updated; studio-standard section 1 in studio-agents PR 145. Medium article idea (maximizing laziness) added to docs/IDEAS.md. Next: each product's project applies the new EFFORT text via update_project_settings (intake filed in each product repo).
- Portfolio / public presence: none. Docs only.

## Ask-less rule (Nov 23)
- Chase: never update settings, environments or repos by hand. ONBOARDING block 1 now has a SELF-CHECK BEFORE ANY ASK bullet and request-the-host-first honesty text; studio-standard section 1 matches. Intakes filed in every product repo. Next: product Intake checks adopt it; Chase re-pastes block 1 once per project.

## LinkedIn voice and posting rules (Nov 20)
- Chase (Nov 20): wants a LinkedIn brand and a posting habit. Done: `docs/linkedin-voice.md` holds the voice (casual, prolific, 1 to 2 lines, "Whipped up X. Fork it."), a review gate (a fresh reviewer checks voice and every claim before Chase sees a draft), the A/B rotation (small tools, then open source, every other day), and six drafts that passed review. Role Radar owns LinkedIn from here, because it knows which roles he is applying to.
- Next exact step: Role Radar writes his headline and About for the roles he is targeting, one step at a time, headline first. Then Chase posts the opener and slot 1.
- Waiting on Chase: the color palette tool's name and link; whether he has seen "Pontificating..." as a spinner word; years building on LLMs for the opener.
- Portfolio / public presence: none. Docs only; no live page or demo changes.

## Board sweep of old threads (Nov 19)
- Chase (Nov 19): mine the project's old threads for half-finished work and ideas. Done: read the blocked and unresolved threads (AI chat plan, PM shift research, Round out the site, Nudge and utility belt, Umami, studio opening standard, naming, homepage wrap-up) and added ten rows to the BOARD.md ideas list, deduped against what was there, plus a longer "needs Chase's call" list.
- Not put in this public repo on purpose: job-search threads and anything personal. They stay in the thread replies.
- Next exact step: the theme-and-skills thread adds the skills column and product theme to the product rows; each finished thread then updates its row.

## Ancillary tools list (Nov 20)
- Chase: one list of the small side tools (not the six products) that could mature into public, literally named repos like hero-backgrounds. Done: `docs/ANCILLARY-TOOLS.md` (table, top 3, paste-in ask for other projects) and a board section. Hearth's, Role Radar's, ccwatts' and Stakeholder Twins' lists merged Nov 20 (Cut-Open Palettes, live color tester, demo live-check and more); top 3 re-ranked. Stakeholder Twins is repo `cohort` for now (Chase renames it to `stakeholder-twins`).
- Next exact step: Chase pastes the ask into the other projects and brings the answers back; then pick which of the top 3 to mature first.

## Skills filter and names (Nov 20)
- Chase: the portfolio gets skill chips (a few on home, all on Built and building) that filter products. First round of the skills map approved; names dropped (no rename theme, Hearth and ccwatts keep theirs, new repos get literal names). Board rows added. Preview only; nothing on the live site.
- Next exact step: Chase looks at the filter preview, then a portfolio PR builds it for review. Open: names and stages for Nudge and the prototype docs.

## Hearth's way in every project (Nov 19, PR open)
- Chase: "i want everyone to behave the same." ONBOARDING's project-instructions paste gains an OPENING line: chief-of-staff intro plus plan line, then spec, tests, build, PR in order. Pairs with studio-agents standard section 2a. Chase pastes the updated block into each project (the thread's report has it).

## Studio board (Nov 19, PR open)
- Chase (Nov 19): wants one living place for product state and ideas so he never hunts old plan threads. Added `BOARD.md` (a row per product: stage, what exists, needs work, should exist, last reviewed; plus an ideas and plans list with idea/shaping/ready/building) and linked it from STUDIO-STATUS.md.
- Audit read each repo's HANDOFF, review docs and open PRs; nothing was run. Crew Clock's clone on main is older than its open PR (#41), flagged in its row.
- Next exact step: each thread updates its product's row when it finishes work; the weekly digest reads the board. Open: wire a check that BOARD.md rows are not older than their repo's last merge.

## Studio Console hidden (Nov 18, PR open)
- Chase (Nov 18): the Studio Console and Studio page use real data and are weak, so hide them for now. Done: the demo build now ships a "not public right now" stub at `/pm-tools/console/` (no app, no feed, no fonts) and the landing page no longer redirects to or links the console. It is off unless the repo variable `CONSOLE_PUBLIC` is `true`; `pages.yml` passes it to the build and only runs `npm run feed` when it is `true`. Nothing is deleted; Build Slate and the Roadmap sample demos stay up. Tests: `tests/console-hidden.test.ts` (CON-HIDE-1..4); existing console tests build with the console on.
- What the live console showed (public repos only, no emails): the goal list including "Land a Staff PM role, 3 applications a weekday", PR titles, and the decide list from each repo's HANDOFF.
- To show it again: set the repo variable `CONSOLE_PUBLIC` to `true` (Settings, Secrets and variables, Variables) and rerun the Pages workflow. A merge deploys the site.

## Interview flashcards template (Nov 14)
- Done: `templates/interview-flashcards/`, a one-page offline flashcard tool (Load deck, JSON decks, Got it / Again saved in the browser) with a fictional demo deck and a README prompt that builds a deck from a resume and posting. Real decks stay in `*.private.json` (gitignored). Not under `apps/` or `demo/`, so no live page or deploy changes.
- In progress: nothing. Next: Chase decides whether it becomes a Claude plugin later (he said "at some point"); a LinkedIn post draft was given to him in chat.
- Decisions to review: placed under `templates/` rather than a new `tools/` folder.
- Blockers: none.

## ux-reviewer sync (Nov 5)
- Chase asked whether the latest ux-reviewer is live and synced. It is live in studio-agents (d077fdf, Oct 31, with its 17 evals; evals stay in studio-agents). Done here: re-ran studio-agents `scripts/sync.sh ux-reviewer` (agent, review-rounds skill, `.claude/design-rules.md`) and `scripts/sync-tools.sh check-findings ux-rules`. Next: merge on green (agent and script files only, no deploy).

## Reviewer personas for Atlas (Nov 4)
- Chase (Role Radar thread): make every reviewer persona and the review process reachable by Atlas. Done: `docs/reviewers/` holds generic public personas (least tech-savvy user, recruiter on a phone, hiring manager, senior engineer) and `review-process.md`. The resume reviewers hold real rules and claims, so they stay in Role Radar's private project files; Atlas reads them via the private set Chase can open. Next: Atlas links `docs/reviewers/` from its hub; Role Radar's review-rounds and resume-refine skills get a pointer line (skill proposals go to Chase).

## Studio standard (Nov 1)
- Chase: "standardize ... put it in everyones intakes. I don't want to deal with it." studio-agents #39 adds `docs/studio-standard.md` (Product Studio + Hearth rules merged). Here: ONBOARDING's project-instructions block gains STANDARD (points at that file, so future rule changes don't need a re-paste) and BUILD (Hearth's test-first, versions from the vendor, ready only on the real target, deep not wide) lines, plus Hearth's "check every ask before sending". STUDIO-STATUS: one Waiting-on-Chase line (paste block 1 into all 7 projects) replaces the old onboarding/refresh-paste line. Intake issues filed: ccwatts #86, role-radar #69, energy-scanner #43, charlie #40, crew-clock #39, Hearth #91. CLAUDE.md gets the Studio standard line. Next: each project's Intake check adopts it; Product Studio confirms adoption in the digest.

## PR queue rule (Oct 31)
- Chase: PRs pile up across threads (Charlie had 6 to 8 open across 4) and merging them is an orchestration job. New PRs stay fine. ONBOARDING's STUDIO RULES paste gets a PR QUEUE block; STUDIO-STATUS gets a short "PR queue rule" section. Full rule in studio-agents `docs/session-rules.md` (paired PR). Chase, same day: threads merge their own PRs on green, oldest first; only a merge that changes a live demo or product waits for him. CLAUDE.md's merge line now matches (apps/demo changes still wait). Also Chase: every project calls Product Studio's chief of staff "Atlas" (OWNERSHIP RULE line in the paste, STUDIO-STATUS table). Next: Chase pastes the updated STUDIO RULES block into each project's instructions.

## qa-tdd refresh (Oct 31)
- Synced qa-tdd from studio-agents main (#31, #33): reports end with a ```qa block, it never fixes product code, flaky is never green. `scripts/check-qa-report.mjs` validates the block; CLAUDE.md gains "Relay qa-tdd's verdict as-is". Only qa-tdd and its checker were synced; the other agents' refresh is a separate studio refresh.

## Intro by role everywhere (Oct 31)
- Chase: some projects don't introduce themselves by role. The TONE line in ONBOARDING's project-instructions paste now covers every thread, chat and run report, with "Hi Chase, I'm Charlie's chief of staff" as the example; section 2 says the rule also ships in every repo's CLAUDE.md (paired studio-agents PR). Next: Chase pastes the STUDIO RULES block into each project's instructions so they're identical.

## Studio Console (Oct 31, PMT-M3)
- PMT-M3.4 (Oct 31): studio-agents #34 merged (status header template + warn-only check). This HANDOFF has the header. Intake issues filed: role-radar #64, ccwatts #78, energy-scanner #40. Hearth, charlie and crew-clock still need theirs (this thread can't reach those repos); the text is in `/mnt/project-files/pmo/intakes/2026-10-31-status-header.md`.
- PMT-M3.5 (Oct 31): `/pm-tools/` now redirects to the console and lists Build Slate and the roadmap as archived demos (nothing deleted); demo bars say "← Studio Console"; the console back link is "← Chase Holroyd" to `/` (CON-P-R5) with a right-edge fade on the phone tab row (CON-P-R7). qa-tdd wrote CON-M35-1..4 red first; npm test 186 and e2e 33 green 3x. Portfolio PR holroydchase-afk.github.io #45 (Studio Console page) waits on Chase. Not done, needs Chase: marking the live Build Slate and roadmap artifact databases read-only (that means republishing live apps). Open: CON-P-R8, the Call Sheet badge counts 44, too many to read as "one step each"; manual check CON-M35-4m (fade at 390px, light and dark).
- Chase approved replacing Build Slate and the Near-Term Roadmap with a goal-first Studio Console (mock: `/mnt/project-files/pmo/console/studio-console-mock.html`). Five views: Focus, Call Sheet, Build Slate, Horizon Board, Agent Roster. Built hourly from public repos into `studio.json`; static page, no database.
- Portfolio / public presence: PMT-M3.2 makes the console public at chaseholroyd.com/pm-tools/console/ (Focus and Call Sheet; other tabs say "Not built yet"). It is not linked from the landing or the portfolio until M3.5. The hourly Pages run replaces the sample feed with the live one; ux-reviewer 8/10, privacy-security signed off.
- Done: staff-pm scoped PMT-M3 in PLAN.md (tasks M3.1 to M3.5, criteria CON-1 to CON-16, success and stop signals). Console lives at `/pm-tools/console/` during M3; the landing redirects in M3.5.
- PMT-M3.1 (in progress, not committed): qa-tdd's CON-1 to CON-7 tests (`tests/feed.test.ts`, fixtures `tests/fixtures/feed/`) now pass. Engineer built `scripts/feed/core.ts` (pure builder), `scripts/feed/fetch.ts` (GitHub REST, global fetch, optional GITHUB_TOKEN; a 404, private or failing repo is skipped and logged, not fatal), `scripts/build-feed.ts` (`npm run feed -- --out <path>`, default `_site/console/studio.json`; refuses to write if check:private patterns hit) and `console.config.json` (repo list; studio repos carry `group: "Studio tools"`). The check:private patterns moved to the pure `scripts/private-patterns.ts` (check-private.ts re-exports them). typecheck, `npm test` (56) and check:private green.
- The first real run (unauthenticated) hit GitHub's 60/hr limit: one build makes roughly 4 calls per repo plus 2 per open PR, so the hourly Action needs a token (the Actions `GITHUB_TOKEN` is enough for public repos).
- Studio Console review findings CON-R1 to CON-R7 (qa-tdd): R1 fixed (Call Sheet adds `failing` and `inProgress`, so every non-Dependabot PR lands in exactly one group). R2 fixed (a 404 or failing repo is skipped and only feed items naming it are dropped; build-feed's output guard checks GitHub data only, not goals.json or the config). R3 fixed (a header `goal` is kept only if it is a goals.json id). R4 fixed (PRIVATE_DENYLIST terms are dropped from the feed and checked by the guard, never echoed). R5 fixed (`agents` roster from `.claude/agents/*.md`; only roster agents become gate keys). R6 reworded (CON-4/CON-7 in PLAN.md). R7 is handled by the Action token in M3.2. qa-tdd then ran typecheck, `npm test` (67) and check:private 3x each: green, no flakes. CON-R8 (P2, accepted): goal names come from our own goals.json, which check:private already scans, so the feed guard skips them. The Hearth repo is public, so naming it in goals.json and console.config.json is fine. e2e could not run in the cloud sandbox (Playwright 1.56.1 wants a Chromium build that isn't installed); CI runs it.
- Next step: qa-tdd runs all suites 3x on this head; one authenticated `npm run feed`; then PMT-M3.2.
- PMT-M3.2 (in progress, not committed): qa-tdd wrote the failing tests. `tests/console.test.ts` (CON-8 to CON-10 on `window.Console` render helpers loaded by vm, the sample feed, the build, and the hourly feed in pages.yml) and three e2e cases in `tests/e2e/demos.e2e.ts` (CON-11 at 390px and 1280px, CON-10 stale sample feed). Red for the right reason: 18 unit tests fail on missing `console/app.js`, `console/sample-studio.json`, `_site/console/` and the pages.yml cron/feed step; 3 e2e fail on a 404 at `/pm-tools/console/`. Existing suites green: unit 67, e2e 16, typecheck, check:private. Decision to review: no `console-feed.yml`; pages.yml gets the hourly cron and runs `npm run feed` (GITHUB_TOKEN) after `npm run build`, so there is one deploy path and a failed feed leaves the last good deploy live (CON-10 then warns). Call Sheet order pinned in PLAN CON-9 (decisions placed after merge). e2e now falls back to `/opt/pw-browsers/chromium` (`tests/e2e/launch.ts`) when Playwright's own Chromium won't launch, so it runs in the cloud sandbox. Next: engineer builds `console/` and the pages.yml change; CON-11 stays manual (Chase's phone, live feed under 1h old).
- PMT-M3.2 built (not committed): `console/index.html` + `console/app.js` (plain JS, `window.Console` render helpers; look ported from the mock without the Approach tab or the Mock flag; light and dark; Build Slate, Horizon and Agent Roster say "Coming in M3.3"), `console/sample-studio.json` (`npm run feed:sample`, `scripts/build-sample-feed.ts`), build-demo copies `console/` to `_site/console/` with the sample as `studio.json`, pages.yml runs hourly (cron :17) and runs `npm run feed` with GITHUB_TOKEN after the build (not on PRs). The landing page is unchanged; M3.5 adds the link. typecheck, `npm test` (86), check:private and e2e (19) are green, run once each.
- Next step: qa-tdd runs all suites 3x; ux-reviewer on the console (390px light and dark); privacy-security on the Action and the feed. Decision to review: Google Fonts load on the console, as they do in the mock and both apps.
- PMT-M3.2 qa-tdd 3x on the build: typecheck, `npm test` (86), check:private, e2e (19) all green 3/3, no flakes. Review findings (qa-tdd CON-R9 to R11, ux-reviewer UX-C1 to C8, privacy-security SEC-C1 to C8): failing tests written in `tests/console-review.test.ts`, `tests/feed-fetch.test.ts` (SEC-C2, SEC-C4; the test-only stub now serves PRs) and `tests/e2e/demos.e2e.ts`. Status:
  - Fixed (red first, now green): UX-C1 to C6, UX-C8 to C11, SEC-C2, SEC-C4 to C8, CON-R11. First pass: unit 19 red, e2e 4 red, each for the missing behavior.
  - Green on arrival (lock in existing behavior): CON-R9 (Dependabot query), CON-R10 (stale warning on a placeholder view).
  - Fixed without a test: UX-C7 (font-size merge; no test by decision). Resolved: SEC-C1 (all repos verified public). Accepted: SEC-C3 (HANDOFFs are already public), CON-R8.
  - Engineer fixed all of them (not committed): goal cards (share once, `status` chip from goals.json, "Reads:" names via the new `FeedInput.repoNames`/`GoalEffort.reads`), plain titles and goal names, verb-first decisions with a reason line (merge duplicates dropped in core), reviewed bar colors, header subtitle and "← PM tools", Open repo, "you"; fetch keeps only OWNER/MEMBER/COLLABORATOR/Dependabot PRs and puts every skipped repo in privateRepos; fonts self-hosted in `console/fonts/` (Instrument Sans, IBM Plex Mono, latin woff2, about 60KB, OFL texts beside them) with a CSP (`script-src 'self'`); pages.yml actions pinned to SHAs with `persist-credentials: false`, concurrency `pages` (no cancel), job timeouts, e2e skipped on the schedule while deploy still runs; Retry on a failed feed; UX-C7 small text on 11.5px and 13px. Sample feed regenerated. typecheck, `npm test` (106), check:private and e2e (22) green, run once each.
  - qa-tdd checked `fixtureInput()` in tests/console.test.ts: it only adds `repoNames`, the same as `sampleInput()`, so no test got weaker. CON-8 and UX-C2 reconciled: CON-8 now checks the off-goal title with the planning-ID prefix stripped.
  - ux-reviewer re-check 7.5/10, four more (not committed; engineer wrote the red tests in tests/console-review.test.ts first, 7 red, then fixed). UX-C1: goals.json `progress` (count or target date); the card's big line is the progress and its bar follows it, with the week's share on one small line; staff-pm-role has no progress and shows "Progress kept private". UX-C3: a decision's later sentences become its reason; otherwise the reason names the source. UX-C9: no source chip when the reason already names it. UX-C10: file names are stripped from titles ("Review goal names in goals.json" shows as "Review goal names"). typecheck, `npm test` (114), check:private and e2e (22) green, run once each.
  - Decisions to review: a target-date bar measures from `from`, or 30 days before the target when `from` is missing. `npm run feed:sample` now uses the root goals.json (status and progress) with the fixture products, so the sample looks like the live page. The unit tests still use the frozen fixture goals. Chase should confirm the goal statuses and progress numbers in goals.json.
  - Final pre-PR run by qa-tdd on this tree (Oct 31): typecheck, `npm test` (114), check:private and e2e (22, Chromium fallback) green 3/3, no flakes. The first UX-C1 share test covers goals with no `progress` (the frozen fixture goals); the UX-C1 progress tests cover goals with progress.
  - After that run (not committed): UX-C11, a goal with no progress has no card bar (test first: red, then fixed; the older UX-C1 bar assertion now applies only to goals with progress). UX-C3 sample data: each fixture "Decisions to review" bullet gains a second sentence saying why it matters, so the reason line shows it; the two full-text assertions in feed.test.ts were updated. Sample regenerated. qa-tdd: UX-C3 fixed (sample reasons), UX-C11 fixed (red then green); the feed.test.ts edits still assert the exact full text, just on the richer fixture bullets, so nothing got weaker. typecheck, `npm test` (115), check:private and e2e (22) green 3/3, no flakes.
  - Decision to review: SEC-C8's test also requires deploy's `if:` to use `always()`/`!cancelled()` and check `needs.test.result == 'success'` and `needs.e2e.result`, since a plain `needs: [test, e2e]` would skip deploy whenever the scheduled run skips e2e, and the hourly feed would never ship. UX-C3's verb check is an allowlist in the test; extend it if a new verb is needed. The "Reads:" names need console.config.json names in the feed input, so `fixtureInput()` in console.test.ts must stay equal to `sampleInput()`.
  - Next step: ux-reviewer and privacy-security re-check, then open the M3.2 PR (Agents: qa-tdd red then green, 3x).
- PMT-M3.3 (in progress, not committed): qa-tdd wrote the failing tests. `tests/feed-m33.test.ts` (feed: `wipCap` default 5, product `group`, `track`, `lastRun`, `health`, `later`, `Feed.horizon` cards with planning ID, title and PR), `tests/console-m33.test.ts` (`renderSlate`, `renderDrawer(feed, repo)`, `renderHorizon`, `renderRoster` on `window.Console`; markup hooks listed in the file header), two fetch tests in `tests/feed-fetch.test.ts` (config `group`; merged PRs from `pulls?state=closed`; the test-only stub serves closed PRs) and e2e for the three tabs at 390px and 1280px plus drawer keyboard (Enter opens, focus moves in, Escape closes, focus returns). Red for the right reason: unit 21 red (missing helpers and feed fields), e2e 5 red (tabs still say "Not built yet", no product cards); the 115 existing unit tests and 20 existing e2e cases are green. Decisions to review: health is bad for a failing non-Dependabot PR or a blocker and warn for a draft idle over 24h; stage maps idea/build(ing)/beta/live/parked onto the track, and any other stage (e.g. Role Radar's "polish") shows its word with no step lit; WIP counts products that aren't parked and have no `group` (studio tools); Horizon puts an ID in one column only (Done, then Now, Next, Later), and Done is merges in the last 7 days. Next: engineer builds the feed fields, fetch, app.js views and regenerates the sample; then qa-tdd runs all suites 3x.
- PMT-M3.3 built (not committed; PR #52 for M3.2 is open on this branch): feed gains `wipCap` (config `wipCap`, default 5), product `group`, `track`, `lastRun`, `health`, `later` (header `later:` or "## Later") and `Feed.horizon` (cards split into planning ID and title; Done is merges in the last 7 days; an ID sits in one column). fetch.ts passes `group` and `wipCap` and reads `pulls?state=closed` (one more call per repo), keeping merged PRs from write-access authors, no Dependabot. `console/app.js` adds `renderSlate`, `renderDrawer(feed, repo)`, `renderHorizon`, `renderRoster`, wired through the `renderView` switch; the drawer is a labelled modal dialog (focus to Close, Tab stays inside, Escape and scrim close, focus returns to the card; a `#horizon` link closes it). Horizon scrolls inside its own panel with a sticky product column. Fixture products.json gains `group` and `merged`, two fixture HANDOFFs gain Later items; sample regenerated. tests/feed.test.ts CON-7 key list now includes `horizon` and `wipCap` (qa-tdd to confirm). typecheck, `npm test` (136), check:private and e2e (25) green, run once each.
  - Decisions to review: health "failing" counts non-draft PRs only, as the Call Sheet does; on-track stages show only on the track (an off-track stage like "polish" gets a chip); studio tools stay in the slate grid with a group chip rather than a separate section; gate cells read "Scoped/Tested/Built/UX/Privacy: passed | missing from run log | n/a".
  - Next step: qa-tdd runs all suites 3x; ux-reviewer on the three views at 390px light and dark.
- PMT-M3.3 qa-tdd 3x (Oct 31, uncommitted tree): typecheck, `npm test` (136), check:private, `npm run build` and e2e (25, Chromium fallback) all green 3/3, no flakes. CON-7 key list: confirmed an extension (still an exact key match, all old checks kept; new fields tested in `tests/feed-m33.test.ts`). Review findings, no P0, no test edits:
  - CON-R12 (P1): no test proves a merged PR title (Horizon Done) or a Later bullet naming a private repo or holding an email is dropped or redacted; core.ts does `clean()` them, but CON-7's privacy test only seeds open-PR titles and HANDOFF now/next. Add a seeded `merged` title and Later bullet to that test.
  - CON-R13 (P2): `assertFeedShape` checks the `horizon`/`wipCap` keys but not their shape (card `{id,title,pr}`, `wipCap` positive integer, `health.level`, `track` enum); the invalid-`wipCap` fallback (0, 2.5) is untested.
  - CON-R14 (P2): fetch's merged filter (write-access authors only, no Dependabot) is untested; the stub hard-codes `OWNER` on closed PRs.
  - CON-R15 (P2): CON-12 over cap is checked on markup only; the sample has 2 active products, so no browser test shows the warning chip. Manual for now.
  - Next: engineer or qa-tdd fixes CON-R12 test first; ux-reviewer on the three views.
- PMT-M3.3 review round 2 (Oct 31): ux-reviewer scored M3.3 4/10 on the real feed. qa-tdd wrote failing tests for UX-S1 to UX-S8 (not fixed yet). New fixture `tests/fixtures/feed-live/` (made-up text shaped like the real feed: no status headers, long markdown bullets, 3 decisions per product, 5 studio-status asks, zero runs, goal `keywords`). Tests: `tests/feed-ux-s.test.ts` (S1 config `stage` fallback in core and fetch, S4 keywords; CON-R12 to R14), `tests/console-ux-s.test.ts` (S1 to S4, S6 to S8; new hooks listed in its header), 4 e2e in `tests/e2e/demos.e2e.ts` (S5 pills at 1280px, S3 "N more" opens the drawer, S8 contrast light and dark). `tests/console-m33.test.ts` updated where it contradicted S2, S6 and S7 (intake count now "new ideas", n/a gates hidden, Now/Next matched on their opening words, the off-track stage word check removed). The test-only fetch stub takes an optional `login` and `author_association` on closed PRs.
  - Red for the right reason: unit 26 of 168 fail (missing features: no config stage, no keywords, raw markdown, every decision shown, "Decide on 2026-10-31:", "intakes", n/a gates, no aria-label, "·" in empty cells); e2e 3 of 30 fail (pills spill out of the cards at 1280px, no "N more" button, light-mode `--ok` text #1f7a4a on #dcefe3 is 4.44:1). typecheck and check:private green. CON-R12 to R14 pass on the first run: they guard code that is already correct, so there is no red to show.
  - Decisions to review: UX-S3's 120-character cap is tested on both the call and its reason line; studio status keeps 3 rows with no "more" button (the decision names a drawer, and studio status has none); UX-S6 checks the console's own words only, since quoted HANDOFF text may say "intake".
  - Next: engineer builds UX-S1 to S8 (feed: `stage`, `keywords`, an item count for Focus, which extends the CON-7 key list); then qa-tdd runs all suites 3x.
  - UX-S1 to S8 built (not committed): feed `stage` fallback from console.config.json (stages set per Chase's list), goal `keywords` (ID prefix, then keyword at a word start, then repo; root goals.json has them), `Feed.workItems` (CON-7 key list extended). Console: plain-text first sentence on slate cards (140 max) and plain text in the drawer; Decide shows 1 per product plus a "N more from <product>" button that opens the drawer, 3 from studio status, 10 rows max per group, no leading date, 120-character call and reason; Focus "Too little work this week to split." under 10 items and "N of M this week" on Off-goal; goal chips wrap; "new ideas"; track words only (stage chip in the drawer, aria-label "<name>, <Stage>, open details"); empty Horizon cells have no text and an all-empty board says so; Roster hides an all-zero runs table, leaves out n/a gates ("No gates needed"), labels positioning "Copy"; no ".claude", "Agents: line" or "status header" on the page; light `--ok` is #196339 (4.5:1 on its chip). Sample regenerated. typecheck, `npm test` (168), check:private and e2e (30) green.
  - Test edits to confirm (qa-tdd): UX-S7's `cells()` now skips the row's own `<tr data-gate-row>` tag, which its `data-gate` match also caught; CON-9 (two tests in console.test.ts) and UX-C3 (console-review.test.ts) now expect the UX-S3 decide rows (first per product, first 3 from studio status) instead of every decision.
  - qa-tdd 3x on UX-S1 to S8 (Oct 31, uncommitted tree): typecheck, `npm test` (168), check:private, `npm run build` and e2e (30, launch.ts Chromium fallback) green 3/3, no flakes. Test edits confirmed: CON-9's `shownDecide` and UX-C3's count match UX-S3 (first per product, 3 from studio status, in feed order; the "N more" button has no link so CON-9's exact link count holds); UX-S7's `cells()` filter only drops the `<tr data-gate-row>` tag and the exact-list check still forbids n/a cells; CON-7's key list adds `workItems`, all other checks kept. Nothing weakened. Findings, no P0, no test edits:
    - CON-R16 (P1): "N more from <product>" opens a drawer that shows at most 2 "Decisions to review" (app.js summary), so with 3+ decisions some hidden calls appear nowhere in the console, and no test checks the drawer lists the rows Decide hid. Test first: every decision hidden from Decide is readable in that product's drawer.
    - CON-R17 (P2): `shownDecide` (CON-9) and UX-C3's count leave out the 10-row group cap; correct only while the fixture has under 10 decide rows. When the cap drops product rows, no "more" button points to them (untested).
    - CON-R18 (P2): `workItems` is checked as a key only; its value is tested only through Focus's "3 of 7" text.
- PMT-M3.3 review round 3 (Oct 31): ux-reviewer 6/10 on the live-shape feed. qa-tdd wrote failing tests (not fixed yet), on `tests/fixtures/feed-live/`: `tests/console-ux-s9.test.ts` (UX-S9 Horizon cards, UX-S10 Decide, UX-S11 Focus, UX-S13 zero runs, CON-R16, CON-R17; no new markup hooks) and 3 e2e in `tests/e2e/demos.e2e.ts` (UX-S10 button gap at 390 and 1280px, UX-S12 Roster gates at 390px).
  - Red for the right reason: unit 10 of 179 fail (raw markdown and "**RR-M4" in Horizon titles, RR-M4 has no ID label; Horizon cards sit inside `.panel hz`; "Decide on CI's test job…"; "The paste is." shown; a "Handoff notes" chip; "14% of this week's work" under 10 items; gates read "missing from run log" with zero runs; "Last agent run: none"; the drawer leaves out role-radar's 3rd decision). e2e 3 of 33 fail (Decide buttons 0px apart at 390 and 1280px; "Scoped: missing from run log" at x 341..548 on a 390px screen). CON-R17 passes on the first run: it guards the existing 10-row cap and its "4 more" line. typecheck and check:private green.
  - Decisions to review: UX-S9 "no card inside a card" is read as no Horizon card inside a card or panel, which includes the `.panel hz` board itself. CON-R16 (no cap on decisions) conflicts with CON-13 (drawer at most 10 lines; 2+2+2+2+3 is 11); decide whether decisions count toward the 10 or CON-13 changes. UX-S10 hides a fragment reason; UX-C3 still wants one reason line per row, so the engineer may show a neutral line instead (the test only checks the fragment is gone).
  - Next: engineer builds UX-S9 to S13 and CON-R16; then qa-tdd runs all suites 3x.
  - Fixed and green (Oct 31, uncommitted tree): engineer built UX-S9 to S13 and CON-R16. qa-tdd 3x: typecheck, `npm test` (179), check:private, `npm run build` and e2e (33, launch.ts Chromium fallback) green 3/3, no flakes. Test edits confirmed: UX-C3 keeps its checks and adds UX-S10's whole-sentence rule (4 words or more, no dangling end), which makes it stricter; UX-C9 now asks for the source on the button ("Open handoff notes") and no "Handoff notes" chip, which matches UX-S10. CON-13 keeps the 10-line cap on `[data-summary]`, and decisions sit in a separate uncapped section (CON-R16). Its assertions read the same as before; `tests/console-m33.test.ts` is untracked, so there is no git diff to prove that. Nothing weakened.
  - Decisions to review: the drawer splits into a summary capped at 10 lines plus an uncapped decisions section (the test comment says "decided Oct 31"; Chase to confirm); decisions that aren't questions read "Review: …". CON-R18 (P2) is still open.
  - UX-S9 to S13 and CON-R16 built (not committed). Feed: Horizon cards are markdown-free, lose a leading date, keep the first sentence, and move a planning ID (leading, else the first in the text) into the label. Console: Horizon titles at most 140 characters; the board's one frame is `.board` (not `.panel`), and cards are plain tiles. Decide says "Review: <statement>" ("Decide on" only for a question); a reason shows only as a whole sentence, otherwise it names the source ("Handoff notes for X" or "Listed in the Studio status"); no source chip; buttons 8px apart. Focus hides "% of this week's work" under 10 items. With no run log read anywhere, gates read "Not logged yet" (`data-state="unlogged"`) and cards drop "Last agent run". The drawer summary is now Now, Next and Blockers (still at most 10 lines), followed by "Decisions waiting on you", which lists every decision for the product. On phones the gate table stacks each PR's gates under its title. Sample regenerated. typecheck, `npm test` (179), check:private and e2e (33) green.
  - Test edits per the coordinator's decisions (qa-tdd to confirm): UX-C3 now requires the reason to be a whole sentence (UX-S10); UX-C9 checks the source on the button, not a chip (UX-S10); CON-13 got a comment that its 10-line rule covers `[data-summary]` only (CON-R16). No assertion in CON-13 changed.
- Decisions to review (staff-pm): skipped repos are only logged to stderr, not added to studio.json (the CON-7 schema has fixed keys, and a private repo's name must not appear); repos that 404 are treated as private, so feed items that mention their names are dropped.
- Decisions to review: goal names and measures for `goals.json` (Chase); whether off-goal items get a "park" action later (not in M3).
- Nothing is deleted in M3; the artifact DBs and demo seeds are archived in M3.5.

## Demo banner standard (Oct 31, DEMO-BAR)
- Chase: the demo banners looked funky; wanted a slim "Demo" bar with a more-info indicator that expands, standard copy, and controls that fit each product's design system. Spec: `docs/DEMO-BANNER.md` (push-down drawer chosen over a modal; standard copy; tokens; accessibility; done-when list).
- Built in `demo/fake-db.js` for Build Slate and the roadmap: `← Portfolio` link, outlined Demo badge, "Sample data" and Details ⌄ in a 44px bar drawn in each app's own tokens; the drawer has the standard copy, Reset demo (asks first, says "Sample data restored" after) and the full back link. Seeds gained `name`. ux-reviewer: old bar 4/10, new 7/10 before DEMO-R1..R6, all fixed. e2e: DEMO-BAR and DEMO-R cases (16 total).
- The same `fake-db.js` was copied to holroydchase-afk.github.io `demo/` (the unlinked Energy Scanner snapshot).
- Intakes filed for the product-owned demos (Role Radar, Energy Scanner, ccwatts, Hearth, Charlie, Crew Clock); each product applies the spec in its own design system.
- CI: `ubuntu-latest` moved to Ubuntu 26.04, where Playwright 1.56.1 can't install Chromium, so the e2e job (which gates the Pages deploy) failed on every PR. pages.yml pins e2e to `ubuntu-24.04`; drop the pin when Playwright is bumped.
- Merged Oct 31 (#48). STUDIO-STATUS now has a "GitHub settings" log (Chase: log every repo and GitHub setting he changes). Dependency graph went on for pm-tools Oct 31 (its `dependencies` check is green again); the portfolio repo followed the same night, and its check is green too.
- Next: products pick up their intakes.

## Intakes as GitHub issues (Oct 30)
- Chase approved routing cross-project intakes through GitHub instead of chat pastes. `docs/INTAKE.md` has the issue format (label `intake`, filed in the owning repo), the pick-up rules and the once-per-project paste that schedules an "Intake check" (4x a day, stops at once when nothing is open). ONBOARDING section 8 and the ownership rule in STUDIO-STATUS and the project-instructions paste now point at it.
- Pending intakes were filed as issues: role-radar #59 (MCP server), crew-clock #35 (Supabase pre-connect check, still not done on main) and #36 (TypeScript), Hearth #79 (demo parent rename + demo rebuild) and #80 (React Compiler, after the beta). Not filed because already done: ccwatts MCP (#45), ccwatts demo data, Role Radar TypeScript (#56), Hearth Supabase starter (#59), the Oct 22 Hearth demo-name intake (superseded by #79).
- Product Studio's own "Intake check" scheduled task covers pm-tools, studio-agents and holroydchase-afk.github.io.
- Next: Chase pastes the setup once into each product project (Waiting on Chase). The project-instructions OWNERSHIP RULE line still says "Chase pastes it"; the paste's memory line overrides it, and the new wording goes in at the next instructions refresh.

## Security audit (Oct 24)
- All 9 studio repos audited (report: `docs/security/2026-10-24-audit.md`): no secrets in any history, no personal data on public repos. Security kit from studio-agents installed here (`security.yml`, `codeql.yml`, `dependabot.yml`, `privacy-scan.py`, `SECURITY.md`); `.env` added to `.gitignore`. INTAKE for the product projects: `docs/intakes/security-kit.md`. STUDIO-STATUS lists Chase's settings toggles.
- Kit PRs merged Oct 29 (this repo #24, studio-agents #12, portfolio #24). Until Chase turns on Dependency graph, the `dependencies` job is red on every PR here (it isn't a required check). qa-tdd follow-ups: SECURITY.md needs private vulnerability reporting on (QA-R2); `actions/checkout@v4` and `dependency-review-action@v4` warn about Node 20 (QA-R3, fix in studio-agents `templates/security/`).
- Next: Chase does the toggles; each product project pastes the intake.

## Open-PR cleanup (Oct 29)
- Merged #24 (security audit and kit) and #28 (STU-DEC-1, AGPL-3.0). Closed with notes, branches kept: #27 STEERING.md (steering loop on hold; reopen as is when Chase revives it), #5 resume lint (a new routine, so it waits for the Polish Freeze to lift; port its test to `.ts` then), #25 (stale STUDIO-STATUS snapshot, folded into the refresh). qa-tdd ran typecheck, unit, e2e and check:private 3x on each merged head: green.

## Current state
- Cloud agents (Oct 29, Chase: Energy Scanner's thread couldn't call qa-tdd): ONBOARDING section 4 no longer claims the copy install works in cloud with no setup. Project threads start above the repos, so each project's environment setup script needs the studio-agents line (agents plus run-log hook via `scripts/install-cloud.sh`). Chase got the paste for Energy Scanner, ccwatts, Role Radar, Crew Clock and Charlie; Product Studio already has it.
- Story keeper (Oct 29, Chase: "a story agent that sits in every chat and picks up any lessons or decisions"): studio-agents adds the `story-keeper` agent (paired PR). ONBOARDING now lists it in the agents table, section 7 (Story log), the STORY LOG line of the project-instructions paste (runs story-keeper in the background at the end of any turn with a call or lesson) and AGENTS BY DEFAULT. Next: after both merge, Chase pastes the new STORY LOG line into every project's instructions, and each project re-runs `scripts/sync.sh` and adds the story-keeper row to its CLAUDE.md table.
- TypeScript (Oct 29, Chase: TypeScript is the studio standard for onboarding and AI coding): `scripts/build-demo.ts`, `scripts/check-private.ts` and every test are now `.ts`. Node 22 runs them directly (type stripping), so there is no build step. `npm run typecheck` (`tsc -p .`, strict, noEmit, erasable syntax only) is in CI before `npm test`. Dev deps only: typescript, @types/node (pinned to Node 22) and playwright 1.56.1 (was a CI-only `--no-save` install; now in the lockfile so the e2e test is typechecked too). Left as JS on purpose: `demo/*.js` and `demo/fake-db.js` (browser files served as they are), `apps/*.html` (exact copies of the live artifact pages), and `scripts/check-logs.mjs` (a studio-agents copy; convert it there). Actions minutes are out until about Nov 1, so typecheck, unit tests (24) and e2e (8) were run locally 3 times each: "CI skipped". Studio order for the rest: Role Radar (converted Oct 29, role-radar PR on `claude/project-thread-wz6fjj`; STACK.md ladder row updated), Crew Clock (intake in its project), then the portfolio.
- Studio refresh (Oct 28, PR "studio refresh: agents by default"): studio-agents `sync.sh` and `install-rules.sh` applied. `.claude/agents/` now has architect plus refreshed staff-pm, qa-tdd, engineer, ux-reviewer, privacy-security, positioning; orchestrator and focus-coach kept (studio-only, synced by name). CLAUDE.md has the "Studio agents" section (chief of staff rule, table with the two studio-only rows). New: `.claude/settings.json` (SessionStart prints this file), `handoff-check.yml`, `agents-check.yml` (PR body needs an `Agents:` line; code PRs name qa-tdd), `scripts/check-agents.sh` (now part of `npm test`, so CI runs it), `scripts/check-logs.mjs` and `studio-checks.json` (log roots `scripts`, `demo`; passes, not yet wired into CI). Next: Chase reviews and merges; then consider adding `node scripts/check-logs.mjs` to `npm test`.
- Agents by default, enforced (Oct 28): ONBOARDING section 4 and the refresh paste now point at studio-agents' `agents-check.yml` (PR body needs an `Agents:` line; code PRs must name qa-tdd) and Hearth's chief-of-staff rule. Next: Chase pastes the refresh into ccwatts, Role Radar, Energy Scanner, Charlie and Crew Clock once the studio-agents PR merges.
- PMT-M1 is done (Oct 21): the repo holds the source of **Build Slate** and the **Near-Term Roadmap** (`apps/`), sample-data demos of both (`demo/`), generic PM templates (`templates/`) and routines (`routines/`).
- Demos are live at **chaseholroyd.com/pm-tools/** (Actions deploy from `main`). The portfolio's "How I keep it all moving" page (formerly "How I work") links here, and its own copies were removed (portfolio PR #3), so this repo is the only source.
- `npm test`: 8 build and privacy tests, 10 persona-check tests. `npm run check:private` is clean.

## Recruiter-ready review (Oct 22)
ux-reviewer and qa-tdd reviewed the demos; the ranked list is in the portfolio repo, `docs/reviews/2026-10-22-recruiter-ready.md`.
- PMT-M2.2: demo seeds now match the portfolio pages. Build Slate: ccwatts Beta, Energy Scanner Launched (photo aura app), Stock Agent dropped so the demo sits at 5 of 5; Role Radar copy says nothing about resume tooling. Roadmap: ccwatts M1.1 to M1.7 in Done, plus a second board (Role Radar). `tests/seeds.test.ts` fails if a stage drifts from the portfolio or the slate passes its cap.
- PMT-M2.3: the /pm-tools/ landing has a "← Chase Holroyd" link at the top and named CTAs.
- The live Build Slate and roadmap themselves are still at their Oct 20 state (ccwatts "Spec", one board). The demo seeds were updated from GitHub, not from the live apps. Updating the live apps writes Chase's real data, so that waits on Chase.
- Overnight loop (Chase, Oct 22: iterate through P2s). Round 1: PMT-M2.4 demo bar goes back to How I work ("← How I work", `back`/`backLabel` in each seed); PMT-M2.5 roadmap demo hides the developer schema panel; QA-11 browser tests (`npm run test:e2e`, Playwright, CI job `e2e` gates deploy; passed 3 runs locally).
- Round 2 (deep ux-reviewer showcase pass, R1-UX findings): Energy Scanner card matches the portfolio (bedtime routine, palm or photo scan, "Web app"); ccwatts stage set to Building (no beta running yet; portfolio says "playground live"); family app notes match the portfolio numbers; roadmap no longer names a real outside person; product cards get "Open live demo ↗" links; demo-only AA colors, 44px move buttons and phone chips, "work sessions", "Chase's tasks", "Active projects · 5 of 5 max", stronger landing focus ring. Demo-only page changes live in `EDITS` in `scripts/build-demo.ts`.
- Round 3 (ux-reviewer re-check, R2-UX): demo CSS overrides now load after the app CSS (move-button gap and stage-tag size really apply); Role Radar's next step and card say the demo moves to its own repo (it already exists) and its link opens the demo; links read "Try <product> ↗" with a spacer so the grid lines up; Developer tool kind option; light-mode Later/Done lane colors pass AA; phone buttons 44px; landing says "five active projects" and "Later, Next, Now and Done".
- Round 4: moving a roadmap card shows a pinned "Moved … to Next · Undo" notice for 6 seconds (R1-UX-12, with an e2e test); meta text and owner chips at 13px (R1-UX-10). All review findings from rounds 1-3 are now fixed or listed under Decisions to review.
- Round 5 (final UX + QA check, R4 findings): Undo puts the card back in its old spot and says "Move undone" instead of a second notice (R4-1, e2e checks the position); roadmap card meta at 13px (R4-2). R4-3 (portfolio copy: "five active projects", lane order) belongs to the portfolio repo. Merged to main on Oct 22 with Chase's go-ahead (#9 to #13). Nothing at P0-P2 left in pm-tools. Next step: port the demo polish to the live apps if Chase wants it (see Decisions to review).
- Studio agents synced into `.claude/agents/` from studio-agents (includes the upgraded ux-reviewer with the visual pass and showcase review, studio-agents draft PR #6 or later); re-sync with its `scripts/sync.sh`.

## Night shift Oct 23 (PMT-M2.6)
- The portfolio renamed "How I work" to "How I keep it all moving" (WEB-M5.2), so both demo bars now read "← How I keep it all moving" (`backLabel` in each seed; `tests/seeds.test.ts` pins it).
- The demo bar's back link was 20px tall on phones; it is now a 44px tap target, with an e2e test per demo. Unit and e2e suites passed 3x each. Sweep at 390px and 1280px: no overflow, console errors or broken images. Chips at 28px on desktop are left as is (pointer input; 44px on phones already).
- Next: none at P2 or above. The live apps still differ from the demos (see Decisions to review).

## New-project onboarding kit (Oct 23)
- `docs/ONBOARDING.md`: how a new product project (next: Charlie, Crew Clock) joins the studio in one paste: portfolio and hosting, studio rules, repo setup, studio agents and when to use them by default, recruiter-ready bar, shifts and digest, Atlas Story, INTAKE format, the two pastes, and a refresh paste for existing projects. Linked from STUDIO-STATUS.
- Why: product repos had the agents copied in, but no CLAUDE.md said when to use them, so they ran only when a paste named them. Companion studio-agents PR #7 adds the when-to-use table, proactive agent descriptions and `templates/CLAUDE-agents.md`.
- Merged Oct 23 with Chase's go-ahead, together with `STACK.md` (#15) and studio-agents #7.
- `/onboard` skill (Chase, Oct 23): runs this kit in any project (studio-agents `plugins/studio/skills/onboard`); `/onboard refresh` for existing projects. ONBOARDING.md leads with it; the pastes stay as the fallback.

## Charlie and Crew Clock intake (Oct 23)
- Both repos (public: `charlie`, `crew-clock`) are in STUDIO-STATUS's ownership table, so the morning digest covers them. Planning codes CHL and CRW.
- Live Build Slate: the Stock Agent card became Charlie (stage Building); Crew Clock added (Building). The slate now holds 6 cards against its goal of 5. The demo seed is unchanged until either has a recruiter-ready demo.
- Onboarding gaps found: neither repo has CLAUDE.md, `.claude/agents/`, handoff-check, dependabot or a PLAN.md with planning IDs. Charlie also lacks CI, a LICENSE and Pages (it's a Python server). Crew Clock has CI and Pages, but Pages deploys on push without waiting for CI, and its HANDOFF.md links two claude.ai artifacts in a public repo. Tailored first-message pastes went to Chase in the intake thread.

## Shared messenger library (Oct 23, STU-DEC-1)
- Hearth's intake asked whether its encrypted messenger should be reusable or its own product. Decision, logged in `DECISIONS.md` (new studio decision log): a shared library, `packages/messenger` inside the Hearth repo, extracted after Hearth's Nov 22 beta. Not its own product for now.
- Hearth's project does the extraction; Product Studio only decides and schedules. Hearth started the extraction on Oct 26, ahead of the beta (Chase), so the go-ahead INTAKE in `docs/intakes/hearth-messenger-extraction.md` is reference only and needs no paste. A post-beta card is on the live roadmap (new Studio board).
- Second user (Chase, Oct 23): Crew Clock, then others. Crew Clock's integration is its own intake, after Hearth's extraction.
- License (Chase, Oct 26): AGPL-3.0. Chase owns the copyright, so his own products can use it under any terms and it can be loosened later. Recorded in STU-DEC-1, the Hearth intake and STUDIO-STATUS.

## Stack check (Oct 26)
- Chase asked whether TypeScript, React Native, GraphQL and YAML should be the stack. Repo check: TypeScript in ccwatts and Energy Scanner, `@ts-check` JS in Role Radar and pm-tools, Expo/React Native in Hearth, YAML for workflows and Role Radar's `criteria.yaml`, no GraphQL. `STACK.md` now has an API row: Supabase REST/RPC by default, Supabase's built-in GraphQL (`pg_graphql`) when screens need nested reads across many tables (Chase, Oct 26: keep GraphQL as an option).

## Reusable building blocks (Oct 23)
- `STACK.md` gained a "Reusable building blocks" section: the rule (extract when a second product needs it, one home, product repos change only through INTAKE), the form ladder (stack row, skill, copied file + sync, package), and a table of eight blocks with home and timing. Supabase rules added to STACK.md; Hearth's after-beta intake is `docs/intakes/hearth-supabase-starter.md`.
- Next (Product Studio, no Chase step): build the repo kit (`templates/repo/` with ci.yml per stack, CI-gated pages.yml, dependabot) and the shared privacy check in studio-agents, add an RLS checklist to the privacy-security agent, then add all three to `/onboard refresh`.

## Hearth reusable blocks (Oct 27, Hearth intake)
- `templates/ACCOUNTS.md` (accounts, logins, where the name is, rename cost, "Decide the name before" list; no secrets or ids) and `templates/architecture/` (README with the reader and seven writing rules, plus system overview, data flow and threat model starters). `templates/CLAUDE.md` gained the matching two rules; `docs/ONBOARDING.md` lists both in the day-one file table, plus the shared checks `install-rules.sh` now installs.
- `STACK.md`: three rows (accounts, architecture docs, roster and log checks), and Hearth's one-user pieces named under "Not extracting yet".
- Companion studio-agents PR: `check-agents.sh`, `check-logs.mjs` and `studio-checks.json`, installed by `install-rules.sh`.
- Next: merge both PRs; products pick them up on the next `/onboard refresh`. Hearth keeps its own copies until it swaps to the shared ones (its call).

## Where each tool came from
| Here | Came from | Snapshot |
|---|---|---|
| `apps/build-slate.html` | Live Build Slate artifact (db collection `projects`) | 1792119995-cea2 |
| `apps/roadmap.html` | Live Near-Term Roadmap artifact (db `boards`, `cards`) | 1792243476-857c |
| `demo/*/seed.js`, `demo/fake-db.js` | The portfolio repo's demo copies (already scrubbed); stages refreshed from GitHub | Oct 22 |
| `templates/` | Hearth repo `docs/product/PM-TOOLS.md` and the docs it lists, made generic (no family names or Hearth specifics) | Oct 21 |
| `scripts/check-persona-checks.sh` | Hearth's TDPM check, with "Chase override" generalized to "<who> override" | Oct 21 |
| `templates/ACCOUNTS.md`, `templates/architecture/` | Hearth `docs/product/ACCOUNTS.md` and `docs/architecture/README.md`, made generic (no ids, emails or Hearth names) | Oct 27 |
| `routines/night-shift.md` | The night-shift paste (Role Radar project), with the owner's goal made a placeholder | Oct 21 |
| `routines/shared-doc-inbox/` | The career-docs pending inbox and `pending.py`, made generic | Oct 21 |
| `scripts/check-private.ts` (was `.mjs`), `.githooks/` | Role Radar repo | Oct 21 |

The live artifact links are in project memory (`pm-tools`), not here: this repo is public.

## Keeping the live apps and the repo in sync
The live apps hold Chase's real data in their databases; the page source holds none.
1. **App changed live:** save its page over `apps/<app>.html` (Claude: Artifact tool, read with `path: "index.html"`), run `npm test`, record the new snapshot above.
2. **Change made here:** test the demo, then republish the same page to the live artifact (same URL, no capability changes, never touch its db). Record the new snapshot.

## Portfolio
The portfolio (repo `holroydchase-afk.github.io`) links to /pm-tools/build-slate/ and /pm-tools/roadmap/ and keeps no copies. It still uses its own `demo/fake-db.js` for the Role Radar and Energy Scanner demos.
- **Pages:** https://chaseholroyd.com/pm-tools.html ("How I work") links https://chaseholroyd.com/pm-tools/build-slate/ and https://chaseholroyd.com/pm-tools/roadmap/. Source: `tools/build.py` in `holroydchase-afk.github.io`.
- **Demo data:** scrubbed snapshots of the real slate and roadmap (`demo/*/seed.js`), saved only in the visitor's browser.
- **Studio-wide status:** `STUDIO-STATUS.md` in this repo (added Oct 21) is the one cross-project list of what's done (portfolio, domain, every demo) and what's waiting on Chase. Product HANDOFF.md files link to it. Refresh it from every repo's HANDOFF.md and GitHub after any portfolio change.
- 2026-10-23: STUDIO-STATUS lists the new Charlie repo (owner, Done, Waiting on Chase). No change to the demos.
- 2026-10-22: demo bar links back to chaseholroyd.com/pm-tools.html (How I work) instead of the home page.
- 2026-10-22: demo seeds refreshed so Build Slate and the roadmap agree with the product pages (PMT-M2.2); landing links back to chaseholroyd.com (PMT-M2.3).
- 2026-10-21: the portfolio home page lists these as "How I run product work", tagged "Live demos".
- **Keep in sync:** when a change here alters what the portfolio page or demo shows (features, numbers, screenshots, privacy claims), tell the portfolio thread ("Portfolio research and upgrade plan") or update the page in `holroydchase-afk.github.io` (`tools/build.py`). Any portfolio change that touches this product adds a dated line here.

## Studio architect (Oct 27, Chase's go)
- studio-agents adds an `architect` agent: owns STACK.md fit, reuse before build, architecture docs matching code, cross-repo consistency, and a weekly drift sweep. `docs/ONBOARDING.md` lists it in the agents table (synced to product repos, unlike orchestrator and focus-coach); STACK.md "Adding something not on this page" runs it first. Paired PR in studio-agents.

## Studio stack guide (Oct 22)
- `STACK.md`: the default stack per kind of product, when to use something else, and what not to add. Project instructions in every project point here (paste given to Chase in the Product Studio thread "Studio tech stack guide").

## Exact next step
Merge this and the paired studio-agents architect PR; product projects pick the agent up on their next `scripts/sync.sh`. The weekly architect drift sweep goes into the Product Studio night shift's prompt (Sundays) when that shift is turned back on; it is paused, and its prompt can only be edited from the thread it posts into.

Chase pastes the tailored onboarding first message into the Charlie and Crew Clock projects (repos are already in STUDIO-STATUS and Build Slate, so their INTAKE blocks need nothing more), and the refresh paste into the existing product projects.

Roadmap demo seed: ccwatts cards use the planning IDs (`CCW-M1.1` and so on, old S1–S10), matching the live board as of Oct 21.

PMT-M2.1: a drift check that compares `apps/*.html` with each live artifact's current version (see `PLAN.md`).

## Decisions to review
- Build Slate goal is 5 and it now holds 6 (Charlie took over the Stock Agent card; Crew Clock is new). Pause one, or raise the goal?
- Onboarding: agents are installed by copy (`sync.sh`), not the plugin, because copies load in cloud sessions with no setup. Every PR ends with an `Agents:` line so use is visible.
- Recruiter-ready polish is demo-only (`EDITS`): port the AA colors, bigger buttons, card links and plain words to the live Build Slate and roadmap? That republishes the live artifacts, so it waits on Chase.
- ccwatts shows "Building" on the slate (not Beta) until the friend beta starts.
- Energy Scanner's slate card uses the portfolio's story (bedtime routine with palm or photo scan); the energy-scanner repo's CLAUDE.md describes only the photo app. The Energy Scanner project should confirm which is current.
- Planning IDs (CCW-M…) stay on the roadmap demo cards.
- Reusable blocks: Chase moved the Supabase starter to now (Oct 24) so Crew Clock can use it; Hearth adds its proven patterns after the beta. Shared repo files are copied with a sync script rather than published as packages.
- MIT license, matching ccwatts.
- Templates are generic rewrites, not copies: Hearth's persona roster (real family members) stays private in Hearth. Example personas are NV / PU / SK.
- Hearth Test Log is not moved yet: it's built from Hearth's own test output (`tracker/build_seed.py`), so it stays with Hearth until a second product needs it.
- No build dependencies; Node only, so CI and the night shift need no install.

## Blockers
- None.

## Done
- STUDIO-STATUS lists the Hearth hand-over to Building Blocks as in progress with its queue (2026-11-27, building-blocks issue 4). Docs only. Next: the Building Blocks and Hearth threads update that row as PRs land.
- Community files (2026-11-24, Chase: will engineers see an amateur repo): added CONTRIBUTING, CODE_OF_CONDUCT, issue templates and a PR template (plus SECURITY.md where missing), per `studio-agents` docs/repo-standards.md. Next: set the repo description and topics in GitHub settings, add a CI badge.
- ESLint gate and repo basics (2026-11-26, Chase approved ESLint as the studio standard): `eslint.config.mjs` from studio-agents `templates/lint` (managed copy), `.github/workflows/lint.yml` (warnings only; 9 warnings today, 0 errors), `lint` script, `engines` node>=22.12, `.nvmrc` 22, `.github/CODEOWNERS`. Decision to review: TypeScript moved from 7.0.2 to ~5.9.3 and `dom.iterable` added to the tsconfig lib, because typescript-eslint supports TypeScript below 6.1 only (7.1 beta support is via an alias). `tsc` typecheck, tests and check:private all pass. Revert to TypeScript 7 once typescript-eslint supports 7.0. Next: make lint strict (repository variable STUDIO_LINT_STRICT=1) after the 9 warnings are cleaned up.
- Lint strict (2026-11-26): re-synced `eslint.config.mjs` from studio-agents (empty catch, underscore names and rest siblings no longer warn), removed the one unused helper (`clone` in `tests/console-ux-s.test.ts`), and the lint workflow now runs strict: 0 findings, any new one fails CI. `typecheck` and `npm test` pass. Next: nothing here; revert TypeScript to 7 when typescript-eslint supports it.

## Repo best-practices pass (2026-11-25)
- Done: audit pass (CODEOWNERS dropped, see studio-agents docs/repo-standards.md).

## Repo best-practices pass (2026-11-25), part 2
- Done: added SUPPORT.md and a "How this is built" AI-use line to the README (GitHub, Linux Foundation and Syracuse checklists; see studio-agents docs/repo-standards.md).
