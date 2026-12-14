---
name: ui-pass
description: "Stress, review and polish an existing screen, then leave a PR ready to merge."
disable-model-invocation: true
---

# UI Pass

Finishes a screen that already works. Running this skill is an explicit "full
stop" request. With no screen named, ask which one.

## Steps

1. **Break it** with `break-ui`.
2. **Review it** with `better-interface`, which covers `better-accessibility`,
   `better-layout`, `better-writing`, `better-typography`, `better-colors`,
   `better-ui` and `better-motion`. Add `mobile-native` for a web app used on
   phones.
3. **Let the user choose once**: show the breaks, the findings and the design
   decisions together, with a recommendation for each.
4. **Fix** what was chosen, each with the skill that owns it. Use `unslop` only
   when the screen looks generated and the user agrees to a redesign.
5. **Check the diff** with `interface-review`, then remove the `break-ui`
   toggle unless the user wants to keep it.
6. **Ship** with `full-stop`. Attach before and after screenshots.

Use these when they apply: `designing-data-visualizations` for charts,
`shadcn-svelte`, `tailwind-4-docs`, `ask-sonner`.

## Running the skills

Invoke each skill named here by its name. When the harness does not let you
(some can only be started by the user), read `../<name>/SKILL.md` and follow
it; this request covers that. Each skill gets the task and what earlier steps
found, so skip its greeting and do not ask again for what you already know. If
a skill is not installed, name it and stop.
