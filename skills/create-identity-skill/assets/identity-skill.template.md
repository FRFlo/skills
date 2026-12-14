---
name: <project>-identity
description: Applies <Product>'s visual identity and voice (<themes>) to <surfaces>. Use for any creation or change of interface, style, interface text or visual in <Product>, even a small one, and to apply a pending decision from DESIGN.md.
---

# <Product> identity

The full reference is [DESIGN.md](<relative path>). This file says how to use it and what is not negotiable.

## Before writing a line

1. Read the sections of `DESIGN.md` that concern the task, and its decisions table (§<n>).
   - **☑ applied**: in the code.
   - **☐ decided**: not in the code yet. Do not write against the future value, do not bring back what it removes.
   - **◇ to confirm**: an agent's default, not a rule. Ask if the task depends on it.
2. Open the sources rather than relying on memory: `<tokens>`, `<motion>`, `<components>`. If they differ from `DESIGN.md`, the code is right: fix the document.
3. Look for the existing component in `<folder>` before creating one.

## Not negotiable

### Colour

- <Rule with the real token. Reason.>

### Type and space

- <Rule.>

### Components and patterns

- <Need> → `<Component>`, never <rebuilt by hand>.

### Motion

- <Rule.>

### Voice

- <Rule, with a right and a wrong example.>

### Accessibility

- <Rule specific to the product.>

### To keep

- <Only what the user said they value, quoted: effect, movement, wording.>
- Nothing else present today is removed without a decision.

## Not covered here

<Ask, or propose with the closest existing pattern and mark it `agent` in the decisions table.> Where a generic skill advises otherwise, this identity wins.

## By surface

- **<Surface>**: <source of values, what differs, command that regenerates>.

## Checks

```sh
<lint>
<tests>
```

<What they cover.> They do not see <…>: check it by eye.

An exception is made on the line, with its reason.

## Change the system

- Same change: code, `DESIGN.md`, mirrors (<files>).
- New colour: role in both themes, measured contrast.
- Applied decision: section updated, status set to ☑.
- Correction by the user: general rule, its section, this file if agents often get it wrong, a check if possible, all in the same change.
- New rule a machine can see: add it to `<lint>`.

## Before handing back

- [ ] No raw value, only tokens
- [ ] Existing components reused, nothing removed without a decision
- [ ] New pairs measured, in each theme
- [ ] Empty, loading and error states handled
- [ ] Keyboard, focus, accessible names, reduced motion
- [ ] Copy follows the voice
- [ ] `DESIGN.md` and mirrors up to date
- [ ] Checks run, results reported as they are
