# Reading the identity in the code

The script gives counts. This file says what to read, and how to interpret it.

## Contents

1. Where values live
2. Reading the script's output
3. Opening the screens and components
4. What to observe, by theme
5. Copy
6. Other surfaces
7. When there are only images, or a live site

## 1. Where values live

| Stack | Tokens | Components |
| --- | --- | --- |
| Tailwind v4 | `@theme`, `:root`, `.dark` in the CSS entry file | `components.json`, `ui/`, `tv()` or `cva()` variants |
| Tailwind v3 | `tailwind.config.*`, CSS variables | Same |
| CSS, Sass, CSS Modules | Variables, `_variables.scss`, `tokens.css` | Component folders |
| CSS-in-JS | `theme.ts`, `createTheme`, `ThemeProvider` | Theme overrides |
| React Native, Expo | `theme/`, `tokens.ts`, `app.json` (icon, splash) | `components/` |
| SwiftUI | `Assets.xcassets`, `Color` and `Font` extensions | `ViewModifier`, `ButtonStyle` |
| Compose, Android | `ui/theme/*.kt`, `res/values*/` | Custom composables |
| Flutter | `ThemeData`, `ThemeExtension` | `widgets/` |
| Design tool export | `tokens.json`, Style Dictionary | The config says what is generated |

For each token, follow the chain to the end: raw value → semantic role → use. A token defined and never used is not part of the identity. One whose name lies (`--blue` holding green) is worth a line.

## 2. Reading the script's output

It matches text, so expect false positives: generated files, tests, third-party components, the lint itself. Run it once, see which files weigh the most, then exclude those that are generated or foreign with `--exclude` (path prefixes; the number of files read must go down): they can weigh more than everything else.

- **Raw colours outside tokens**: first look at which files hold them. A theme file in JavaScript is a token source too. Elsewhere, a missing role, or an escape. The same colour repeated in several files is a role without a name.
- **Two values very close** (`#FF6141` and `#FF6138`, 14 and 15 px): drift, almost never intent.
- **Long tail of single uses**: debt. What to document is the head.
- **Durations and curves**: count the distinct values. More than five or six means there is no scale yet.
- **Several icon libraries**: which one do recent files use?
- **Arbitrary values**: either the scale lacks a step, or someone bypassed it.

Recent code usually carries the intent better than old code: compare dates (`git log -1 --format=%as -- <file>`) before concluding from counts alone.

## 3. Opening the screens and components

Values show inconsistencies. Screens show problems. `scripts/coverage.mjs` prints both in batches. Tick and note as you read:

```md
- ☑ src/routes/login (210 lines): warning before the form, at every visit; focus lands on "I understand"
- ☑ ui/checkbox/ (5 uses, 90 lines): 500 ms in total, no reduced-motion variant
- ☑ ui/separator/ (2 uses, 14 lines): nothing to report
```

**Each main screen** (routes or navigation entries, then login, settings, error page). Read the markup from top to bottom, in the order a person sees it:

1. What is seen first? Is it what they came for?
2. Which is the main action? Is there only one, with a label that says what it does?
3. What remains when there is no data, when it loads, when it fails? Does each state offer a next step?
4. What is said by colour alone, by an icon alone, by position alone?
5. Which actions are sensitive (log out, delete, send), and how close are they to harmless ones?
6. What happens at phone width: what is hidden, moved, reduced to an icon?
7. Does the same thing look or read the same as on the other screens?
8. Is what the text promises true in the code (privacy, saving, offline)?

**Each shared component** (button, field, checkbox, select, dialog, sheet, menu, tooltip, table, tabs, notice, loading, toast): variants and number of uses of each, states, colours used for which role, how it opens, closes, moves and can be interrupted, keyboard, reduced motion. Grep its use: a component imported only by a demo page is not in the product.

**Navigation as a whole**: number of entries, their order, what each platform shows, what is reached in one tap.

For the components, these questions find most problems:

| Component | Ask |
| --- | --- |
| Tooltip, badge, notice | Does its colour mean something else elsewhere? Does it hide information that a phone never shows? |
| Dialog, sheet, menu | Where does focus land? Is closing faster than opening? What happens if it is interrupted? |
| Select, checkbox, tabs | Total time of the effect, delays and cascades included, for something used dozens of times a day? |
| Loading, notice, toast | Is it announced? Does it replay when it was already there? What remains with reduced motion? |
| Table, chart, figures | Same number format everywhere? Series told apart without colour? Missing value? |
| Button | Are all variants used? Which two are confused? |
| Collapsible, list | Can it be reversed midway? Does it animate layout properties? |

**A description is not a review.** "Orange tooltip, opens in 150 ms" says what the code says. The note is finished when it adds a judgement: "the tooltip has the colour of the main button, so every hover looks like an action". For each screen, write at least what you would change first if it were yours, even when it works, then decide whether it deserves a question.

**Write a finding when** something would bother, mislead or exclude someone, when two places do the same thing differently, or when the result is nobody's choice. Not when you merely describe: "six variants, visible focus" is documentation.

| Not a finding | Finding |
| --- | --- |
| Loading, error and empty states are present | The empty state shows the same "Nothing here" for "no result" and "not connected yet" |
| Login disabled while submitting | The password warning takes half the screen above the form, at every visit |
| Eight planning categories with their colours | The type of class is only told by colour: nothing says it to a colour-blind person |
| Tooltips on icon buttons | Tooltips are filled with the action orange, like the main button |

If a batch gives none, take its largest screen again with the eight questions, one at a time, before moving on. Never invent one to fill the table.

## 4. What to observe, by theme

**Colour.** Roles rather than shades: what carries the action, the brand, status, selection, links? Is one colour doing two jobs? What colour is the text on the accent? Does dark mode have its own values, and is it set by the system or by the user? What do charts and categories use?

**Type.** Families, how they are loaded, fallback. Real sizes and weights by role (page title, section, body, label, meta, figure). Tabular figures? Field size on mobile? Smallest size in use?

**Space and layout.** Base unit, gaps inside a group and between groups, page widths, breakpoints, control heights, density. Compare three similar screens: what is the same is the rule.

**Shape and depth.** Radius by size of element, shadows, borders: which one separates surfaces? Focus style, layers.

**Components.** For each primitive: variants, sizes, and above all **when to use which**, deduced from calls. Which composed patterns recur (page, panel, empty state, notice, field, dialog)? Which ones are rebuilt by hand next to an existing component?

**Motion.** What moves, why, how long, with which curve, from where. Opening against closing. Reduced motion. Keyboard. Haptics. If nothing moves, that is information too.

**Icons and images.** Library, size, stroke, colour. Emoji allowed or not. Illustrations, photos, gradients: where are they allowed?

**Accessibility.** Focus, accessible names, live regions, target sizes, zoom, target level. Note what is true, not what is hoped.

**Logo and name.** Files, versions, clear space, dark mode, exact spelling of the name.

**Data display.** Number, date, currency and unit formats, missing values, plurals, and the helpers that produce them.

## 5. Copy

Read at least thirty real strings: buttons, errors, empty states, confirmations, notifications, emails, store page.

- Which language, and how does it address people (*tu* or *vous*, *du* or *Sie*, first names)?
- Buttons: verb, noun, "OK"? Sentence case or title case?
- Errors: do they say what happened and what to do next?
- Product words: which term is right when several are used for one thing?
- Punctuation and typography rules of the language (non-breaking spaces, quotation marks, apostrophes).
- What is never said: exclamation marks, blame, jargon, promises.

Keep five to ten good real strings: examples transmit a tone better than adjectives. Where copy claims something about security or data, check it in the code before making it a model.

## 6. Other surfaces

| Surface | Particular points |
| --- | --- |
| Mobile | What must match the web (colours, words, statuses) and what follows the platform (radius, navigation, haptics) |
| Email | Hexadecimal values, system font fallback, 600 px, dark mode altered by clients, no CSS variables |
| PWA, icons | `theme-color`, manifest, maskable icons, generation script |
| Store, social, print | Often the only place gradients and large type are allowed: write the exception |
| Documentation, README | Same voice? Same name for things? |
| CLI | Colours with meaning only, `NO_COLOR`, verb tense, error format, no emoji by default |

List mirrored values: a colour written in the CSS, a manifest, an email and a native config changes in four places or not at all.

## 7. When there are only images, or a live site

Say that values are estimates. From a site, read the computed styles rather than a screenshot: they give exact sizes and colours. From images, find the roles and proportions, propose values that form a scale, and have them confirmed. JPEG compression changes colours.
