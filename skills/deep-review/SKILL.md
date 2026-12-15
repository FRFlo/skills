---
name: deep-review
description: "Review an important change for bugs, security and simplicity, with a second model, and report."
disable-model-invocation: true
---

# Deep Review

Reviews a change and reports. It changes no code, pushes nothing and posts no
comment unless the user then asks. With nothing named, review the current
branch against its base, uncommitted changes included.

## Steps

1. **Review it yourself** with `ponytail-review`.
2. **Check security** with `security-audit` in its focused mode when the change
   touches authentication, permissions, user input, secrets or stored data. Do
   not start its full audit.
3. **Get another opinion**, one round only:
   - `sol-loop` by default;
   - `council` for security, data loss or concurrency, or when the user asks.
   Take only their review step: override their fix and re-review loops, and
   tell the reviewers to stay read-only.
4. **Sort every finding** with `receiving-code-review`: check it against the
   code, then keep, dispute or drop it.
5. **Report** one ranked list, with the evidence, the source of each finding
   and what was not inspected.

For an interface change, add `interface-review`. For Swift, add `write-swift`.

## Running the skills

Invoke each skill named here by its name. When the harness does not let you
(some can only be started by the user), read `../<name>/SKILL.md` and follow
it; this request covers that. Each skill gets the task and what earlier steps
found, so skip its greeting and do not ask again for what you already know. If
a skill is not installed, name it and stop.
