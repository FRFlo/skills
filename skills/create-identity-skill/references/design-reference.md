# Writing DESIGN.md

The reference is read by section, by an agent in the middle of a task. Each section must allow a choice without opening ten files.

## Principles

- **Role before value.** "Accent: the main action, one per zone" matters more than the hexadecimal code.
- **Value, role, source.** A table with these three columns replaces a page of prose.
- **The reason, when it prevents a mistake.** "Text on orange is dark: white only reaches 2.98:1" stops the next agent from "fixing" it.
- **Boundaries.** For each choice, the nearest case where it does not apply.
- **Present tense.** What the code does today. The rest is in the decisions table.
- A contents list beyond 200 lines, and numbered sections the skill can cite. Number them once the list of sections is final.
- Name the authority at the top: "When this document and the code differ, the code is right: fix the document in the same change", and the date of the last full review.

## Sections and the questions they answer

Keep those that apply. A section is finished when its questions can be answered from it alone.

| Section | Must answer |
| --- | --- |
| **Essence** | What is it, for whom? Which traits, and what does each change on screen? What must it not look like? In which order do principles win when they conflict? |
| **Name and logo** | Exact spelling? Which file for which use? Minimum size, clear space, dark mode, forbidden uses? |
| **Colour** | Which layers (raw → role → utility)? Which token for which role, light and dark? What is the accent for, and not for? How to add a colour? |
| **Contrast** | Measured ratio of each pair in use, in each theme? Which pairs are forbidden? |
| **Type** | Family, loading, fallback? Which role for which text? Minimum size? When tabular figures? Number format? |
| **Space and layout** | Which scale? Distance inside a group, between groups? Page widths, breakpoints, density, safe areas? |
| **Shape and depth** | Which radius for which size? What separates two surfaces: border, shadow, tone? Focus? Layers? |
| **Icons and images** | Library, size, stroke, colour? Emoji? Where are illustrations, photos and gradients allowed? |
| **Motion** | Does it deserve to move? Duration, curve and origin by type of element? Keyboard, interruption, reduced motion? |
| **Components** | Which variants and sizes, and **when** each? What is already handled, not to be redone? |
| **Patterns** | What is a page made of? Empty, loading, error, partial, success states? Confirmation? Dialog or page? |
| **Data** | Chart colours and their order? Units, missing values, thresholds? Category or status? |
| **Voice** | How are people addressed? Formula for a button, an error, an empty state? Glossary? Real examples? |
| **Accessibility** | Level aimed for, level checked? Rules specific to this product? |
| **Other surfaces** | What is shared, what differs on purpose, what is generated and how? |
| **Do and avoid** | Fifteen pairs at most: the mistakes really made |
| **Governance** | How to add a colour, a component, a duration? Which files change together? Decisions, who made them, their status? What does the user want kept, in their words? |
| **File index** | Where is each subject in the code? |

## Level of detail

Too vague: `Use the primary colour for important elements.`

Too much: the full list of a button's classes. It is in the component, and will be wrong next month.

Right:

| Variant | Looks like | When |
| --- | --- | --- |
| `default` | Orange, dark text | The main action, one per zone |
| `outline` | Card, border | Visible secondary actions |
| `ghost` | Transparent | Toolbars, icon buttons |
| `destructive` | Carmine | Deletion, revocation |

## Contrast

- WCAG 2.2 AA: 4.5:1 for text, 3:1 for large text (24 px, or 18.66 px bold), for the parts needed to identify a control, and for focus. Disabled controls are exempt.
- Measure the final colour: a translucent badge on a card is not the same on the page background. Give the least favourable surface.
- Truncate, never round up. `not measured` is an acceptable cell, a guess is not.
- A pair the user keeps below the threshold is written `below AA (decision n)`. The document then does not claim AA as a whole.
- Write forbidden pairs with their ratio. They are the ones someone will try.
- `var()` and `color-mix()` must be resolved first. In a browser, the computed style gives the result.
- A colour outside sRGB is clipped by the script: the real value depends on the screen. Keep a margin.
- A good ratio does not replace a label or an icon: no status by colour alone.

## Motion

Two tables, **tokens** (name, duration or curve, use) and **catalogue** (element, properties, durations, curve, origin), then the **gate** that decides whether to animate:

1. How often is it seen? Keyboard action or a hundred times a day: nothing.
2. Which purpose, in one word: feedback, origin, change of state, avoiding a jump?
3. Does it still work at the allowed duration?
4. Is it data someone is reading? Then it does not move.

Every movement has its reduced equivalent. If the installed skills include animation skills (`animate`, `choreograph`, `review-animations`), the identity gives the values and those give the method.

## Voice

A formula and a pair of real examples per type of text:

| Text | Formula | Example |
| --- | --- | --- |
| Button | Verb + object | "Send the form", not "OK" |
| Error | What failed + what to do + what is safe | "The server is not answering. Your draft is saved, try again in a few minutes." |
| Empty | Why it is empty + next action | "No invoice this month. Create the first one." |
| Confirmation | Consequence, named action | "Delete 3 files? They cannot be recovered." |

Add a glossary (correct term, terms to avoid) whenever the product has its own words. Write exceptions: legal pages, transactional email, administration.
