# Plan: convert every storefront product to the standard stack

Chase, Nov 28: convert all products, one at a time, to Building Blocks, React, TypeScript and the backends that fit (Supabase, Expo, Backblaze), and do not veer from the plan until it is done. This is the studio's single focus. Status: **reassessed Nov 28** after Chase pasted the Building Blocks rules. Order unchanged and still not approved. Step 0 is smaller than planned, ccwatts no longer waits on a new web layer, and step 1 starts when Chase says Hearth is done (its HANDOFF still shows the R62 fixes in progress, Gallery PR 232 awaits his merge).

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

Serial rule: step N+1 does not start until step N's done test passes. Chase can reorder only through a decision card.

## Per product: scope and done test

**0. Building Blocks** (repo `building-blocks`, issue 4). Already on main (Nov 28): tokens, ten themes, 20-odd components including BottomSheet and the tiles, `/platform` storage, secure session, haptics, bytes, upload store, file folder, save to phone, `/app-kit` format, ErrorBoundary, nav, error helpers, and the state patterns (`createLastSeen`, `createPrefs`, `chooseRuntime`, `chainClears`) with the object store. Still to build: kit gaps (PhotoTile, Chip, ListRow, SearchField, EmptyState, ErrorState, ScreenHeader, Badge, Row/Stack), `parseStored(schema)`, `withTimeout`, the fake-backend pattern out of Hearth, then `create-app`. `/chat` moves to step 3. Done when: Hearth's generic code is all here, `create-app` boots on a phone, Storybook builds, every quality bar is green 3x. Depends on: nothing.

**1. Hearth** (`hearth`). Scope: import PRs after a re-diff (the only change Hearth makes to its own code), delete the copies, then close SS gaps: typed env parse, `expo-doctor` in CI, Prettier, strict lint at zero warnings. Done when: Hearth runs on the library, jest green 3x, an Expo dev build opens on a phone, SS-1..7 pass. Also: Hearth's DS-1..DS-9 and grandparent overrides stay in Hearth, layered on top. Merges to `app/**` wait for Chase's word (DEC-48).

**2. Dad project-manager app** (new private repo, name with Chase). Scope: staff-pm spec first (users, the daily-task call, brand-revival and licensing operations), then Expo app from `create-app`, Supabase with RLS, the call or text step. Done when: a real task flows end to end on a phone, RLS tests pass, SS-1..7 pass. Depends on: step 0 `create-app`. The spec needs Chase's answers on what the first release must do.

**3. MVP-o-matic** (`studio-agents`, pipeline plan). Scope: scaffold templates generate from `create-app`; `/chat` layer (message list, composer, component registry with validated props, fake transport); architect's stack list updated. Done when: one supervised dry run produces an app that passes SS-1..5 with no hand edits. Depends on: steps 0 and 2.

**4. ccwatts** (`ccwatts`). Scope: playground to React + Vite on the shared tokens.json and themes.css, parity with today's page, clear the 29 lint warnings then strict, Prettier, held majors only after. Done when: parity checklist passes, SS-1..5 and SS-7 pass, Pages deploy ready (the live deploy waits for Chase's go). Depends on: nothing new. `portableTokens` (tokens.json) and `themesCss` are already on main, so no separate web layer is needed first.

**5. pm-tools** (`pm-tools`). Scope: Chase picks which tools stay visible (default: the repo's own scripts and templates plus Stakeholder Twins); each kept tool reaches SS-1..7, rest stay hidden. Done when: `npm test` and `check:private` green, kept tools pass the checklist. Depends on: step 4 patterns.

**6. studio-agents.** Scope: tsconfig, ESLint, Prettier, SHA-pinned Actions, factory-check Gates in CI. Done when: SS-3..5 and SS-7 pass. Depends on: nothing, runs here because it is small.

**7. Portfolio site** (`holroydchase-afk.github.io`). Scope: React + Vite prerendered static build, port pages one at a time, keep the existing CI checks (no animation on the greeting, no third-party hosts). Done when: parity per page, Lighthouse and axe in CI, SS-1..5 and SS-7 pass. Ships through the release train with Chase's go.

## Rough effort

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
