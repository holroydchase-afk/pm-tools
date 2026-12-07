# Repo consolidation and account rename: ref checklist

_Prepared Dec 7, 2026. Nothing here has been executed. Order: (1) rename the account to `chaseholroyd`, (2) one scripted fix-up pass, (3) consolidate. Chase's rule for the grouping: a repo stays on its own when an agent needs it there to work well, or when a PM or engineer would fork it as something useful by itself. Everything else folds in. Starting fresh is fine, so history is optional._

## What the Dec 7 rename check found
- `persona-twins` was renamed to `stakeholder-twins` (Chase's pending rename). Fixed: studio-agents `sync-audience.sh` (the one constant), its README, `docs/stakeholder-agent-plan.md`, `settings/repo-settings.json`.
- `portfolio` is not a new rename: it became `holroydchase-afk.github.io` on Oct 21. Only the project's repo list still says `portfolio`.
- Left on the old names on purpose (redirects work, site is frozen): site `docs/link-map.md`, the Stakeholder Twins card link in `index.html`/`building.html`, and site HANDOFF history. Fold into the site pass below.

## Recommended grouping (7 public repos from 17)
| Repo | Why it stands alone | Folds in |
|---|---|---|
| hearth | Flagship product (Chase's call: never fold) | - |
| ccwatts | Forkable CLI, published to npm | - |
| building-blocks | npm package Hearth depends on | fruit-palettes, hero-backgrounds |
| studio-agents | Agents and plugins install from a repo path | pm-tools templates and routines, stakeholder-twins (the stakeholder plugin already reads its personas) |
| mvp-sandbox, later MVP-o-matic | Runner for the agent pipeline | - |
| chaseholroyd.github.io | Must be the account's user site (becomes `chaseholroyd.github.io`) | websites (private, stays private) |
| projects | The shelf: small demos and prototypes, one folder each | role-radar, energy-scanner, crew-clock, charlie, pm-tools apps and demos |

Stay private and uncounted: atlas-portfolio, balzout, websites. Open calls: charlie (keep own repo if the Pyodide demo grows), crew-clock (real crew uses it; pin from `projects`), role-radar privacy check before it stays public.

## Step 1: account rename (Chase, GitHub Settings, Change username)
- User site repo must become `chaseholroyd.github.io` (rename `holroydchase-afk.github.io` right after). Keep `CNAME` = chaseholroyd.com. Verify the Pages custom domain and Enforce HTTPS afterward.
- GitHub redirects old repo URLs, but not Pages `*.github.io` project URLs and not `raw.githubusercontent.com` in every case. Do the fix-up before relying on redirects.
- Pages deploy failing with "No artifacts named github-pages": dispatch `pages.yml` on main, never re-run.

## Step 2: scripted fix-up (replace `holroydchase-afk` with `chaseholroyd`)
Files outside docs/HANDOFF text that can break (counts of files mentioning the account, Dec 7): studio-agents 58, ccwatts 33, hearth 32, site 30, pm-tools 26, charlie 22, energy-scanner 17, crew-clock 13, building-blocks 12, persona-twins 10, role-radar 9.
Code and config to fix first:
- studio-agents: `settings/repo-settings.json` (14, `owner` fields), `tools/apply-repo-settings.mjs`, `tools/release-train.mjs`, `tools/studio-scorecard.mjs`, `templates/scripts/{log-agent-run.sh,check-logs.mjs,check-handoff-status.sh}`, tests (`repo-settings-*`, `portfolio-drift`, `front-door-app`, `feedback-widget`, `studio-scorecard`, `ux-build-eval`, `stakeholder`). Synced copies in every product repo come from `templates/`, so re-run `scripts/sync.sh` in each repo after.
- Tests that hard-code the owner: charlie `test_pages.py`, `test_guardrails.py`; pm-tools `console.test.ts`, `console.config.json`; ccwatts `tokens-source.test.ts`, `methodology/params.json`; hearth `bbImport.test.ts`; site `tools/build.py` and `scripts/link-map.py`.
- Package and install paths: `@holroyd/building-blocks` is a scope, not the account, so it stays. Marketplace line `chase-studio` install paths and plugin READMEs that say `holroydchase-afk/...`.
- Workflows with owner or Pages URLs: 7 site workflows, plus each repo's `pages.yml`. `PORTFOLIO_INTAKE_TOKEN` secrets and any `actions/` references to `holroydchase-afk` need a re-check.
- Intake issues, scheduled triggers and environment allowlists reference repos by name.

## Step 3: consolidate (after step 2 is green)
1. Link and demo-URL checker passes first (site `scripts/link-map.py` plus a test that every `chaseholroyd.com/<path>/` still returns 200).
2. Move folded repos into `projects/` (or their target) one at a time; preserve public paths (`/role-radar/`, `/energy-scanner/`, `/pm-tools/`, `/crew-clock/`, `/charlie/`) by building them into the site repo's Pages output, or by keeping redirects.
3. Archive (never delete) emptied repos with a README pointer. Archived repos lose Pages, so confirm the site no longer depends on them first.
4. Project settings that change (Chase's side, or the GitHub App thread): the repo list on this project, the `repo-settings.json` seed list, environment allowed hosts, subscribed PR watches (they stop receiving events under old names).
5. Update HANDOFF.md in every surviving repo and the studio status page in the same change.

## Open questions for later
- Keep history (subtree or filter-repo) or start fresh? Chase said fresh is fine; fresh loses stars, PR numbers cited in HANDOFFs and `agent-misses` links.
- Whether `studio-agents` keeps its name (renaming it breaks sync links in ten repos).
