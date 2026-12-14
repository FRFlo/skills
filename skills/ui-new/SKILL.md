---
name: ui-new
description: "Build a new screen or component, from the design or from variants, to a PR ready to merge."
disable-model-invocation: true
---

# New UI

Takes a new screen or component to a PR the user merges. Running this skill is
an explicit "full stop" request.

## Steps

1. **Choose the direction.**
   - With a Figma file or an image, use `build-design`.
   - Without one, use `prototype`, let the user pick a variant, then keep only
     that one.
2. **Choose a library** with `pick-ui-library`, only when the screen needs one
   the project does not have.
3. **Check every state** with `state-machine`. Let the user look, then remove
   its throwaway page.
4. **Ship** with `full-stop`. Attach screenshots to the PR.

Use these when the project or the screen calls for them: `shadcn-svelte`,
`tailwind-4-docs`, `ask-sonner`, `designing-data-visualizations` for any chart,
`animate-expo` or `write-swift` for a mobile app.

Delete variant pickers and scratch pages before filing the PR. To harden the
result afterwards, use `ui-pass`.

## Running the skills

Invoke each skill named here by its name. When the harness does not let you
(some can only be started by the user), read `../<name>/SKILL.md` and follow
it; this request covers that. Each skill gets the task and what earlier steps
found, so skip its greeting and do not ask again for what you already know. If
a skill is not installed, name it and stop.
