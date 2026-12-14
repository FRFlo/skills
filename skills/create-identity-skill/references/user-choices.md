# Having the user choose

The identity belongs to the user. Your part is to find what must be chosen, make each choice easy to judge, and then keep to it. Your taste only appears as a labelled recommendation.

## Contents

1. The loop
2. The passes
3. What deserves a question
4. Show, then ask
5. Writing the question
6. Reading the answer
7. Recording
8. Cross-check
9. Corrections after the fact
10. From nothing
11. When the user hands over the choice

## 1. The loop

For each pass, until there is nothing left to settle:

1. **Criticise.** Look for contradictions and weaknesses in this theme only, with measures. Be frank: a polite review gives the user nothing to decide.
2. **Show.** Send the numbered list of findings, before any question.
3. **Ask.** Rounds of four questions at most, with the question tool if there is one, otherwise numbered in the conversation, then wait.
4. **Record** each answer at once in the decisions table, with who decided.
5. **Cross-check** against earlier decisions, and ask again only about real conflicts.

Every finding ends somewhere: a question, a debt, a bug, or a choice you made and listed. A finding and its decision share one number, continuous across passes (the second pass starts at 17, not at 1). "We amend 44" must stay unambiguous weeks later.

Announce the passes at the start and how many questions you expect, so the user can shorten: "only the important ones", "decide the rest". Both are choices too, and are respected.

## 2. The passes

One broad review finds the obvious. Focused passes find the rest: the same product reviewed theme by theme easily yields as many findings again. Do not wait for the user to notice that a whole area is missing.

| Pass | Open | Look for | Skills that deepen it, if installed |
| --- | --- | --- | --- |
| 1. Foundations | Token and theme files of every surface, brand files | Contradictions between surfaces, roles, names, voice | – |
| 2. Colour and type | Same, `contrast.mjs --tokens`, charts | Contrasts, ramps, statuses too close, families, sizes, figures | `better-colors`, `better-typography` |
| 3. Screens and navigation | **"Screens" batches** of the coverage file | The eight questions of [inventory.md](inventory.md), section 3 | `better-layout`, `mobile-native` |
| 4. Components and states | **"Shared components" batches** | Variants and their use, dialogs, forms, empty, loading, error | `break-ui` |
| 5. Copy and accessibility | Text of the screens read, error messages, emails | Labels, errors, typography of the language, colour alone, names, announcements | `better-writing`, `better-accessibility` |
| 6. Character | The three most seen screens | What makes it recognisable, the one strong moment, signs of a generic interface | `unslop` |
| 7. Motion | Every file with a transition, animation or gesture (grep) | Component by component: frequency, purpose, duration, curve, interruption, haptics, reduced motion | `improve-animations`, `review-animations`, `choreograph` |
| 8. Surfaces | Mobile, email, icons, store, print | What is shared, what differs on purpose | – |
| 9. Coherence | The decisions table | Real answers that contradict each other | – |

A small product can group them in two or three, but each pass starts from the files opened for it, not from the notes of the previous one. A pass that finds nothing names what was examined.

Use those skills to **find and measure**. Their opinions become options, not rules: where the user's choice differs from a skill's advice, the user wins. The identity skill says so, otherwise the next agent will "correct" it.

[choice-catalogue.md](choice-catalogue.md) lists the choices to look for in each theme. Go through it at each pass to find omissions, not to ask every question in it.

## 3. What deserves a question

Ask when the user could reasonably want something else **and** the answer changes what agents will write.

| Finding | Ask? |
| --- | --- |
| Two accent colours on similar screens | Yes |
| White text on the accent at 2.98:1, everywhere | Yes: identity against legibility |
| Informal in the app, formal in emails | Yes |
| Web and mobile have different radii | Yes: drift, or respect for the platform? |
| Removing an effect, an animation or a screen the user has today | **Always**, even if a guideline condemns it |
| A choice that changes the platform's behaviour (system colours, fonts, navigation) | Yes, before doing it, not at the end |
| One stray `15px` among two hundred `14px` | No: debt to fix |
| A component without a visible focus | No: bug to report |

What you settle without asking is listed under "Choices I made", each with its alternative. Silence there is how an agent's taste slips into someone's brand.

## 4. Show, then ask

A question about something the user cannot see gets "I don't know what you're talking about". Before asking:

- **Locate**: screen, component, file. A screenshot if the app runs, otherwise a faithful reproduction.
- **Compare** what is judged by eye: colours, fonts, density, radii, weights. Put the options side by side, same content, in real conditions (real text, both themes, real size), **including today's version**.
- **Let motion be played**: a small page with each option and a replay button. Nobody chooses a curve from its name.
- **Measure** what is measured: ratio, number of uses, weight in kilobytes, number of screens affected. Check figures before putting them in a question, since the choice will rest on them.

Use the host's rendering tool if it has one, otherwise an HTML file whose path you give. Label options with the same words in the preview and in the question. If the preview is produced only after the user asks for it, it came too late. When nobody is there to look, do not build previews: describe each option with its values, and note which ones must be shown before asking.

## 5. Writing the question

Finding → options with their consequence → recommendation.

> **Point 17, red and orange.** The error red (27°) is 6° away from the action orange (33°): an error looks like a button. What do we do?
> 1. **Move red towards carmine** (recommended): hue 10°, 20° away from orange..
> 2. Separate by shape: the reds stay, errors always have an icon and an outline.
> 3. Keep as is.

- **One question, one decision.** "Neutrals, statuses and the gold?" is three questions: the user cannot accept one and refuse another.
- Self-contained: the user may only see the dialog, not what you wrote above. Repeat the number and the context.
- Two to four options that are really different, each with a concrete value and what it costs. Each must be something people would see or hear. **"Audit it", "measure it" or "check on devices" is not an option**: do it before asking, or say it could not be done.
- **"Keep as is" is an option** whenever it is viable, and is worded without contempt.
- Recommended first, with the reason. No recommendation when it is purely taste: say "your call", since a recommendation there replaces the user's character with yours.
- **Several answers allowed** only if all of them can be true together. Otherwise, people tick everything and you are left with a contradiction. Four independent yes/no items are fine, two ways of doing the same thing are not.
- No jargon left unexplained: "the outline shown at the keyboard (focus ring)".
- Start with choices that determine others: brand colour before statuses, scale before components, level of motion before durations.
- Never bundle an uncomfortable change with a popular one.

## 6. Reading the answer

| Answer | What to do |
| --- | --- |
| The recommendation | Record it. Do not conclude that the next one can be skipped |
| Another option | Record it without arguing. Mention once a consequence the user could not know (accessibility, cost), then apply it fully |
| "Show me" | Show, then ask the same question with the now visible values. It stays open meanwhile |
| "Same as before", "yes", anything with two readings | Say how you understand it and ask again with explicit options, including the current state. Never pick the convenient reading |
| "I don't know, do what seems best" | Delegated **for this point only**: decide, record `delegated` with your reason, repeat it in the summary |
| A new idea | It wins over your options. Rephrase it as a rule with a value, and have it confirmed if you had to interpret |
| Contradictory choices | Quote both, propose a combination, ask which wins |
| No answer, or question dismissed | Your recommendation stays `agent`, ◇ to confirm. Not a rule, and not asked again in the same session unless it blocks |
| A change of mind | New line that names the old one (`replaces 12`). Put the code, the document and the skill back in line, and say what it undoes |
| A choice below the accessibility level | Say once who it excludes and offer the nearest conforming variant. If they maintain it, record it, write `below AA` beside the pair, and never claim conformity for it |
| "Decide everything" | Section 11 |

A choice that surprises you is the most useful in the document: it is precisely what another agent would have got wrong. Write it with its reason in the user's words.

## 7. Recording

The table lives in the governance section of `DESIGN.md`:

| # | Finding | Decision | By | Change to make | Status |
| --- | --- | --- | --- | --- | --- |
| 1 | Two oranges, 22 and 9 uses | **`#FF6141` everywhere** | user | Replace `--accent`, measure again | ☑ applied |
| 12 | Four order statuses on mobile, three on web | **The web's three**, refused: four without orange | user | `statusTokens` on mobile | ☐ decided |
| 16 | Radii differ between web and mobile | **Keep the gap** | delegated | None, document it | ☑ applied |
| 46 | Chevron turns at four speeds | **150 ms** | agent | Token | ◇ to confirm |

- **By**: `user` (chosen or said), `delegated` (entrusted explicitly), `agent` (decided without asking, to be confirmed). Never turn one into another. An approval given to a summary that shows those lines makes them `user`.
- **Status**: ◇ to confirm, ☐ decided, ☑ applied. Tick only with the proof at hand (file, measure).
- Note a refused option when an agent might propose it again.
- While a line is not applied, the rest of the document describes the **present**.
- A decision that changes another names it (`amends 39 and 58`), and the old line refers to the new one. Do not rewrite history.
- Summaries are generated from the table, not from memory: that is how decisions get lost.

Add a **Keep** list for what the user values and nobody must remove while "cleaning up": an effect, a movement, a turn of phrase. **Only what they said goes in it, quoted.** Effects you merely found are listed apart as "present, not to be removed without a decision". Polishing agents tend to subtract, and this is what gets lost first.

## 8. Cross-check

After each pass, compare every new decision with all the previous ones:

- two values for the same thing (a counter "kept for rare moments" and "reserved for simulation");
- a general principle and a specific case that breaks it;
- a decision and the document's own text;
- a decision and the advice of a skill the project uses;
- a decision that makes another pointless.

Ask about real conflicts in one short round, quoting the numbers. Fix the rest by precision ("applies except for…") and say so.

## 9. Corrections after the fact

Real choices also appear later, when the user sees the result: "the close button should always be at the top right", "always use our components". A correction is a decision made in front of evidence, worth more than an answer to a question.

1. Fix the case at hand.
2. Find the general rule, at the narrowest level that would have prevented it on another screen. If the scope is uncertain, ask: this dialog, or all of them?
3. Look for the cause. The rule may exist and not have been read, be too vague, or be broken by a shared component.
4. In the same change: the section of `DESIGN.md`, the skill if agents often get it wrong, and a check if a machine can see it. Include the named anti-pattern, the legitimate exception, and the component that already does it right.
5. Apply to the other existing places, or list them.

## 10. From nothing

With no interface to read, the choices come first and the passes follow. Avoid questions about adjectives ("modern or classic?"). Ask for choices with consequences:

- Who uses it, in which situation, in what state of mind?
- What should someone feel when the news is bad (failed payment, poor result)?
- Which product should this never be mistaken for, and why?
- What one thing must be seen first on the main screen?
- What will you refuse to add, even if users ask?
- What already exists and is not negotiable: name, logo, colour, language, platform?
- Two or three products, places or objects whose character fits, and what exactly appeals in them.

Then show two or three directions that truly differ, **on the same real screen**, light and dark, with plausible data. The user chooses, mixes or refuses. Only then propose foundations that follow from that choice: neutrals, action colour, statuses, type and its roles, spacing, radii, depth, durations, one or two recurring traits. Start with few steps in each. They are recommendations until the user has seen them on the screen. Document what the first screens need. The rest comes from use.

## 11. When the user hands over the choice

"Decide for me" is a choice, and it deserves better than a silent default.

1. Run the passes, without rendering previews or asking.
2. Decide from the product, its recent code and what the user has shown they like, not from fashion. Between two equal options, keep what exists.
3. Record each decision as `delegated`, with its reason in one line.
4. Never delegated by a general phrase: deleting something they have today, changing the name, logo or brand colour, going below the accessibility level. These stay ◇ to confirm.
5. In the report, put the three to five choices they will notice most, each with its alternative. One word from them is enough to switch.
