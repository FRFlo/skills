---
name: sweep
description: "Audit a repository for bugs, debt, weak tests and security, then fix the chosen batches as PRs."
disable-model-invocation: true
---

# Sweep

Cleans up a repository. The audit changes nothing. Running this skill is an
explicit "full stop" request for the batches the user then chooses.

## Steps

1. **Audit**, read-only:
   - `ponytail-audit` for bugs, risk and what to delete;
   - `ponytail-debt` for the shortcuts left behind;
   - `prune-tests` in audit mode;
   - `security-audit` in its focused mode. Run its full audit only when the
     user asks for one.
2. **Merge the results** into one ranked list without duplicates, split into
   small independent batches.
3. **Let the user choose** the batches. Stop here if they choose none.
4. **Fix each batch** on its own branch from the default branch, under
   `ponytail`, and take it to its own PR with `full-stop`.

`ponytail-debt` and the audits report; only the chosen batches edit code.

## Running the skills

Invoke each skill named here by its name. When the harness does not let you
(some can only be started by the user), read `../<name>/SKILL.md` and follow
it; this request covers that. Each skill gets the task and what earlier steps
found, so skip its greeting and do not ask again for what you already know. If
a skill is not installed, name it and stop.
