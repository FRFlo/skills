---
name: create-agents-md
description: Creates, audits, restructures and maintains AGENTS.md files (root and nested, with the CLAUDE.md bridge) from two sources - evidence in the repository and the user's own choices about how agents should work (autonomy, commits, checks, limits) - without useless context. Use when the user asks to write, improve, shorten, split or review an AGENTS.md or CLAUDE.md, to document a project for coding agents, to record a standing rule or correction for all future sessions, or when agent instructions look stale, bloated or ignored.
---

# Create AGENTS.md

An AGENTS.md is paid for in every session, by every task, including those it does not concern. A line earns its place when it changes what an agent does. Everything else dilutes the lines that matter.

The evidence points the same way: in [Evaluating AGENTS.md](https://arxiv.org/abs/2602.11988) (2026), generated context files slightly *reduced* task success and raised cost by over 20%, while files written by the developers helped a little. A summary of the repository is worth less than nothing. What helps is what the repository cannot tell an agent by itself. That comes from two places:

- **evidence**: hidden couplings, real commands, mistakes already made;
- **the user's choices**: how far agents may go, what to check, what to keep, what irritates them. Nobody can deduce these, so they are found in what the user has said, or asked.

**Restructuring is long work, and checking against the code is most of it.** A hundred old lines mean dozens of files opened. Stop in only two cases: to put a round of questions to the user, or because every group of the ledger is done. Lines left unexamined, a large file or an absent user are not reasons to hand back: take the next group. If the session does have to end early, leave whole groups finished rather than touch-ups everywhere, and name the next group, so that "continue" is enough to resume from the ledger.

In Codex, suggest that the user start with `/goal`, with what counts as finished: it keeps the agent going where a plain request stops early. Example: `/goal Restructure the AGENTS.md files with create-agents-md. Finished when ledger.mjs --progress shows nothing left and --lost is explained.`

## The test for every line

> Would a competent agent with this repository and its tools get this wrong without the line, and would the mistake be costly or noticed late?

- **No**: leave it out. The agent will read `package.json`.
- **Yes, and a check can catch it**: propose the check (lint rule, type, test, hook). Keep a line only for the reason.
- **Yes, but only in one folder or one kind of task**: put it in a nested file or a skill, with a pointer.
- **Yes, anywhere**: it belongs in the root file.

## Hard rules

1. **Evidence or nothing.** Every line traces to a file, a command you ran, a commit, a review comment or something the user said. Never write a convention because projects usually have it.
2. **Check the commands you document.** Compare each one with the manifest and CI, then run it. If it cannot run here (no dependencies, no network, deploy, device, credentials), say so in the report, not in the file. `bun test` and `bun run test` are not the same command: cite the one CI uses. Never run deploys, migrations or destructive commands just to verify them.
3. **The present, not the story.** No test counts, no "recently", no account of a past session. History lives in Git.
4. **Nothing disappears silently.** When rewriting a file, account for every rule, limit, value and order that is removed or moved. Shorter is not the goal: a shorter file that lost a constraint is worse than the long one. Nor is moving enough: **a false line moved word for word is still false.**
5. **The user's rules are theirs.** Keep their strength and scope. Do not weaken, widen or delete one because it looks odd: ask. A permission given once never becomes a standing one.
6. **Keep the language of an existing file.** Translating it is a change the user decides.
7. **Do not touch generated blocks** (`<!-- tool:start -->` … `<!-- tool:end -->`). Their tool rewrites them.
8. **No secrets**, internal hosts with credentials, or personal data. The file is committed.

## Pick the mode

| Situation | Mode |
| --- | --- |
| No file, or an empty template | **Create**: phases 1 to 7 |
| A file exists and is long, stale, ignored or contradictory | **Restructure**: phase 1, then [references/audit.md](references/audit.md), then 3 to 7 |
| "Add this rule", "always…", "stop doing X" | **Add**: [references/user-choices.md](references/user-choices.md), sections 4 and 5, then phase 6 |
| "Is our AGENTS.md any good?" | **Audit**: [references/audit.md](references/audit.md), report only, change nothing |

## Phase 1: See what exists

1. `git status`. Do not overwrite uncommitted work in the files you are about to edit.
2. Find every instruction file: `AGENTS.md`, `AGENTS.override.md`, `CLAUDE.md`, `.claude/rules/`, `GEMINI.md`, `.cursor/rules/`, `.github/copilot-instructions.md`, `.github/instructions/`, and the project skills (`.agents/skills/`, `.claude/skills/`). Read the instruction files in full, the skills' `SKILL.md` and, beyond that, only what a line you are judging refers to. Contradictions between them are the first thing to fix.
3. If some exist, run the checker and keep its output as the baseline:

   ```sh
   node <skill folder>/scripts/check.mjs <repo>
   ```
4. Note which agents the team uses (config folders, the user's words). It decides the bridges in [references/placement.md](references/placement.md).

5. When restructuring, create the ledger: one row per old line, grouped by the part of the code it talks about, with the files to open.

   ```sh
   node <skill folder>/scripts/ledger.mjs <repo> > <outside the repo>/ledger.md
   ```

   Then work **one group at a time, from start to finish**, as described in [references/audit.md](references/audit.md), section 4: the first group is already an improvement, and you can resume at the next one. `ledger.mjs --progress <ledger.md>` lists what remains. The work is finished when nothing does.

## Phase 2: Collect evidence

Work through [references/evidence.md](references/evidence.md): CI and manifests for the real commands, Git history for reverts and repeated fixes, hidden couplings with `scripts/cochange.mjs`, guards in the code, review comments, and the user's corrections.

Keep a working list in a file outside the repository, one row per candidate. The user's answers go there too as they come, so that a long or interrupted session loses nothing:

| Candidate line | Evidence | From | Cost of getting it wrong | Scope |
| --- | --- | --- | --- | --- |
| Apply migration before deploying the server | `deploy.yml:41`, revert `a1b2c3d` | repository | Production down | Root |
| Never push to the main branch | "I do the merges" | user | Review bypassed | Root |

**Done when** every source in the reference has been read or marked as absent or out of reach, each candidate has its evidence, and, when restructuring, `--progress` shows no row left.

## Phase 3: Have the user choose

Follow [references/user-choices.md](references/user-choices.md).

1. Collect what they have already said: this conversation, their corrections, their own commits.
2. Among the choices in section 2, keep those that the evidence leaves open and that would change what an agent does here.
3. Ask in rounds of four at most: what you found, options with their daily consequence, your recommendation. Also ask which of two contradictory conventions wins.
4. Note for each rule whether it comes from the user, was delegated to you, or was deduced from the repository.

If nobody can answer: write no new autonomy rule, delete no existing rule whose intention is in doubt, choose what can be undone, and give the user the questions ready to be answered. If they hand over the choice ("do what seems best"), decide, and list those points in the report.

## Phase 4: Filter and place

1. Put each candidate deduced from the repository through the test above. For a new file, expect to reject more than half. For lines someone already wrote, use the verdicts in [references/audit.md](references/audit.md) instead.
2. Give each survivor one home, with [references/placement.md](references/placement.md): check, nested file, skill, docs, or root.
3. A choice explicitly made by the user passes the test by nature. Only its place and wording are discussed.

## Phase 5: Write

Start from [assets/AGENTS.template.md](assets/AGENTS.template.md) (or [assets/AGENTS.nested.template.md](assets/AGENTS.nested.template.md) for a subfolder) and follow [references/writing.md](references/writing.md). Delete every section that has nothing to say.

- **Language**: that of the existing instruction files, otherwise of the docs and commits.
- **Order**: what prevents the worst mistakes comes first. Tools that hit a size limit cut the end.
- **Size**: aim for under 100 lines at the root. Above 200, split. These are ceilings, not targets: 20 good lines are a fine file.
- **Bridge**: add the `CLAUDE.md` bridge only when a tool needs it.

## Phase 6: Verify

1. `node <skill folder>/scripts/check.mjs <repo>`: zero errors. Read each warning and fix it or know why it stays. Pass the files that received moved content too: `check.mjs <repo> docs/uploads.md …`.
2. Run each documented check command as written, from the folder the file implies: lint, types, tests, build. Not servers, installs, deploys, migrations, resets or publications.
3. **When rewriting**: `node <skill folder>/scripts/ledger.mjs <repo> --lost` lists the values and names that are no longer anywhere. Each must be a deletion justified in the ledger, or be restored. Then reread the old prohibitions and orders, which the script cannot see.
4. **Cold read.** Take three real tasks from recent commits: one ordinary, one in the most dangerous area, one in the most specialised folder. For each, list the files an agent would load and the lines that would change its behaviour. A new line that helps none of them, nor any other task you can name, goes. Three tasks do not prove that an old rule is useless. A mistake that history shows and no line prevents is a gap.
5. Look for contradictions: between root and nested files, between files and lint config, between files and skills.

A fresh agent is a better judge than you, who know the answers. If the user agrees to the cost, give one of the three tasks to a new session with and without the file and compare.

## Phase 7: Report

The ledger stays in its file. The message to the user is short:

- files created or changed, and their size before and after;
- **the rules that come from the user** (or "none, nobody could answer"), then those deduced from the repository or decided by you, which are the ones to reread;
- what was left out on purpose, and where moved content went;
- rules that should become checks, with the layer `enforce-rules` would choose;
- commands not verified, questions still open.

Commit only if asked.

## Keeping it alive

Ask whether agents may maintain the file. If so, put these two lines in it, in its own language:

> When a change makes a line here false, fix the line in the same commit.
> Add a line only after a real mistake, next to the code it concerns, and remove one that a check now covers.

Audit again after the team changes model or agent: lines written against an older model's mistakes are often over-applied by the next one.

When an agent breaks a rule that is already written, the answer is rarely to repeat it louder. Check, in order: was the file loaded, is the rule specific enough to check, is it buried, does something contradict it, could a check enforce it?

## Anti-patterns

| What gets written | Why it fails | Instead |
| --- | --- | --- |
| Autonomy rules invented by the agent | They look like the user's will and nobody agreed to them | Ask, or leave out |
| Directory tree, dependency list | An agent lists files faster than it reads yours, and yours is already out of date | The one folder whose role is misleading |
| "Write clean, tested code" | Changes nothing | The command that must pass |
| A paragraph per feature | Every task pays for every feature | Nested file or skill, plus one routing line |
| "Last run: 97 of 100 tests passed" | Read as a fact about today | The known false failure and how to recognise it, or nothing |
| Rules the formatter applies | Already enforced | Nothing |
| The same rules in CLAUDE.md and AGENTS.md | They drift apart | One source, one bridge |
