---
name: onboard
description: "Prepare a project for coding agents: AGENTS.md, identity and README."
disable-model-invocation: true
---

# Onboard

Sets up what agents and newcomers read first. It writes documentation only:
leave commits and pushes to the user.

## Steps

1. **Agent instructions** with `create-agents-md`.
2. **Identity** with `create-identity-skill`, only for a project with an
   interface and when the user wants it: it is long and asks many questions.
3. **README** with `better-readme`.

Do them in this order: each reuses what the previous one found, so do not read
the repository or ask the same question twice. Finish with the list of files to
review and what is left pending.

## Running the skills

Invoke each skill named here by its name. When the harness does not let you
(some can only be started by the user), read `../<name>/SKILL.md` and follow
it; this request covers that. Each skill gets the task and what earlier steps
found, so skip its greeting and do not ask again for what you already know. If
a skill is not installed, name it and stop.
