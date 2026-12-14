# Applying the decisions to the code

Only when the user asks. Writing the identity does not authorise changing the product.

## Order

Dependencies first: palette and tokens → type → shared components → patterns → screens → motion → copy → other surfaces → document and lint. Rename in one commit, change values in another.

Before starting, take the inventory of each violation in the whole repository and give every file an owner. Files that belong to no batch (standalone error page, email headers, scripts) are the ones that get forgotten.

## Staying within what was chosen

- A batch applies numbered decisions. Anything else it would be tempting to do goes into "Beyond the decisions" and waits.
- **No subtraction without a decision.** Compare before and after: effects, animations, variants, information, actions. If something disappeared and no decision names it, put it back. A brief saying "break nothing" is not enough; list the diff.
- A component that does not fit the rule raises a question about the rule. Do not bend the interface to satisfy a lint message.
- Changes to rule files (skill, `DESIGN.md`, lint config, `AGENTS.md`) follow a user decision, never the convenience of the batch.
- A choice that changes platform behaviour or requires a new native build is confirmed before, not mentioned after.

## Working with several agents

If the user wants parallel work: first the foundations, alone, then batches by folder with no shared file. One checkout each, or one writer per file. Give each one:

1. the skill and the numbers of its decisions, with their text;
2. its files, and those it must not touch;
3. the Keep list;
4. the checks to run;
5. the report format: done, beyond the decisions, choices made, not verified.

Finish with a review by an agent that has written none of it, decision by decision, with the proof (`file:line`). A clean lint does not prove that a decision is applied.

## Report

- Decisions applied and those that remain.
- **Choices made along the way**, each one reversible: "the privacy link left the desktop bar; it is now in the account menu".
- What has not been seen on screen, on a device or with a screen reader.
