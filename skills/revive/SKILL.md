---
name: revive
description: "Pick up an old PR, branch or thread and bring it to a PR ready to merge, or drop it."
disable-model-invocation: true
---

# Revive

Restarts stalled work. Running this skill is an explicit "full stop" request
for whatever is worth continuing. With no PR, branch or thread named, use this
thread's own work.

## Steps

1. **Pick the route** from who owns the work:
   - this thread's own old work: `catch-up`;
   - someone else's PR, branch or agent thread: `takeover`;
   - the user's PR that only fell behind: `modernize`.
2. **Ask before dropping.** When the route says the work is obsolete, show the
   evidence and wait before closing anything.
3. **Finish** what is left with `full-stop`.

Every GitHub comment goes through `leaving-pr-comments`. Keep the original
authors' credit, and never merge or close a teammate's PR.

## Running the skills

Invoke each skill named here by its name. When the harness does not let you
(some can only be started by the user), read `../<name>/SKILL.md` and follow
it; this request covers that. Each skill gets the task and what earlier steps
found, so skip its greeting and do not ask again for what you already know. If
a skill is not installed, name it and stop.
