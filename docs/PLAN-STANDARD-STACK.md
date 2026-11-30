# Plan: convert every storefront product to the standard stack

Chase, Nov 28: convert all products, one at a time, to Building Blocks, React, TypeScript and the backends that fit (Supabase, Expo, Backblaze), and do not veer from the plan until it is done. This is the studio's single focus. Status: **run mode changed Nov 30 (Chase): one product at a time, the way Hearth was done, until each is up to snuff; stack review per product; everything that can or should be React Native or React web, the portfolio eventually.** The three-lane section below is superseded; sizes and dependencies still hold.

Builds on `plans/2026-11-25-react-migration-plan.md` and `-phases.md` (Phase 1, 6, 7, 9), `audit/2026-11-27-industry-standards-gap-list.md`, `audit/2026-11-24-architect-building-blocks.md` and the `building-blocks` repo (PRs 1 to 3 merged). Nothing here redoes those; it puts them in one serial order with a done test each.

## What "standard stack" means (the done test every product passes)

| ID | Standard | Check |
|---|---|---|
| SS-1 | Imports Building Blocks (`@holroyd/building-blocks`) from its single entries (`/native`, `/platform`, `/app-kit`, never a deep path). No local copies; a needed change is an `intake` issue in building-blocks plus a thin local wrapper, deleted when the block lands. | grep finds no duplicate of a library component; `npm ls` shows the package |
| SS-2 | React: Expo / React Native for phone apps, React + Vite for web. | builds and boots (phone dev build or web) |
| SS-3 | TypeScript strict (`noUncheckedIndexedAccess`), no `any` escapes without a comment. | `tsc --noEmit` clean in CI |
| SS-4 | ESLint strict (RN or jsx a11y rules) plus Prettier. | lint and format check are required CI checks |
| SS-5 | CI: typecheck, lint, tests run 3x, gitleaks, CodeQL, dependency audit, Actions pinned to SHAs, `expo-doctor` for Expo apps. | all required checks green on `main` |
| SS-6 | Backend only where the product needs one: Supabase (RLS tested), Expo EAS builds, Backblaze for media. | the product's own integration tests pass |
| SS-7 | Front door: README with a true "How it's built", HANDOFF.md current, branch protection, topics. | repo checklist script passes |

## Scope

**In (storefront, Chase Nov 26):** Building Blocks, Hearth, the dad project-manager app (new build), MVP-o-matic, ccwatts, pm-tools tools, studio-agents, and the portfolio site as the last step.
**Out (hidden, not touched, not deleted):** Charlie, Energy Scanner, Crew Clock, Build Slate and roadmap, Role Radar. They stay as they are until this plan is done.

## The order, and why

| # | Product | Why here | Size |
|---|---|---|---|
| 0 | **Building Blocks** (finish) | Everything else imports it, so it goes first. Already further along than planned (PRs through #16 merged). | S-M |
| 1 | **Hearth** | The reference app the library is seeded from. Importing it back proves the library on a real app and removes the last copies. | M |
| 2 | **Dad project-manager app** | A real user and a greenfield build, so it starts on the standard stack and proves `create-app` plus Supabase end to end. Needs a spec first. | L |
| 3 | **MVP-o-matic** | Its generator points at `create-app`, and chat-first apps need `/chat`. Cheap once 0 and 2 exist. | M |
| 4 | **ccwatts** | The only web playground on the list. Small, and it needs the web tokens layer from step 0. Its CI and lint gaps are already mostly closed. | S |
| 5 | **pm-tools tools** | Prune and sharpen: bring the repo and the kept tools to SS-1..7. | S |
| 6 | **studio-agents** | Infrastructure that already mostly passes; closes its own gaps (tsconfig, Prettier, pinned Actions). | S |
| 7 | **Portfolio site** | The page recruiters see first. Chase said not before Monday Nov 30, behind the release train, and it should show finished products. | M |

Step order is the priority order. Run mode (serial or up to three lanes) is below; within a lane, step N+1 waits for step N's done test. Chase can reorder only through a decision card.

## Review team findings, folded in (Nov 30)

Four read-only reviews (architect, staff-pm, qa-tdd, positioning) read this plan. Verdict: go with changes. Folded in:

1. **Job-hunt checkpoint (PM-R1, P0).** Add a dated checkpoint, proposed Dec 14: before then the portfolio shows Hearth and ccwatts as finished plus a "How it's built" page; the full Next.js rebuild stays last. Chase sets the date.
2. **Sizes in real time (PM-R2).** The 16 to 24 days are agent days. With Chase's review and merge calls at about an hour a night, expect 6 to 10 weeks elapsed, not 3 to 4; the staff PM says 8 to 12. Treat every date as Chase-gated.
3. **Testable stop rule (PM-R3, PM-R4, QA-R6).** Before a product starts, set its numbers (coverage floor, Lighthouse and bundle budget for web, axe clean, RLS or contract test command for backends). Each product has a 2-week timebox, then it ships at current quality. The evidence pack is a CI-generated `docs/EVIDENCE.json` with links to real run URLs, never hand-typed. Credible: test and RLS counts with an enforced floor, flake rate over N runs, Lighthouse and axe scores, bundle budget, cold start on a mid-range phone, backend p95 at a stated row count. Vanity: lines of code, agent days, PR counts, tests without assertions.
4. **Mechanical done tests (QA-R1..R5).** Write `check-standard-stack.mjs` (one command, SS-1..7 pass or fail per repo), plus `prettier --check` in CI, a check that every `uses:` is a SHA, and a 3x test loop. Hearth has only a writing `format` script today; ccwatts and building-blocks have no Prettier check. Note: the QA and architect reviewers read local checkouts that were stale for building-blocks; I verified `origin/main` directly and its HANDOFF records gitleaks, CodeQL, audit and SHA-pinned Actions (Nov 27), so QA-R1 and ARCH-R1 are likely stale there. The script will settle it.
5. **How Building Blocks is consumed (ARCH-R2, ARCH-R4).** The package is `private` at 0.0.0 with raw `.ts` exports, so pick the mode before the dad app: a git dependency on the v0.1.0 tag (default) or a built `dist`. ccwatts holds a synced copy of `tokens.json` and `themes.css` (RPG-1..4), not an npm import; keep it that way and keep React Native out of its runtime.
6. **Claims discipline (POS-R1..R10).** Say "tested, accessible, built on one shared library" per product with the product named and the date; say "scale" only for a product with a measured load or offline result; never "all products on one stack" until each passes SS-1..7; "Building Blocks, extracted from Hearth, adopted by N" with N counted from merged imports; dad app and MVP-o-matic stay under "building"; do not publish agent-day estimates; do not claim `create-app` works until the Expo Go phone proof is done. Lead with Hearth. The Nov 25 "too broad, too fast" lesson is the story for why it is one product at a time.
7. **Order tweaks (PM-R5, PM-R6).** Write the dad app spec during Hearth and ccwatts, build after the CI pass. Fold studio-agents and pm-tools into one CI-and-tools pass. MVP-o-matic leaves the active order until `/chat` exists.
8. **Open:** licence of the messenger and visibility code now under MIT in Building Blocks (Hearth had them AGPL): Chase's call to finish (ARCH-R3).

## Run mode and stack review (Chase, Nov 30)

Chase: "approach it like Hearth: one product at a time until all are up to snuff", look at each product's stack to make sure it is the right one, put everything in React Native or React web that can or should be, the portfolio eventually, and show the studio builds for quality and scale. This replaces the three lanes. The lane section stays below as history; sizes and dependencies in the Nov 30 table still hold.

### How each product is done (the Hearth way)
1. **Stack review first** (staff-pm with architect): is this the right stack, what moves to React Native or web, what stays and why. Written in the repo, one page.
2. Spec, failing tests, build, 3x green, PR with an `Agents:` line.
3. **Up to snuff** = SS-1..7 pass **and** the evidence pack exists: a short "How it's built" with real numbers from CI (tests, coverage, RLS or contract tests, Lighthouse and bundle size for web, accessibility checks, offline and scale behaviour where relevant).
4. Chase signs off, then the next product starts. Nothing else is built meanwhile; new ideas wait in the ideas list.

### Stack review: first read (Nov 30, to confirm per product)

| Product | Today | Right stack | Moves to React / RN? |
|---|---|---|---|
| Hearth | Expo RN, TypeScript, Supabase, Backblaze, web demo via Expo web | Same. Phone app is the product; web export stays for the demo and e2e | Already there |
| ccwatts | TypeScript monorepo: pure core, Node CLI, MCP server, plugin, static web page built by `tsx` | CLI, core and MCP stay Node TypeScript (a CLI is not a React Native job). Playground becomes React + Vite on the shared tokens | Web page only |
| Dad app (balzout) | Not built | Expo RN + Supabase (RLS) from `create-app`; Twilio for the daily call or text; Expo web export if the family wants a browser view | New build, native first |
| MVP-o-matic | Plan only; v1 targets static on-device MVPs previewed as a private Artifact | Generates Expo apps from `create-app` (web export as the preview) so every MVP is already on the standard stack | Yes, by construction |
| pm-tools | Node TypeScript scripts, templates, hidden hand-written HTML apps | Scripts stay Node TypeScript. Any tool that stays visible (e.g. Stakeholder Twins) becomes React + Vite on the tokens | Visible tools only |
| studio-agents | Node scripts, markdown agents, CI templates | No UI, so no React. Node TypeScript with strict lint and the `create-app` CI files | No |
| Portfolio | Python `build.py` writes static HTML | React with prerendered static output. See open call S2 | Yes, last |

### Open stack calls (decide with Chase when the product comes up)
- **S1, web for apps:** use Expo web export (react-native-web) so one codebase gives the phone app and the browser demo. Default yes.
- **S2, web for content sites** (Chase, Nov 30: a phone-app framework on a website would look inexperienced): right tool per surface. ccwatts playground on React + Vite (small, interactive). Portfolio on Next.js static export, the recognised React choice for a public, search-and-preview site, confirmed with a Lighthouse and bundle check at that step. Building Blocks is used on the web for design tokens only, not the phone components. Expo Router static is dropped.
- **S3, backend:** Supabase where a server is needed, Backblaze for media, Expo EAS for builds. No new vendor.
- **S4, language:** TypeScript everywhere; Python only in hidden Charlie.

### Order, one at a time
1. **Hearth** finishes (its own cleanup: fake runner, `packages/visibility`, strict lint, `expo-doctor`, Prettier, typed env), then the evidence pack. Sign-off.
2. **ccwatts** (already in flight, tokens taken in). Playground to React + Vite, lint to zero, Prettier, evidence pack.
3. **Dad app (balzout).** Its spec and schema can be written with Chase meanwhile (that is Chase's time, not a build); the UI starts after step 2 on `create-app` once a generated app is proven in Expo Go.
4. **MVP-o-matic**, after `/chat` lands in Building Blocks.
5. **pm-tools** tools, then 6. **studio-agents**, then 7. **Portfolio** last, behind the release train and Chase's go.

Sizes per product are in the Nov 30 table; running serially the elapsed time is the sum (16 to 24 agent days, about 3 to 4 weeks) rather than two weeks. That is the price of the one-at-a-time rule.

## Superseded Nov 30: run in parallel (Chase, Nov 28)

Serial was Chase's first ask; the dependency map shows only a few real dependencies, so three lanes can run at once without the pile-up that hurt before. Each lane is its own repo and thread, so nothing collides. Lanes talk only through building-blocks `intake` issues (the existing rule), never by editing each other's repos.

| Lane | Repo | Work, in order | Starts | Days |
|---|---|---|---|---|
| A | `building-blocks` | finish (kit gaps, `parseStored`, `withTimeout`, fake backend, `create-app` first, so others can build on it) then `/chat` | now | 5 |
| B | `hearth` | import batch 1 (blocks already on main: tiles, BottomSheet, state patterns, errors, upload store), then batch 2 (kit gaps as they land), then lint zero, `expo-doctor`, Prettier | when Chase says Hearth is done | 3 to 4 |
| C | `studio-agents`, `ccwatts`, `pm-tools`, site | one shared CI template (ESLint, Prettier, gitleaks, CodeQL, audit, SHA-pinned Actions) so new repos start compliant, then ccwatts React playground, pm-tools tools, portfolio last | now | 8 to 10 |
| D | dad app, then `studio-agents` | spec and Supabase schema with RLS tests first (no UI, so no wait), app UI on `create-app` once lane A ships it, then MVP-o-matic templates and `/chat` hook | spec now | 9 to 11 |

Why it works: ccwatts needs only tokens already on main; the dad app's backend and spec need no UI library; Hearth can import what exists now and use a thin wrapper for anything not built yet (Building Blocks rule 2); the CI template is built once instead of per repo.

Real dependencies that stay: `create-app` before the dad app UI; `/chat` before the MVP-o-matic hook; Hearth finishing before its import; portfolio last and on Chase's go.

**Wall clock:** about 10 to 12 working days on the critical path (A, then D) instead of 20 to 28, so roughly 2 weeks. Agent effort stays about the same; only the waiting shrinks.

**Ways to expedite**
1. Ship `create-app` early in lane A, ahead of the kit gaps, so lane D is not waiting.
2. Hearth imports in two batches instead of one big re-diff.
3. Build the CI template once and sync it into every repo.
4. Do the dad app spec and Supabase schema now, before the UI exists.
5. Batch Chase's decisions into one card set each evening, and batch live-gated merges (Hearth `app/**`, ccwatts Pages, site) into one release run, so his hour a night is never the bottleneck.
6. Review only where it earns its time: ux-reviewer on UI changes, privacy-security where data moves, qa-tdd 3x everywhere.
7. Defer polish that blocks nobody: device proof of 48 pt, every-theme contrast sweeps, a public Storybook.
8. Trim pm-tools to the kept tools only.

**Guardrails (the Nov 25 lesson: too fast and too broad failed):** at most 3 lanes; at most 2 open PRs per lane; no new ideas enter (they go to the ideas list); each lane ends on its done test, not on a date; merge on green daily. Pace: lanes start staggered, no bursts of pushes or PRs, one re-run of a failed workflow at most (Chase, Nov 20: no repeat GitHub suspension).

## Per product: scope and done test

**0. Building Blocks** (repo `building-blocks`, issue 4). Already on main (Nov 28): tokens, ten themes, 20-odd components including BottomSheet and the tiles, `/platform` storage, secure session, haptics, bytes, upload store, file folder, save to phone, `/app-kit` format, ErrorBoundary, nav, error helpers, and the state patterns (`createLastSeen`, `createPrefs`, `chooseRuntime`, `chainClears`) with the object store. Still to build: kit gaps (PhotoTile, Chip, ListRow, SearchField, EmptyState, ErrorState, ScreenHeader, Badge, Row/Stack), `parseStored(schema)`, `withTimeout`, the fake-backend pattern out of Hearth, then `create-app`. `/chat` moves to step 3. Done when: Hearth's generic code is all here, `create-app` boots on a phone, Storybook builds, every quality bar is green 3x. Depends on: nothing.

**1. Hearth** (`hearth`). Scope: import PRs after a re-diff (the only change Hearth makes to its own code), delete the copies, then close SS gaps: typed env parse, `expo-doctor` in CI, Prettier, strict lint at zero warnings. Done when: Hearth runs on the library, jest green 3x, an Expo dev build opens on a phone, SS-1..7 pass. Also: Hearth's DS-1..DS-9 and grandparent overrides stay in Hearth, layered on top. Merges to `app/**` wait for Chase's word (DEC-48).

**2. Dad project-manager app** (new private repo, name with Chase). Scope: staff-pm spec first (users, the daily-task call, brand-revival and licensing operations), then Expo app from `create-app`, Supabase with RLS, the call or text step. Done when: a real task flows end to end on a phone, RLS tests pass, SS-1..7 pass. Depends on: step 0 `create-app`. The spec needs Chase's answers on what the first release must do.

**3. MVP-o-matic** (`studio-agents`, pipeline plan). Scope: scaffold templates generate from `create-app`; `/chat` layer (message list, composer, component registry with validated props, fake transport); architect's stack list updated. Done when: one supervised dry run produces an app that passes SS-1..5 with no hand edits. Depends on: steps 0 and 2.

**4. ccwatts** (`ccwatts`). Scope: playground to React + Vite on the shared tokens.json and themes.css, parity with today's page, clear the 29 lint warnings then strict, Prettier, held majors only after. Done when: parity checklist passes, SS-1..5 and SS-7 pass, Pages deploy ready (the live deploy waits for Chase's go). Depends on: nothing new. `portableTokens` (tokens.json) and `themesCss` are already on main, so no separate web layer is needed first.

**5. pm-tools** (`pm-tools`). Scope: Chase picks which tools stay visible (default: the repo's own scripts and templates plus Stakeholder Twins); each kept tool reaches SS-1..7, rest stay hidden. Done when: `npm test` and `check:private` green, kept tools pass the checklist. Depends on: step 4 patterns.

**6. studio-agents.** Scope: tsconfig, ESLint, Prettier, SHA-pinned Actions, factory-check Gates in CI. Done when: SS-3..5 and SS-7 pass. Depends on: nothing, runs here because it is small.

**7. Portfolio site** (`holroydchase-afk.github.io`). Scope: React + Vite prerendered static build, port pages one at a time, keep the existing CI checks (no animation on the greeting, no third-party hosts). Done when: parity per page, Lighthouse and axe in CI, SS-1..5 and SS-7 pass. Ships through the release train with Chase's go.

## Dependent plans and updated sizes (Nov 30)

Building Blocks (MIT, `@holroyd/building-blocks`) is ready to use. Verified on `main` today: `/native` (tokens, ten themes, components, kit gaps, BottomSheet, tiles), `/platform`, `/app-kit` (state, fakes, fake runner, errors, `parseStored`, `withTimeout`), `/crypto`, `/media`, `/media-cache`, `/upload`, `/messenger`, `/visibility` (SQL and conformance kit), on-device Storybook, and `create-app` (generated app with CI, CodeQL, gitleaks, ESLint, Prettier, jest). Not on `main` yet: **`/chat`** (spec exists, nothing built), the `v0.1.0` tag, `docs/GETTING-STARTED.md`, CI proof that a generated app bundles for web, and a generated app booting in Expo Go on a phone (not yet proven). Rule for every plan below: file changes to Building Blocks as `intake` issues in `building-blocks`, never edit it from another project; pin to `v0.1.0` once it exists, `main` until then.

| Plan | Depends on (Building Blocks) | Still blocked on | Old size | New size | Why it moved |
|---|---|---|---|---|---|
| **Building Blocks** | none | `/chat`, tag, GETTING-STARTED, phone proof (a person) | 2 to 3 d | **1 to 2 d** (+2 d for `/chat`) | Kit gaps, helpers, fake backend, `create-app` are all merged |
| **Hearth** (lane B) | everything above, already imported by Hearth threads | Hearth's tail: fake runner switch, delete its `packages/visibility`, strict lint, `expo-doctor`, Prettier, typed env | 2 to 3 d | **1 to 2 d** | Imports done; only cleanup left. `app/**` merges still wait for Chase |
| **Dad app (balzout)** (lane D) | `create-app` (needs `--supabase` option, planned), `/visibility` for who-sees-what, `/app-kit` fakes and errors, `/native` components, `/upload` if photos | Spec and Chase's first-release answer; Expo Go phone proof | 6 to 8 d | **4 to 6 d** | Starter, visibility core and fakes exist; only the product screens and its schema are new |
| **MVP-o-matic** | `create-app` (done), fake backend and runner (done), `/chat` (not built) | `/chat` for chat-first apps | 3 to 4 d | **2 to 3 d** | Generator can point at `create-app` today; chat hook waits for `/chat` |
| **ccwatts** (lane C) | tokens.json and themes.css only (already taken in, RPG-1..4 merged) | nothing | 2 d | **1.5 to 2 d** | Tokens landed; React playground parity, 29 lint warnings, Prettier remain. Use tokens and CSS, not React Native components, unless Chase wants react-native-web |
| **pm-tools tools** | tokens for any web tool; `create-app` CI files as the template | Chase picks which tools stay visible | 1 to 2 d | **1 to 2 d** | Unchanged |
| **studio-agents** | `create-app/template` workflows are the CI template | nothing | 1 to 2 d | **0.5 to 1 d** | Copy and sync the generated app's CI, ESLint and Prettier files instead of writing a new template |
| **Portfolio site** | tokens; pattern from ccwatts | ccwatts done, Chase's go and the release train | 4 to 5 d | **3 to 4 d** | Tokens and the React + Vite pattern are proven first by ccwatts |

**Dependency graph.** Building Blocks `v0.1.0` and `/chat` come first. Then `create-app` feeds the dad app and MVP-o-matic; `/chat` feeds only the MVP-o-matic chat hook; tokens feed ccwatts, pm-tools web tools and the site; the site waits for ccwatts. Hearth depends on nothing new. Nothing else waits on Hearth.

**Updated total: 16 to 24 agent days** (was 20 to 28), about 2 weeks on the critical path (`create-app` phone proof, then dad app UI, then MVP-o-matic chat hook).

**Next actions.** (1) A person opens a generated app in Expo Go to clear the one unproven item. (2) Build `/chat` in building-blocks, the only missing block anything depends on. (3) Dad app: spec and schema now, UI on `create-app` after the phone proof. (4) Lane C: ccwatts playground, then sync `create-app`'s CI files to studio-agents. (5) Site last, on Chase's go.

## Rough effort (Nov 28 sizes; the Nov 30 table above supersedes it)

Counted in agent working days (one thread, test-first, reviewed), a guess to recalibrate after step 1.

| Step | Days |
|---|---|
| 0 Building Blocks | 2 to 3 |
| 1 Hearth | 2 to 3 |
| 2 Dad app | 6 to 8 (after the spec) |
| 3 MVP-o-matic | 3 to 4 |
| 4 ccwatts | 2 |
| 5 pm-tools | 1 to 2 |
| 6 studio-agents | 1 to 2 |
| 7 Portfolio | 4 to 5 |
| **Total** | **20 to 28 days, about 3 to 4 calendar weeks** |

## Rules so the plan holds

- One product at a time. A new idea goes to `docs/IDEAS.md`, not into the plan.
- Only a P0 security fix or Chase's tap on a decision card may interrupt a step.
- Every step follows the Building Blocks rules: use a block before writing your own, fix or add blocks only in building-blocks (intake issue plus a thin wrapper), no product words in the library. When a step ends, its thread lists the blocks it used and the intakes it filed.
- Every PR follows the studio flow (spec, failing test, build, 3x green, `Agents:` line, HANDOFF.md). Nothing live without Chase's go.
- Each step's thread updates this file's status line and the board in the same PR as its HANDOFF.md.

## Open for Chase

- Approve the order (card in the thread).
- Dad app: what the first release must do, and the repo name.
- pm-tools: which tools stay visible.
