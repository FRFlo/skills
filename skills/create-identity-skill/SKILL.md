---
name: create-identity-skill
description: Creates a project's identity system for coding agents - a DESIGN.md reference (colour, type, spacing, components, motion, voice, accessibility), a project identity skill that tells agents how to apply it, and the lint rules that enforce it. Reads the existing code, criticises it theme by theme, shows the options and has the user make every choice, then records who decided what. Use when the user asks for a DESIGN.md, an identity or brand skill, a style guide or design system that agents must follow, or wants to update one that has drifted from the code. Not for polishing one screen, a single palette or a component.
---

# Create an identity skill

An agent that does not know a product's identity invents one, different in each session. This skill has the user choose it once, writes it down where agents will read it, and has machines check whatever they can.

**The document is the result; the user's choices are the work.** An identity extracted without asking anything only freezes past accidents.

**It is long work, and judging screens is most of it.** On a product with thirty screens, expect dozens of files opened and several rounds of questions. Stop in only two cases: to put a round of questions to the user, or because every pass is done. A sample, an incomplete table or an absent user are not reasons to hand back: take the next batch. If the session does have to end early, leave whole passes finished, questions included, and name the next one, so that "continue" is enough to resume from the coverage file.

In Codex, suggest that the user start with `/goal`, with what counts as finished: it keeps the agent going where a plain request stops early. Example: `/goal Create this project's identity with create-identity-skill. Finished when the agreed batches are read, every pass is done and phase 7 is checked.` Choose the number of batches with the quota in mind.

It produces four layers, each with one job:

| Layer | Job | Loaded |
| --- | --- | --- |
| `DESIGN.md` | The reference: every value, its role, its reason, its file | By section, when needed |
| `<project>-identity` skill | The operating manual: what to read, what is not negotiable, what to check | At each interface or copy task |
| Design lint | Refuses what a machine can recognise | At each run |
| Line in `AGENTS.md` | Sends the agent to the skill | Always |

Without the reference, the skill fills up with values and goes stale. Without the skill, nobody reads a long reference. Without the line, nothing is loaded at all. The lint comes last and only with the user's agreement: without it, rules erode slowly.

## Hard rules

1. **The code says what is, the user says what should be.** Your taste only appears as a labelled recommendation. A choice you made alone is recorded as yours, for confirmation, never as the user's.
2. **Show before asking.** Nobody can settle what they cannot see. Colours side by side, motion that plays, the screen concerned, and today's version among them when there is one.
3. **Every value has a source**: a file, a design file, or a decision by the user. Every reason too. A reason you inferred is marked as such until someone confirms it.
4. **Never state a contrast ratio you did not compute.** Use `scripts/contrast.mjs`, on the colour as rendered, transparency included, in each theme. Write `not measured` where a value really cannot be resolved (dependency not installed, colour given by the system).
5. **Keep decided and done apart.** A decision not yet in the code is recorded as pending, never described as the current state.
6. **Documenting is not redesigning.** Do not change product code unless the user asked for it. List what should change.
7. **No rule that would fit any product.** "Use consistent spacing" is deleted. "Sections are 24 px apart, blocks inside a panel 12 px" stays.
8. **Nothing the user has today disappears without their decision.** An effect, an animation, a turn of phrase: a guideline that condemns it makes it a question, not a deletion.
9. **Reuse what exists.** A brand guide, tokens, a Storybook or a `DESIGN.md` are sources to consolidate, not competitors to replace.

## Pick the mode

| Situation | Mode |
| --- | --- |
| An interface exists, nothing is written | **Extract**: phases 1 to 7 |
| `DESIGN.md` or an identity skill exists | **Refresh**: phase 1, compare each documented value with the code, then only the phases concerned |
| New product, no interface yet | **Found**: [references/user-choices.md](references/user-choices.md), section "From nothing", then 4 to 7 |
| The user corrects something ("always…", "never…", "not like that") | **Correct**: [references/user-choices.md](references/user-choices.md), section 9 |
| No visual interface (CLI, API, library, bot) | **Voice only**: names, messages, output format, errors, docs. Skip the visual sections |

Fit the size to the product. A small site needs a `DESIGN.md` of about 100 lines and a skill of 50: essence, colour with its contrasts, type, space, recurring components, voice, decisions. Merge or drop the rest of the template.

## Phase 1: Frame

1. `git status`, then read `README`, `PRODUCT.md`, `AGENTS.md`, `DESIGN.md`, brand files and the project's skills. Their confidentiality rules apply to what you are about to write.
2. List the **surfaces**: web, mobile, email, PWA and icons, store visuals, print, PDF, documentation, notifications. An identity that forgets one drifts there first.
3. For each surface, find where its values live. Note which are generated and from what.
4. Write in one sentence each: what the product does, for whom, in which situation they use it. This settles later arguments (glanced at on a phone between two classes, or open eight hours a day on a wide screen).

## Phase 2: Inventory

```sh
node <skill folder>/scripts/inventory.mjs <repo>
node <skill folder>/scripts/inventory.mjs <repo> --exclude <noisy prefix>   # again, without generated or foreign files
```

The script only sees values. **Half of what the user will want to settle is not a value**: where the main action is, what an empty screen says, how people log out, what only colour conveys. For that, list what will have to be opened:

```sh
node <skill folder>/scripts/coverage.mjs <repo> > <outside the repo>/coverage.md
```

It gives reading batches of about 1,200 lines, to be read during the passes of phase 3. Move the screens people use most to the top: their order in the file is only a guess. Above fifteen batches, reading has a real cost: give the user the number and let them choose between everything and the most used part. If nobody can answer, read the first ten screen batches and the first five component batches, and say what remains.

**Done when** each surface has its values, their files and a list of contradictions with counts, and the coverage file exists.

## Phase 3: Have the user choose

This is the heart of the work. Follow [references/user-choices.md](references/user-choices.md) and use [references/choice-catalogue.md](references/choice-catalogue.md) to spot what has been forgotten.

1. **Open the decisions table before the first question**, in the governance section of `DESIGN.md`. If the file does not exist, create it with this table and, when the user asked for the document first, the description of the present. Answers are written there as they come: a long session can lose its context, the file does not. When resuming, reread it first and start with the lines still to be confirmed.
2. **Sort the findings.** Stable (one value everywhere): document. Drift (a clear rule and exceptions): document the rule, list the debt. Contradiction, weakness or gap: to be chosen.
3. **Announce the passes**: foundations, colour and type, screens and navigation, components and states, copy and accessibility, character, motion, other surfaces, coherence. The user can drop some or add others.
4. **For each pass**: open its files and write the findings as you read → criticise with measures → show the numbered findings and the options → ask, four questions at most per round → record → cross-check with earlier decisions.
5. **Follow the answers, not your plan.** "Show me" calls for a render, then the same question. "Do what seems best" delegates that point only. An unexpected choice is recorded as it is, and is worth more than ten expected ones.

Each line says who decided: `user`, `delegated` or `agent`. Two cases without questions:

- **The user hands over everything** ("decide for me"): choose, record `delegated` with the reason, and follow [references/user-choices.md](references/user-choices.md), section 11.
- **Nobody can answer**: record your recommendation as `agent`, ◇ to confirm. It is a proposal: `DESIGN.md` keeps describing the present, and the skill does not turn it into a rule. Give the user the findings and the questions ready to be answered.

**Done when** each theme has been through a pass or was explicitly dropped, `coverage.mjs --progress <coverage.md>` shows nothing left to read in the agreed scope, no conflict remains between decisions, and the user has seen the list of choices made without them.

## Phase 4: Write the reference

Start from [assets/DESIGN.template.md](assets/DESIGN.template.md) and follow [references/design-reference.md](references/design-reference.md), which says for each section what it must answer. Remove sections with nothing to say.

Measure the contrast of the pairs people read: the token report below, plus the translucent combinations seen on the screens opened, about twenty in all. Measuring is your job, never an option offered to the user. It is also the easiest place to lose an hour: list the failures and go back to the screens.

```sh
node <skill folder>/scripts/contrast.mjs --tokens <main css>      # all usual pairs, in each theme
node <skill folder>/scripts/contrast.mjs "<text>" "<background>" ["<surface beneath, if translucent>"]
node <skill folder>/scripts/contrast.mjs --pairs pairs.json
```

## Phase 5: Write the skill

Start from [assets/identity-skill.template.md](assets/identity-skill.template.md) and follow [references/skill-writing.md](references/skill-writing.md). Write it to the project's skill folder (`.agents/skills/<project>-identity/SKILL.md` if there is none), in the language of the project's docs, named in lowercase ASCII (`acme-identity`, `acme-identite`). If the docs mix languages, take the one of the interface text.

It points to `DESIGN.md` rather than copying it: a value lives in one place. Repeat only the rules agents break most, fifteen at most, because those must be read even by someone who does not open the reference. Choose them first among the decisions where the user departed from your recommendation or corrected something: that is exactly where the next agent will go wrong.

## Phase 6: Enforce and wire

1. Go through each rule with [references/enforcement.md](references/enforcement.md): can a machine see the violation? If so, propose the check. Install it only if the user asked for enforcement or agrees, as it changes the build.
2. Add the routing line to `AGENTS.md` (create the file if there is none, see the `create-agents-md` skill):

   > Before changing an interface, a style or any text users read, load the `<project>-identity` skill (`<path>`). `DESIGN.md` is the reference.

   Put it with the other pointers of the same kind, otherwise near the top. A `CLAUDE.md` that does not import `AGENTS.md` needs the line too.
3. If Claude Code is used and the skills live in `.agents/skills/`, check that `.claude/skills` leads there. If nothing does, create the link when the folder does not exist, otherwise follow what it already contains.

## Phase 7: Prove it

Do all of it for a full system, the first three steps for a short document. One pass is enough: correct what it finds, do not start an audit of the audit.

1. **Values**: pick fifteen across `DESIGN.md` (five if it is short), find each in the code. A single mismatch means checking the whole section.
2. **Paths and names**: every file, component, token and command cited exists **and is used**. A component that only appears on a demo page is not part of the identity.
3. **Cold read**: take three plausible tasks (a new form, an error state, an animated panel, an email). Using only the skill and the sections it points to, write down the tokens, components and wording you would use. Each time you have to guess, something is missing.
4. **Swap test**: replace the product's name by a competitor's. Rules that still hold word for word are not identity: make them specific, or delete them.
5. **Lint**, if one was installed: one deliberate violation per rule must fail, and one correct example must pass.
6. The skill is valid: name equal to its folder, description under 1,024 characters, under 500 lines, no second `SKILL.md` inside.

## If the user also wants it applied

Follow [references/applying.md](references/applying.md): batches in order of dependency, nothing beyond the decisions, nothing removed without one.

## Report

- What was created, with paths.
- The identity in five lines: what makes this product recognisable.
- The user's decisions, taken from the table. Then **the choices made without them**, each with its alternative, so that one word is enough to change it.
- Debt: where the code departs from the reference, with counts, worst first.
- What was not verified: devices, screen reader, themes, rendering.

Commit only if asked.

## Keeping it true

Write these into the generated skill, since they concern whoever changes the design later:

- A change of value updates the code, `DESIGN.md` and any mirror (mobile, email) in the same commit.
- When `DESIGN.md` and the code differ, the code is right about the present. Fix the document, unless a pending decision explains the gap.
- A correction by the user becomes a rule in the same change: document, skill if needed, check if possible. Do not wait for it to be repeated. If its scope is unclear, ask first.
- An agent facing a case the identity does not cover proposes and marks it `agent`. It does not write a new rule on its own.

## Anti-patterns

| Temptation | Why it fails |
| --- | --- |
| Extract everything and ask nothing | Accidents become rules, and the user discovers their identity in a diff |
| Ask "do you approve this direction?" at the end | The user can only accept a whole, not choose |
| Ask thirty questions without showing anything | Answers given to get it over with |
| Forget a theme because nobody mentioned it | The user will find it later, after the rest has been applied |
| Stop after a sample and list the rest as "not examined" | The user gets the findings anyone could guess |
| Review the tokens and call it a review of the design | Contrasts and durations are all found, and the confusing login screen is not |
| Fill the Keep list yourself | It speaks in the user's name. Only they know what they value |
| Copy the component library's documentation | It describes the library, not the choices made with it |
| List every class in use | An inventory is not a system: say which one to choose |
| Turn every habit into "never" | Agents end up blocked or ignoring the list. Give the reason and the exception |
| Present the target as the current state | Agents then write code against tokens that do not exist |
