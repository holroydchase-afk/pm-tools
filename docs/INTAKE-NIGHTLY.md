# Nightly intake job

Product Studio runs one scheduled task each night that validates and picks up open `intake` issues in the repos it owns. Other projects can adopt the same job by pasting the prompt below once (replace the repo list and the project name). Rules come from [INTAKE.md](INTAKE.md); this page is the runnable form.

## The audit rules (what "valid" means)
An open intake is valid only if all of these hold. Otherwise close it with a comment (reopenable) or label it.
1. **Not done.** Merged PRs or HANDOFF.md already cover it: close as completed with the PR links.
2. **Not a duplicate or superseded.** Close as duplicate and name the surviving issue.
3. **Not moot.** Hidden products (Charlie, Energy Scanner, Crew Clock, Role Radar demo) are moot (INTAKE.md rule 4): close as not planned.
4. **A checkable "Done when".** Add one in a comment if it is missing, or close audits and review requests as reports (rule 2).
5. **Filed in the owner's repo** (STUDIO-STATUS "Who owns which repo").

Labels the job uses: `needs-chase` (a decision, purchase, login or live-site merge), `paused` (belongs to paused work such as MVP-o-matic), `polish-freeze` (live portfolio change held by the freeze), `stale` (older than 7 days and not picked up).

## The paste (Product Studio's version)
```
Nightly intake run for Product Studio. Rules: pm-tools docs/INTAKE.md and docs/INTAKE-NIGHTLY.md. Use gh api REST only.
Repos I own: holroydchase-afk/holroydchase-afk.github.io, pm-tools, studio-agents, building-blocks, persona-twins (repo name may be stakeholder-twins), plus the PMO files.
1. Read project memory. If it holds an active PAUSE (all threads paused until Chase says go), run in check-only mode: do steps 2 and 5, build nothing.
2. List open issues labeled intake in each owned repo (gh api "repos/<r>/issues?labels=intake&state=open&per_page=100", skip pull requests). If none, stop with no message.
3. Validate each (rules above): close done, duplicate and moot ones with evidence in a comment, add a missing Done-when, label stale after 7 days.
4. Pick up valid ones that need nothing from Chase, oldest first, at most 3 per night and at most 1 per repo. Skip anything labeled needs-chase, paused or polish-freeze, anything about MVP-o-matic while paused, and anything under a freeze or pause named in HANDOFF.md. Do each the studio way: comment "Picked up", staff-pm spec, qa-tdd failing test, engineer, all suites green 3x, one small PR that says Closes #n and updates HANDOFF.md, with an Agents: line. Merge on green, oldest first, with a merge commit, only where the repo's rules allow. Never merge persona-twins, the portfolio main branch or any live demo without Chase's go. Never force-push, delete branches or re-run a failed workflow more than once.
6. If something needs Chase, comment what is needed, add needs-chase and list it.
7. Send ONE morning message with hearthbot post_message: closed (count), picked up and merged, PRs waiting on his go (in merge order), and the needs-chase list with one line each. Send nothing if nothing changed.
```

## Adopting it in a product project
Replace the repo list with the project's own repo and drop the "never merge" names that do not apply. Schedule it nightly, after the 1:17 AM Eastern release train is not required; product repos that do not ride the train should run it any time overnight.
