---
name: prove-done
description: Defines and proves "done" for a code change with checks anyone can rerun - acceptance tests fixed before the code changes, the same checks CI runs, a run from a clean checkout, the changed behaviour exercised in the running software, and a review by someone who did not write it. Also integrates split work one piece at a time. Use when asked to prove a change works, to set acceptance criteria, to check that local checks match CI, or before calling a long or unattended task finished. Not for opening or watching the pull request (full-stop, babysit-pr) or for the rendered proof of a visual change (visual-proof).
---

# Prove done

"The tests pass" proves only what the tests cover, in the folder where they ran, as judged by whoever wrote both. Done means the real problem is solved, shown by checks someone else can rerun from a clean checkout and get the same result.

## Boundaries

- Use the repository's own commands. Find them in CI and the manifests; never invent a command name or say one ran when it did not.
- Do not change permissions, hooks, CI secrets, merge rules or other protections, and never weaken a check to make it pass. When a control would help, hand it to `enforce-rules`.
- Use test data and test credentials only. Do not run deployments, migrations against shared data or anything outward-facing to prove a change.

## Size the proof

Choose the depth from what a mistake would cost and how late it would show, say which one you chose, and let the user change it:

| Change | Proof |
| --- | --- |
| Small and easy to revert: copy, a style, a local fix | The affected check, once, and a look at the result. Skip the rest and say so |
| Ordinary feature or fix | Every step below, once |
| Hard to undo or hard to reproduce: migration, stored data, access rights, money, concurrency, an intermittent bug | Every step below, repeated or widened until the evidence settles it |

Rerun a check that passed only when something it covers has changed, or when the result was intermittent. A slow check is not a reason to go down a row, and neither is a deadline. If the user asks for less, do less and list what was not proved.

## 1. Fix "done" before the code changes

1. Write the outcome as a few observable checks, from the outside: the public interface, the command line, a request, a user flow. A check that knows the implementation fails valid solutions and passes wrong ones.
2. Pick the kind that fits:
   - **end to end**: one real flow, start to finish;
   - **property**: a rule that must hold over many generated inputs;
   - **differential**: for a refactor or a migration, record what today's code returns on generated inputs, then compare after the change;
   - **measured**: for speed, size or accuracy, record today's score with the exact command, inputs and machine, and how much it varies between runs. Keep a change only when it wins by more than that variation and the other checks still pass. Judge the final score on cases not used for tuning.
3. Add at least one input that must be refused, and the behaviour that must not change.
4. Run them now. New behaviour must fail today; preserved behaviour must pass today. A check that already passes for the wrong reason proves nothing.
5. When the user is present, show them the checks before implementing. Commit them on their own, before the implementation, so any later edit to them shows in the diff. Never change an acceptance check to make it pass; if one is wrong, say why, change it in its own commit and tell the user.

For a bug, the first check is the reproduction (`systematic-debugging`).

## 2. Run what CI runs

1. Read the CI configuration for pull requests and list every step it runs, with its exact command, environment and versions.
2. Use the repository's single check entry point when it has one. When it has none and the user agrees, propose one script that runs every pre-PR check from a fresh clone, starts services only when needed, runs all checks instead of stopping at the first failure, summarises what failed and exits non-zero on any failure. Keep it fast enough to run at every step; leave slow checks to CI and list them.
3. Compare, step by step:

   | CI step | Run here | Same command and environment | Note |
   | --- | --- | --- | --- |
   | `npm run lint` | yes | yes | |
   | `npm run test:e2e` | no | | needs a browser service; left to CI |

   Look for a different spelling of the same command, missing environment variables, another runtime version, a conditional job that CI skips and reports as passed, and local-only checks CI never runs. Every "no" goes in the report.

## 3. Run from a clean state

Run the checks in a fresh clone or a new worktree of the commit, not in the working folder with its caches, generated files and untracked leftovers. Headless, test data only. A change that passes only in your own folder is not done.

## 4. Exercise the software

Start it with the documented commands, go through the changed path, try the input that must be refused, and keep the output or a capture. Tests show that code behaves; this shows that the product does. For a visual change, use `visual-proof`.

## 5. Prove the checks can fail

Break one acceptance assertion on purpose, in a scratch copy or an uncommitted change, and confirm the check turns red with a readable message. Restore it and confirm it is green again. A check never seen failing may not run at all.

## 6. Get an independent review

The author, human or agent, knows what the code was meant to do and reads that into it. Before calling it done:

- Give a reviewer who did not write it the diff, the acceptance checks and the repository's review rules, without your reasoning. A fresh subagent or session will do when the harness offers one and the user allows it; `ponytail-review` is the method. For an important change, suggest `deep-review` to the user.
- Check each finding against the code with `receiving-code-review`: fix what holds, list the rest with the reason.
- The reviewer finds, the author fixes, the merge rules decide. Nobody approves their own work.
- With no reviewer available, review it yourself from the diff alone and say the review is not independent.

## 7. Work split into pieces

When the work is split, prove each piece with the steps above, then integrate them one at a time:

- Pieces that run at the same time never touch the same files. A piece that depends on another starts from the integrated prerequisite, not alongside it.
- Integrate onto the up-to-date base, one piece at a time, and run the full check after each. A piece that breaks it goes back to its author with the output.
- Refuse a piece whose report has no check output: "done" without evidence is a claim.

## 8. Decide and report

For the small row, done when its affected check passes and the result was seen. Otherwise, done when the acceptance checks pass, the CI checks pass from a clean state, the software was exercised, the real problem is solved beyond the cases tested, and review findings are fixed or listed. Stop and report instead when a check cannot run here, when the same failure repeats without new evidence, or when the next step needs approval.

Report:

- each command exactly as run, and its result;
- the parity table's gaps and what was left to CI;
- what was exercised and the evidence;
- the review: who, what was found, what was fixed or left;
- what was not verified, and why;
- decisions taken alone, risks, and how to revert.

Cases to check this skill against are in [references/evaluation.md](references/evaluation.md).

Inspired by [Rethinking Claude Code best practices](https://claude.dev/blog/rethinking-claude-code-best-practices/) and [Getting the most out of Opus 5.6](https://claude.dev/blog/getting-the-most-out-of-opus-5-6/) (December 2026). Their text and prompts are not reproduced.
