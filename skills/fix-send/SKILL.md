---
name: fix-send
description: "Find the root cause of a bug, fix it small and ship it unattended to a merged PR."
disable-model-invocation: true
---

# Fix Send

Takes a bug to a merged PR. Running this skill is an explicit "full send"
request. With no bug described, ask which one.

## Steps

1. **Find the cause** with `systematic-debugging`. Keep the reproduction: it is
   the proof of the fix.
2. **Fix it** with `ponytail` and `karpathy-guidelines`: the smallest change at
   the cause, nothing around it.
3. **Ship it** with `full-send`, from proof to merge.

If the cause cannot be reproduced or shown, do not ship a guess: ask.

Use these when the bug is in their area: `write-swift`, `shadcn-svelte`,
`tailwind-4-docs`, `ask-sonner`, `animate-expo`, `animation-performance`.

## Running the skills

Invoke each skill named here by its name. When the harness does not let you
(some can only be started by the user), read `../<name>/SKILL.md` and follow
it; this request covers that. Each skill gets the task and what earlier steps
found, so skip its greeting and do not ask again for what you already know. If
a skill is not installed, name it and stop.
