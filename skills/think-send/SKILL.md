---
name: think-send
description: "Settle a vague feature with questions up front, then ship it unattended to a merged PR."
disable-model-invocation: true
---

# Think Send

Takes a fuzzy feature to a merged PR. All questions come first; after them the
user stops watching. Running this skill is an explicit "full send" request that
starts once the user has confirmed the decisions.

## Steps

1. **Settle the choices** with `grilling`. Use `show-me` when a diagram or a
   sketch of the code answers faster than prose.
2. **Name the concepts** with `domain-modeling` when the feature adds or changes
   domain terms.
3. **Shape the modules** with `codebase-design` when it adds or changes an
   interface between modules.
4. **Confirm once**: the outcome, the decisions, the defaults you chose and what
   is out of scope. Wait for the answer.
5. **Build and ship** with `full-send`, writing the code under `ponytail` and
   `karpathy-guidelines`.

When the feature is mostly a screen, use `ui-feature`: taste needs the user's eyes
before a merge.

## Running the skills

Invoke each skill named here by its name. When the harness does not let you
(some can only be started by the user), read `../<name>/SKILL.md` and follow
it; this request covers that. Each skill gets the task and what earlier steps
found, so skip its greeting and do not ask again for what you already know. If
a skill is not installed, name it and stop.
