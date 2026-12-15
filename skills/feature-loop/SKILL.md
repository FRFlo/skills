---
name: feature-loop
description: "Build a feature or an addition with the user in the loop: one decision per round, the right skill for each step, a checkpoint after every round."
disable-model-invocation: true
---

# Feature Loop

Builds a feature or an addition together with the user. Work in rounds. Each
round settles one thing, does it with the skill that fits, shows the result,
and asks what next. Nothing is built that the user has not seen decided.

Use `think-send` instead when the user wants to answer once and walk away.
With no request given, ask what to build.

## Rules

- **Ask with the harness's question tool** (`AskUserQuestion` in Claude Code,
  `request_user_input` in Codex), not in prose, so the thread shows it is
  waiting. Two to four options, your recommendation first, with its reason.
- **Look before asking.** Anything the code, the docs or an earlier answer
  settles is not a question. List the routine defaults you chose and let the
  user correct them.
- **One decision per round.** Batch only independent questions.
- **Show before asking** when seeing helps: a sketch, a diagram, the screen.
- **Never merge, and never push** unless the user asks. Shipping is a choice at
  the end.

## Steps

### 1. Frame

Restate the request in one sentence. Read the code it touches, and any
`AGENTS.md` or `CLAUDE.md`. Create a branch if you are on the default branch.
Then ask once how to work: commit after each round with `commit`, or once at
the end.

### 2. Rounds

Repeat until the feature is done and the user stops the loop. Pick the next
round from what is still open.

| What is open | Skill that does it |
| --- | --- |
| A choice with real consequences | `grilling` |
| Domain terms, rules, a decision to record | `domain-modeling` |
| Where the new code goes, module boundaries | `codebase-design` |
| Understanding or showing how something works | `show-me` |
| A screen from a design | `build-design` |
| A screen with no design yet | `prototype` |
| Which library to use | `pick-ui-library` |
| Every state of a component | `state-machine` |
| Motion | `motion-pass`, without its shipping step |
| Writing the code | `ponytail` and `karpathy-guidelines` |
| Something breaks | `systematic-debugging` |
| Tests that exist only to pass | `prune-tests` |

Load the matching reference when the stack needs it: `write-swift`,
`shadcn-svelte`, `tailwind-4-docs`, `ask-sonner`, `animate-expo`,
`designing-data-visualizations`.

Build in the smallest slice the user can judge. Prove each slice by running it,
not by reading it. End every round with a checkpoint of three lines: decided,
done and proven, still open. Then ask:

- **Continue** with the next round, named, as the recommendation.
- **Change** something already done.
- **Stop and ship.**
- **Pause**, with what to say to resume.

### 3. Review

Before shipping, review the whole diff with `ponytail-review`. Add
`interface-review` for an interface change, and `security-audit` in its focused
mode when it touches authentication, permissions, input or stored data. Show
the findings and let the user choose which to fix.

### 4. Ship

Ask how: leave it local, open the PR with `file-pr`, or take it to a PR ready to
merge with `full-stop`. Only `full-send` merges, and only if the user says so.

## Running the skills

Invoke each skill named here by its name. When the harness does not let you
(some can only be started by the user), read `../<name>/SKILL.md` and follow
it; this request covers that. Each skill gets the task and what earlier rounds
found, so skip its greeting and do not ask again for what you already know. If
a skill is not installed, name it and stop.
