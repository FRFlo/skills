---
name: motion-pass
description: "Remove, fix and add animations in an app, then leave a PR ready to merge."
disable-model-invocation: true
---

# Motion Pass

Works through the motion of a screen or an app. Running this skill is an
explicit "full stop" request. With no scope named, ask which screen or flow.

## Steps

1. **Subtract first** with `remove-animations`.
2. **Find the rest** with `improve-animations` for what moves badly and
   `find-animation-opportunities` for what should move.
3. **Let the user choose once** among those fixes and additions.
4. **Build** what was chosen:
   - `animate` on the web, `animate-expo` in React Native or Expo;
   - `choreograph` when several elements move together;
   - `gestures` for anything dragged or swiped;
   - `animation-performance` when frames drop.
5. **Check the diff** with `review-animations` and fix what it blocks.
6. **Ship** with `full-stop`. Say what to try by hand: the user judges the feel.

References for values and taste: `better-motion`, `apple-design`,
`emil-design-eng`. Where they disagree, the project's own convention wins, then
`review-animations`. Do not commit the plan files unless the user wants them.

## Running the skills

Invoke each skill named here by its name. When the harness does not let you
(some can only be started by the user), read `../<name>/SKILL.md` and follow
it; this request covers that. Each skill gets the task and what earlier steps
found, so skip its greeting and do not ask again for what you already know. If
a skill is not installed, name it and stop.
