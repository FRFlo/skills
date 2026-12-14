# Writing the project's identity skill

The reference describes. The skill directs. Whoever loads it is about to change a screen and wants to know: what do I read, what must I not do, how do I check?

## Frontmatter

The description is all the agent sees before deciding to load it. It must name:

- the product, and what the skill covers (colours, type, motion, voice);
- the surfaces, by their technical name (`SvelteKit web app`, `Expo app`, `emails`);
- the triggers, including the ones that do not sound like design: "any text users read", "a form", "an email".

```yaml
---
name: acme-identity
description: Applies Acme's visual identity and voice (colour, type, spacing, components, motion, copy, accessibility) to the Next.js app, the Expo app and emails. Use for any creation or change of interface, style, interface text, email or visual in Acme, even a small one, and to apply a pending decision from DESIGN.md.
---
```

## Structure

1. **Before writing a line.** What to read, in which order: the sections of `DESIGN.md` that concern the task, then pending decisions, then the source files. Who is right when they differ.
2. **What is not negotiable.** By theme, the rules agents break most, and what the user wants kept.
3. **By surface.** Differences for mobile, email, icons, and commands that regenerate them.
4. **Checks.** Exact commands, what each covers, and **what it does not see**.
5. **Change the system.** Add a token, apply a decision, which files move together.
6. **Before handing back.** A checklist of at most ten points that can be answered by yes or no.

Aim for 80 to 150 lines. Above 200, values have probably leaked in from the reference. Split into `references/` by surface if the surfaces really live separately.

## Choosing the non-negotiables

About fifteen in all, not per theme: beyond that, none stands out. Chosen because:

- the user chose something other than what an agent would suggest, or corrected it themselves;
- agents have already broken them (history, reviews, the user's corrections);
- an agent's habits push the other way: white text on an accent, `transition-all`, "Oops!", a hand-built card, emoji;
- the mistake spreads or is expensive to catch up.

Each with the right choice, not only the prohibition, and the reason when it is not obvious:

> ❌ Respect contrast.

> ❌ Never use white on orange.

> ✅ Text on orange is `text-primary-foreground` (dark), never white: white only reaches 2.98:1.

Name the project's real tokens, components and helpers. `Use StateMessage for an empty state, with the next action` is worth ten lines on empty states.

## What does not go in

- Full value tables: cite the section.
- The path of a script from this creation skill: it will not be there. To measure contrast, copy `contrast.mjs` into the project's scripts with the user's agreement, or describe the measure.
- Anything the lint refuses with a clear message: one line saying the lint exists is enough.
- General design advice. Other skills teach it: the identity says what *this* product chose.
- Choices marked `agent` presented as rules: they are defaults until the user confirms them.

## Working with other skills

If generic skills are installed (colour, type, motion, copy), write which one does what: they give the method, the identity gives the values and wins in case of conflict. Example: a polishing skill may suggest changing the font; the identity forbids it.

## If enforcement exists

Say what each tool covers and leaves out ("the lint does not read CSS files or the mobile app: check them by eye"), and how an exception is made: on one line, with a reason, never silently. An agent that believes the lint sees everything stops looking.
