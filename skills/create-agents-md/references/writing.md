# Writing lines that change behaviour

## The shape of a rule

**Trigger → action → reason or consequence.** The trigger tells the agent the rule applies to it. The action can be checked. The reason lets it handle the case you did not foresee.

> ❌ Pay attention to migrations.

> ✅ Apply D1 migrations before deploying the Worker: the new code reads the new columns on its first request.

Drop the reason when it is obvious. Never invent one: if nobody knows why, write the rule without it and ask. Reread it as a stranger: a reason that does not lead to the action is worse than none.

## Before and after

| ❌ | ✅ |
| --- | --- |
| Use the right package manager. | Use `bun`, never `npm`: a second lockfile breaks the CI install. |
| Make sure tests pass. | Before finishing: `bun run check && bun run test`. One file: `bun test src/lib/price.test.ts`. |
| The API is also used by mobile. | Never remove or rename a field under `src/routes/api/v1/`: installed mobile versions still read it. Add a field instead. |
| Be careful with the demo data. | `src/demo/data.ts` and `mobile/fixtures/demo.ts` hold the same planning. Change both in the same commit. |
| We recently moved to the new auth system. | Sessions go through `src/server/auth.ts`. `src/legacy-auth/` only serves tokens issued before the migration: add nothing there. |
| Don't use `any`. | *(nothing: the lint does it)* |
| Historical: 3 telemetry tests failed after the update. | `telemetry.test.ts` fails without network (`ENOTFOUND`). Unrelated to your change. |

## Precision

- One idea per bullet, around 40 words at most (`check.mjs` warns from 60). A bullet of 150 words is a document: move it, and leave its trigger and its main rule.
- Real names in backticks: path from the root, symbol, command. Point to a symbol rather than a line number, which moves.
- "Never" and "always" when there is no exception. Otherwise give the exception.
- Say what to do, not only what to avoid: a bare prohibition leaves the agent to pick another wrong way.
- Numbers instead of adjectives: "500 ids at most", not "a reasonable number".
- One example of the right pattern, as a path to a good file (`Copy the structure of src/lib/tools/grades.ts`), beats a description of it. Check that the example follows the rules.

## The sections

None is required. Keep those that pass the test, in this order:

| Section | Holds | Does not hold |
| --- | --- | --- |
| Opening line | What the project is and for whom, in a sentence | Marketing, history |
| Before finishing | Commands that must pass, the one for a single test | Every script in the manifest |
| Never / Ask first | Irreversible actions, protected files, production data | Permissions you have no evidence for |
| Read before touching | Trigger → skill or document | Links without a trigger |
| Rules that nothing enforces | Invariants and couplings, grouped by area | Descriptions of how features work |
| Known traps | False failures, misleading names, versions newer than models know | Fixed bugs |
| Conventions | What departs from the ecosystem's habits | The habits |

**Invariant or description?** "Sessions are stored in D1" is a description: the agent will see it. "Access restrictions apply to web, API, mobile and MCP: a new entry point must call `requireAccess`" is an invariant: nothing would have warned it.

## Autonomy and boundaries

Agents fail in two ways: they ask for everything, or they go too far. Three short lists settle it, filled only with what the user chose or the repository proves. The content below is an example, not a default:

- **Do without asking**: read, edit, run the tests, install what the lockfile lists.
- **Ask first**: new dependency, migration, change of public contract, deletion of a feature.
- **Never**: deploy, write to production, rewrite shared history, weaken a test to make it pass.

Leave out the first list if nothing suggests agents are too timid.
