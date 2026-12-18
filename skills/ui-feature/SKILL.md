---
name: ui-feature
description: "Build an interface feature end to end, in the project's own conventions: build it, finish it, animate it, then leave one PR ready to merge."
disable-model-invocation: true
---

# UI Feature

Takes an interface feature, a new screen or a change to an existing one, from
nothing to one PR the user merges. Running this skill is an explicit "full stop"
request. With no feature described, ask which one.

It runs three phases in order: **build**, **finish**, **animate**. Name one
(`build`, `finish` or `animations`) to run only that phase on existing work,
for example `ui-feature animations` to review the motion of an app as it is.

## The repository's conventions come first

Before any phase, learn how this project does things. Read `AGENTS.md`,
`CLAUDE.md`, `CONTRIBUTING.md`, the design docs (`DESIGN.md`, a design-system
page, Storybook), a project identity skill if there is one, the tokens, the
component library, the lint and format configuration, and two or three similar
screens already in the code.

Then apply this rule everywhere below:

- **The project's convention wins over every skill's default.** The skills fill
  gaps only. A deliberate convention is not a finding, whatever value a skill
  would have chosen: radii, easing, durations, press scale, spacing, copy tone,
  file layout, naming, tests, commit and PR format.
- **Reuse before adding.** Use the components and the libraries the project
  already has. Run `pick-library` only when the project has none for the job.
- **Say what you follow.** Open with five lines at most naming the conventions
  you found and will follow. Put them in the PR description too.
- **Conflicts are questions.** When two conventions disagree, or one disagrees
  with the request, ask. When a convention looks stale, say so and follow it
  anyway.

## Phase 1: Build

1. **Choose the direction.**
   - With a Figma file or an image, use `build-design`.
   - For a whole new page without one, use `new-page`. It shows three
     directions; build the one the user picks.
   - For anything else without one, use `prototype`, let the user pick a
     variant, then keep only that one.
2. **Wire it to real data** in the project's own way, not mocks.
3. **Check every state** with `state-machine`, and let the user look. Where the
   screen saves or refreshes data, include a second click during a save, a late
   response, stale data told apart from zero, and a draft kept after an error.

## Phase 2: Finish

1. **Break it** with `break-ui`.
2. **Review it** with `better-interface`, which covers `better-accessibility`,
   `better-layout`, `better-writing`, `better-typography`, `better-colors` and
   `better-ui`. Add `mobile-native` for a web app used on phones.
   Also check the Alignment rules in `../new-page/SKILL.md`: tinted chips and
   rows line up by their text, not their background.
3. **Let the user choose once**: the breaks, the findings and the design
   decisions together, each with a recommendation.
4. **Fix** what was chosen, each with the skill that owns it. Use `unslop` only
   when the screen looks generated, the project defines no identity of its own,
   and the user agrees to a redesign.
5. **Check the diff** with `interface-review`.

## Phase 3: Animate

1. **Subtract first** with `remove-animations`.
2. **Find the rest** with `improve-animations` for what moves badly and
   `find-animation-opportunities` for what should move. Finding nothing to add
   is a valid result.
3. **Let the user choose once** among those fixes and additions.
4. **Build** what was chosen:
   - `animate` on the web, `animate-expo` in React Native or Expo;
   - `choreograph` when several elements move together;
   - `gestures` for anything dragged or swiped;
   - `animation-performance` when frames drop.
5. **Check the diff** with `review-animations` and `better-motion`, and fix
   what blocks.

`apple-design` and `better-motion` are references for values and taste, and
they never override the project's own motion.

## Ship

Remove everything temporary first: variant pickers, state pages, the `break-ui`
toggle and plan files, unless the user wants one kept. Then take it to a PR with
`full-stop`, with before and after screenshots and a note of what to try by
hand, since the user judges the feel. One feature, one PR.

Use these when the stack calls for them: `tailwind-4-docs`,
`ask-sonner`, `designing-data-visualizations` for any chart, `write-swift` for a
native app.

## Running the skills

Invoke each skill named here by its name. When the harness does not let you
(some can only be started by the user), read `../<name>/SKILL.md` and follow
it; this request covers that. Each skill gets the task and what earlier steps
found, so skip its greeting and do not ask again for what you already know. If
a skill is not installed, name it and stop.
