# Having rules checked by a machine

A check runs every time. A sentence is read when there is room in the context. Move everything you can from the second to the first.

## Sort the rules

| Rule | Check |
| --- | --- |
| Raw colours, framework palette, arbitrary values | Lint on classes and literals |
| Durations and curves outside the scale, `transition-all`, layout animated | Lint |
| Minimum text size, forbidden weights | Lint |
| White on accent, accent as text | Lint on the pair of classes |
| One icon library | Import restriction, usually native to the linter |
| Emoji, exclamation marks, "OK", generic errors, form of address, punctuation | Lint on the text of the markup and on attributes people read |
| Icon button without a name, focus removed | Accessibility plugin, then a local rule |
| Same value on web and mobile | Test that compares the files |
| Contrast of token pairs | Test in both themes, `contrast.mjs --pairs` |
| Generated files up to date | Regenerate in CI, then `git diff --exit-code` |
| Hierarchy, density, relevance of a movement, tone | Human eye: keep in the skill |

Only block what the decisions forbid outright. A choice such as "exclamation marks at rare moments" cannot be linted: leave it to review.

## Choose the tool

1. What the project already runs: ESLint, oxlint, Biome, Stylelint, SwiftLint, detekt. Do not add a second linter for three rules, unless the first cannot read the files.
2. An existing plugin for the component library or the CSS framework.
3. A local rule in the project's linter.
4. Failing that, a short script launched with the lint. `git grep` is enough for a handful of forbidden patterns.

Check which files each tool really reads. Some linters only see the `<script>` of a `.vue` or `.svelte` file and ignore the markup, where nearly all the design is. CSS and native code usually need something else.

## Write a local rule

- **Message = correction.** It is the documentation the agent will actually read: what is wrong, what to write instead, where the reference is.

  > `duration-300`: outside the scale. Use 150 (feedback), 180 (opening), 130 (closing). See DESIGN.md, Motion.

- Compare whole classes after removing variants (`hover:`, `md:`), not substrings: `text-primary` must not match `text-primary-ink`.
- For copy rules, only look at text shown to people. Identifiers, logs and tests are not copy.
- Test each rule with a violation, a correct case, and the close case that must pass.

## Introduce it without blocking everyone

1. Run on the whole repository and count. Give the number to the user before choosing a severity.
2. **No violation, or few and fixable now**: `error`.
3. **Debt**: `warn`, with a recorded baseline, then `error` as soon as the rule reports nothing, in the same change. A warning nobody reads protects nothing.
4. Fix by batch and by rule, never mixed with a feature. A mechanical replacement can change the rendering: look at the screens.

## Exceptions

By folder when the reason is structural (posters, colour picker, legal pages), by line otherwise, always with the reason beside it. Report unused exceptions if the linter knows how to. Many exceptions to one rule mean the rule is wrong, or a role is missing: fix the system, not the thirty places.
