---
name: retro
description: "Keep what this session taught, and update the project's onboarding files (AGENTS.md, DESIGN.md, identity skill, README) so they stay consistent."
disable-model-invocation: true
---

# Retro

Records what the session taught, so the next one starts with it, and keeps the
files `onboard` produced consistent with each other. A lesson goes into the
file that already owns that kind of knowledge, never into a new parallel one.

## Steps

1. **Take stock** of what `onboard` left: every `AGENTS.md` and `CLAUDE.md`,
   `DESIGN.md`, the project identity skill and its lint rules, the README and
   the other project skills. Read them before judging anything. If none exist,
   say so, offer `onboard`, and carry on with step 2 only.
2. **Collect the lessons**:
   - corrections of taste, with `learn-taste`;
   - procedures that took several tries, with `self-learning`;
   - standing rules the user stated for agents ("always", "never", a check to
     run, a limit).
3. **Give each lesson one home**:

   | Lesson | Home | Written with |
   | --- | --- | --- |
   | A design correction | `DESIGN.md`, the identity skill, a lint rule | `learn-taste`; `create-identity-skill` in refresh mode when a documented value no longer matches the code or a decision |
   | A standing rule for agents | `AGENTS.md`, in the folder it concerns | `create-agents-md` in add mode |
   | A procedure | a project skill | `self-learning`, updating an existing skill before creating one |
   | A fact readers need (setup, commands, behaviour) | the README | `better-readme` |
   | How onboarding itself should work | the onboarding skill concerned | see "When the lesson is about a skill" |

4. **Reconcile before writing.** For every lesson, look in the other files:
   - Is it already said elsewhere? Keep one source of truth and make the others
     point to it.
   - Does a file now contradict it, or say something this session made false?
     Fix that line in the same change.
   - Does the `AGENTS.md` line that sends agents to the identity skill, or to
     a procedure, still hold?
5. **Show it all at once**: for each lesson, its home, the exact change, and
   what it replaces or contradicts. Write only what the user approves, even
   where a skill would save on its own.
6. **Check the result** with the checks those skills provide (the
   `create-agents-md` checker, the design lint), and report what changed and
   what is still inconsistent.

Record each lesson once. When the session taught nothing worth keeping and
nothing is out of date, say so and write nothing.

## When the lesson is about a skill

Sometimes the correction is about the method, not the project: the user changed
how `AGENTS.md`, the identity or the README should be written. Then the skill
is the home, with two cases:

- **Maintained in this repository** (`create-agents-md`, `create-identity-skill`,
  `onboard`, `retro`): edit it with the user's approval. Afterwards check that
  the skills that route to it still describe it truly: the table above, the
  modes the others name, `onboard` and the README row.
- **Synced from upstream** (`better-readme`, `learn-taste`, `self-learning`, or
  any skill listed in `skills-sources.lock.json`) **or installed from
  elsewhere**: never edit the copy, since the next sync or reinstall erases the
  change. Write the project's variant where it survives, in `AGENTS.md`, and
  offer the change to the upstream repository.

Only edit a skill whose source folder is in the repository you are working in.

## Running the skills

Invoke each skill named here by its name. When the harness does not let you
(some can only be started by the user), read `../<name>/SKILL.md` and follow
it; this request covers that. Each skill gets the task and what earlier steps
found, so skip its greeting and do not ask again for what you already know. If
a skill is not installed, name it and stop.
