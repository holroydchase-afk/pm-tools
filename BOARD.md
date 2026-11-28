# Studio board

_The one living page for "where is everything, and what's next". Chase never has to find an old plan thread: ask for a plan and the thread checks here first, then picks up the row instead of starting over. Every thread that finishes work updates its row in the same PR as its HANDOFF.md. Cross-project done and waiting-on-Chase items stay in [STUDIO-STATUS.md](STUDIO-STATUS.md); this page is the product-by-product view and the ideas list._

_Last audited: 2026-11-19 (ideas list swept against old threads 2026-11-19), from each repo's HANDOFF.md, README, open PRs and review docs. "Verified" means read in the repo; nothing was run for this audit. Stage words only, no product dates (Chase, Nov 19)._

**Current focus (Nov 28):** convert every storefront product to the standard stack, one at a time: [docs/PLAN-STANDARD-STACK.md](docs/PLAN-STANDARD-STACK.md). New ideas wait in the ideas list until it is done.

## How to use it
- **Chase:** ask "what's the plan for X" or "where are we on X". The answer comes from this page.
- **Threads:** before starting a plan, search this page. Found a row or idea: continue it and say so. Finished something: update the row (Exists, Needs work, Last reviewed) and the idea's status.
- **Statuses:** `idea` (a sentence exists) → `shaping` (a plan or brief exists, not agreed) → `ready` (agreed, waiting for a slot or Chase's go) → `building` (a branch or PR exists). Done items leave the list; the HANDOFF.md of the owning repo keeps the history.
- **Weekly:** the digest lists what moved, what is `ready`, and what needs a call (not built yet, see Ideas).

## Products

| Product (repo) | Stage | Exists (verified in repo) | Needs work | Should exist (recommended) | Last reviewed |
|---|---|---|---|---|---|
| **Hearth** (`hearth`) | building | Expo app with Supabase backend (RLS, notifications, signed media), upload queue, shared MLS messenger package, public clickable demo, 36+ product docs and a decision log. Redesign round 2 live; Paper theme, Easy view and native iPhone tabs in open PRs. | Nov 18 three-seat review: README and case study had to match the live demo; planning gates written by agents read as Chase's promises; CI lacks lint/coverage/audit gates; HANDOFF.md is 130 KB; threat-model gaps (scheduled purge, key rotation) have no plan. Self-host guide (#89) is a stale draft. | Audience-leak eval with a published zero-leak matrix (R51); CI that obeys its own rules (R52); operations: purge, key rotation, error digest (R53); one design doc; first three relatives' real feedback; scope ledger. | 2026-11-18 (portfolio review) |
| **ccwatts** (`ccwatts`) | beta | CLI that estimates Claude Code electricity as a sourced range; 0.2.0 on npm with provenance; Pace and nudge; MCP server; plugin; browser playground on sample data; methodology v0.1.1 and params with sources. | PR #98 (eval scorecard, method v0.1.2, Fable/Mythos priced at Opus tier) waits on Chase's go; GitHub Release v0.2.0 not posted; portfolio intake not sent; repo settings (secret scanning, push protection, `npm-publish` environment) are off; QA-R6 open (no test pins the chat-query reference). | Leverage (your hours vs agent hours, M4.7); `ccwatts bench` to measure token ratios; sanity check from Hausfather or EcoLogits maintainers; held majors (TypeScript 7, tsup 9, zod 4). | 2026-11-16 (HANDOFF); #98 read 2026-11-19 |
| **Role Radar** (`role-radar`) | live | Weekday scanner, 0-100 scoring from an editable `criteria.yaml`, tracker page backed by a database, public demo, MCP server, install plugin scaffold, velocity and pay features. Scans run on request. | Live page not republished since Dream bucket and Velocity merged (needs Chase's "republish"); one manual MCP run on the laptop; demo seed reshape (RR-DEMO-1, UX-R8); VoiceOver check on a real iPhone (UX-R9); public `criteria.yaml` exposes private criteria (intake to move it private); HANDOFF.md is 80 KB. | Plugin alpha test with one friend; Dream bucket live; restart the weekday scan if wanted. | 2026-11-18 (HANDOFF) |
| **Energy Scanner** (`energy-scanner`) | live | Browser-only aura render from a photo (MediaPipe in the page), sample mode, save and share, public demo, case study. No open PRs. In Polish Freeze (harden and UI polish only). | Four `console.*` calls log whole error objects; `check-logs.mjs` not wired into `npm test`; 60-second phone check and iPhone rescan of three real photos pending; its CLAUDE.md still says "never deploy" though Pages deploys on push. | Product-page refresh when the freeze lifts; decide whether it stays on the featured list or moves to "Built". | 2026-11-10 (HANDOFF) |
| **Charlie** (`charlie`) | live | Profile from resume, Munger-style scoring of about 94 tickers, daily paper-trade ideas, screener, chat, paper portfolio; static public demo in the browser (Pyodide); paper-only guardrails tested. | README is stale (says demo "coming soon", uses a banned claim); engine call (Pyodide vs JS port) and next feature (earnings check vs Alpaca paper) open; SEC live fundamentals unverified from the cloud; Hunch pipeline PR #48 and showcase P3 PR #39 open; five Dependabot PRs (#42 to #46) unmerged; run-log CI check not wired. | Earnings check (recommended); one laptop run on live Cboe and SEC data. | 2026-11-17 (HANDOFF) |
| **Crew Clock** (`crew-clock`) | building | Offline-first GPS clock-in PWA, signed punches, boss map, encrypted chat, retention and delete rules, public demo on sample data, privacy contract. | Local clone and `main` last moved Oct 30, so check the repo before trusting this row. PR #41 (geofence fairness eval) open: the shipped rule is loose toward people just outside the fence and the keep-or-tighten call is Chase's; Supabase project setup (docs/SETUP.md) blocks the crew beta; boss "Erase their data" button and B2 purge function unbuilt; known P2 on stale session refresh. | Beta with one team of five; geofence decision from PR #41; Dependabot-free CI. | 2026-11-19 (PR #41 read; HANDOFF on main is older) |
| **Portfolio site** (`holroydchase-afk.github.io`, `portfolio`) | live | One-page site, v67 home with self-hosted font and share card live; product pages and demos under `/<repo>/`; Studio page hidden. | Greeting-animation fix PR awaits merge; hello@ test email unconfirmed; About and product pages not yet in the new home look; demos still load Google Fonts; Dependabot PR #64 (CodeQL 4) open. | v69 copy pass (preview ready, waiting on go-live; share card must be regenerated with it); large portrait once a 1600px photo exists; reader chooser after launch (do not build yet). | 2026-11-18 (HANDOFF) |
| **pm-tools** (`pm-tools`) | live | Build Slate and Near-Term Roadmap app sources, sample-data demo, templates, routines, reviewer personas, STUDIO-STATUS.md, this board. Studio Console hidden. | STUDIO-STATUS.md was last checked Oct 29 and is stale; Dependabot PRs #36, #41, #60, #62 unmerged; Agent Roster empty until studio-agents #27 merges. | Weekly digest that reads this board; per-product "last reviewed" kept current by each thread. | 2026-11-19 |

## Ancillary tools

Small side tools, as opposed to the six products. Full list, top 3 and the paste-in ask for other projects: [docs/ANCILLARY-TOOLS.md](docs/ANCILLARY-TOOLS.md). Model: hero-backgrounds (public, literal name, shareable on LinkedIn).

| Tool | Where | State | Mature? |
|---|---|---|---|
| hero-backgrounds | repo `hero-backgrounds` | shipped v0 | yes (top 3) |
| Cut-Open Palettes | artifact in Hearth project | done, 9 presets | yes (top 3) |
| Stakeholder Twins (+ twin CLI, persona files) | repo `cohort` (rename to `stakeholder-twins`) | working, voices being tuned | yes (top 3) |
| Live color tester | artifacts in Hearth project | works, tied to Hearth | yes |
| Deploy live-check | `hearth` (PR 112) and `ccwatts` workflows | runs in CI on both | yes, one generic Action |
| Token-to-kWh estimator | `ccwatts estimate` (PR #101) | waits on Chase's go | yes |
| Hunch-to-plan template | artifact in Charlie project | done v1 | yes |
| Three-seat review prompt, cloud hook installer, cloud browser check | ccwatts project and repo | working or unproven | maybe |
| Interview flashcards | `templates/interview-flashcards` | working | yes |
| Job-board readers | `role-radar/fetch-boards.py` | working | yes |
| Persona check | pm-tools `scripts/` | working | yes (feature it) |
| Remote check, resume optimizer prompt, night shift prompt | Role Radar, shared folder, pm-tools | working | maybe |
| Fruit theme tester, screen option tester, font picker, glass bar mock | Hearth project and repo | done | maybe |
| Studio agents kit, ux-shots and ux-rules | `studio-agents` | in use | maybe |
| @holroyd/messenger | `hearth/packages/messenger` | works, no outside review | maybe |
| Build Slate, Near-Term Roadmap, Studio Console | `pm-tools` | live, console hidden | maybe |
| Nudge (then Lessons, Sayings) | concept page | parked until after Hearth beta | maybe |

## Ideas and plans

Source docs live in the project folder `pmo/` (project files) or in the repo named. Status is the last known; a thread that moves one updates it here.

| Item | Status | Owner | Source |
|---|---|---|---|
| Hearth review backlog, top five (front door true, no agent gates in public docs, audience-leak eval, CI gates, operations) | ready (1, 2 done or in docs PR; 3 to 5 need Chase's merge) | Hearth | hearth `docs/reviews/2026-11-18-portfolio-review.md`, TRACKER R49 to R53 |
| ccwatts eval scorecard and method v0.1.2 | building (PR #98, waits for Chase's go) | ccwatts | ccwatts PR #98 |
| ccwatts Leverage (M4.7) | ready, waits for Chase's go | ccwatts | ccwatts `IDEAS.md` |
| ccwatts bench (measure token-type ratios ourselves) | idea | ccwatts | ccwatts `IDEAS.md` |
| Pace (work-rhythm signals) | building, shipped sample-only; ANCHORS D15 proposal open | ccwatts | `pmo/ideas/2026-10-30-burnout-tracker.md`, ccwatts HANDOFF |
| Crew Clock geofence eval and keep-or-tighten call | building (PR #41) | Crew Clock | crew-clock PR #41, `docs/evals/geofence.md` |
| Role Radar plugin alpha (install in a second account, fix what breaks) | ready, waits for Chase's go | Role Radar | role-radar HANDOFF (RR-PLUGIN) |
| Role Radar private criteria (move `criteria.yaml` private) | shaping | Role Radar | `pmo/` intakes, role-radar HANDOFF |
| Charlie earnings check or Alpaca paper | shaping, waits for Chase's pick | Charlie | charlie HANDOFF, PLAN.md |
| Charlie Hunch pipeline v1 | building (PR #48) | Charlie | charlie PR #48 |
| Portfolio v69 copy pass | ready, preview made, waits for go-live | Portfolio | `pmo/portfolio/` and the copy thread |
| Portfolio hero leads with the work (no "staff product manager" opener) | ready | Portfolio | portfolio HANDOFF |
| Large portrait photo | ready, waits for Chase's 1600px photo | Portfolio | `portfolio/site-v1/v68-large-portrait/` |
| Move Charlie, Role Radar and Energy Scanner to a "Built" section | idea, waits for Chase's call | Portfolio | `pmo/launch/2026-11-04-launch-plan.md` |
| Reader chooser by category on the site | idea, post-launch, do not build | Portfolio | project memory (Nov 14) |
| Skill chips on home and Built and building page (tap a chip to filter products by skill) | shaping, first round approved, preview made, waits for Chase's look | Portfolio | skills map doc and filter preview made in the Nov 19 thread |
| Ancillary tools: mature the top 3 (hero-backgrounds, Cut-Open Palettes, Stakeholder Twins) into public, literally named repos | ready, waits for Chase's pick of the first one | Studio | [docs/ANCILLARY-TOOLS.md](docs/ANCILLARY-TOOLS.md) |
| Product names | decided: no rename theme; Hearth and ccwatts keep their names, new repos get literal names | Studio | Chase, Nov 20 |
| Site AI: role-aware view and grounded "Ask about Chase" chat | shaping (plan only) | Portfolio | `pmo/site-ai/2026-11-11-harness-and-hallucination-plan.md` |
| Studio Console (real-data dashboard) | idea, hidden until it is stronger; flag `CONSOLE_PUBLIC` | pm-tools | pm-tools HANDOFF |
| Studio OS doneness scorecard and priorities | shaping | pm-tools | `pmo/atlas/2026-11-06-os-scorecard-and-priorities.md` |
| Setup pack for new projects | idea, parked | Studio | `docs/ONBOARDING.md` |
| Run-log hook for cloud sessions (studio-agents #27) | shaping | studio-agents | studio-agents PR #27 |
| Intake issues: demo data, MCP, TypeScript, private-data check | see source | each product | `pmo/intakes/` |
| Burnout and focus guard (evening cutoff) | idea | Studio | `pmo/ideas/2026-10-30-burnout-tracker.md` |
| Nudge: ADHD "keeps coming back until done" task app (one-line entry, escalating reminders, Done and Snooze). Concept page written; Chase has not answered park or build | shaping, parked until after the Hearth beta | Studio | old thread "Scope the alarm ADHD app" |
| ADHD utility belt: Nudge, then Lessons (spaced repeat of lessons learned), then Sayings (one phrase a day), one shared reminder engine | shaping, parked, reminder Nov 23; open unknown is phone push or email | Studio | old thread "Scope ADHD utility belt app" |
| Product names and one theme across all products (ccwatts stays) | shaping (Oct 31 "plain pairs" proposal never adopted; new theme-and-skills thread supersedes it) | Studio | `pmo/` naming doc, thread "Map product skills and theme names" |
| Skills tags per product with a filter on the portfolio (Chase, Nov 19) | idea, being shaped in the theme-and-skills thread | Portfolio | thread "Map product skills and theme names" |
| Umami analytics on the site through a Vercel proxy on a stats subdomain | building (draft PR #76 on the site repo; untested end to end; waits for Chase's website ID and DNS step) | Portfolio | site repo PR #76 |
| Role-aware site first, grounded chat later (plan exists; Chase never answered which to start with) | shaping, recommended: role-aware site first | Portfolio | `pmo/site-ai/` plan |
| "From paper to agents" career story and role-to-story matrix | idea, partly folded into v67 home; open facts: Bigfoot dates, business impacts list, "1 hr to minutes" proposal number unchecked | Portfolio | `pmo/portfolio/2026-11-14-role-to-story-matrix.md` |
| Resume PDF and LinkedIn buttons in the hero | ready, waits for Chase's links | Portfolio | `pmo/portfolio/2026-11-13-pm-shift-research.md` |
| "Bespoke software on demand" lesson as a LinkedIn story (describe the need, not the tool; "or something" prompts) | idea, logged in the lessons log, not yet written up | Studio | lessons log, `pmo/story/story.md` |
| Studio opening standard (chief-of-staff intro, spec, tests, build, PR): paste block into 6 projects and file six intake issues | ready, waits for Chase's paste and "file them" (studio-agents #44, pm-tools #66 docs PRs) | Studio | studio-agents `docs/studio-standard.md` 2a |
| GitHub settings (private vulnerability reporting, secret scanning, push protection) | ready, Chase's click path in STUDIO-STATUS | Studio | [STUDIO-STATUS.md](STUDIO-STATUS.md) |

## What needs Chase's call now

1. **Hearth:** merge order for the open redesign PRs, then who builds the audience-leak eval (R51).
2. **ccwatts:** go on PR #98 (changes the playground footer) and on Leverage (M4.7).
3. **Crew Clock:** keep or tighten the geofence after PR #41; Supabase setup to start the beta.
4. **Charlie:** earnings check or Alpaca paper; Pyodide or JS port.
5. **Role Radar:** say "republish" for the live page.
6. **Portfolio:** go-live for the v69 copy; a 1600px photo; resume PDF and LinkedIn links; Umami website ID and the DNS step; hello@ test email; is the Hearth repo public.
7. **Site AI:** role-aware site first, or both together.
8. **Nudge and the utility belt:** park until after the Hearth beta (recommended), or build the weekend web version.
9. **Studio:** paste the opening block into the six product projects and say "file them" for the intakes; one sweep of Dependabot PRs across repos (17 open) and the GitHub settings clicks.
