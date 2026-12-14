# The user's choices in AGENTS.md

The repository shows how the code works. It does not show how the user wants agents to work with it: how far to go alone, what to check, how to commit, what irritates them. These choices are the part nobody else can write, and the one that saves the most corrections.

## 1. Look before asking

The user has probably already answered. Look in:

- this conversation, and the sessions they name. Other transcripts (`~/.claude/projects/<project>/`, `~/.codex/sessions/`) only with their agreement: they contain private matters. Quote only the rule, never the surrounding conversation;
- their global instruction files if they are within reach and you may read them, so as not to repeat them;
- commits and pull requests they wrote themselves: language, size, branch names, merge method;
- what they changed by hand or had redone after an agent.

| Signal | Example | What it gives |
| --- | --- | --- |
| Correction | "I always want you to use the components" | Rule, scope to confirm |
| Repeated request | "Commit and push" at the end of each task | A habit: should it be the default? |
| Interruption, undo | Work stopped, effect restored | What must not be done without asking |
| Vocabulary | Their word for a concept | Glossary |
| Permission for one time | "Apply the migration in production" | **Nothing permanent.** Never turn it into a standing authorisation |

The last line matters: a permission is only made general if the user says so explicitly.

## 2. What to have them choose

Ask only what the evidence leaves open, starting with what costs most. Propose as default what the history shows.

| Choice | Options to put forward |
| --- | --- |
| Autonomy | Ask before any wide change, act then report, by type of action |
| Commits and pushes | Only on request, commit at the end of a task, push a branch but never the main one |
| Pull requests | Language, size, template, draft or ready, who merges and how |
| Production | Never, read only, with agreement each time |
| Dependencies | Ask first, allowed if small, prefer what is there |
| Checks before finishing | Everything, only what is affected, plus a look at the running app |
| Tests | For each behaviour, for fixes, none unless asked |
| Adjacent problems | Report, fix in a separate commit, ignore |
| Compatibility | Old clients to support, or free to break |
| Trade-offs | What wins between speed, completeness, simplicity, fidelity to what exists |
| What must not be lost | Features, animations, wording that "cleaning up" would remove |
| Subagents | Never, for what, which models |
| Language | Of code, comments, docs, commits, answers |
| Upkeep of this file | Agents update it, propose, or never touch it |

## 3. Ask properly

- Four questions at most per round, two rounds usually suffice. Use the question tool if there is one.
- Each question stands on its own: what you found (with a measure), two to four options with what they change day to day, your recommendation and why.

  > **Pushes.** In the last 20 tasks you asked for "commit and push" 14 times. Should agents do it on their own?
  > 1. Commit and push to a work branch (recommended): you keep control of the merge.
  > 2. Commit only.
  > 3. Nothing without being asked, as today.
- For a whole file, show the outline and the five strongest lines before writing everything: it is easier to react to than to abstract questions.
- "Show me": write the line as it would be and what an agent would do with and without it. "Do what seems best": delegated for that point, to be listed in the report. An ambiguous answer is asked again, never interpreted in the convenient direction.
- Contradictory with an earlier instruction or a global file? Quote both and ask which wins.

## 4. Write the choice faithfully

- Keep the strength: "I'd rather" does not become "never", and "never" does not become "avoid".
- Keep the scope: a remark about one screen is not a rule for the repository. Ask when in doubt.
- Keep their reason, in their words if they are good. Do not invent one.
- Write what to do, for an agent that was not there: no "as discussed", no names of conversations.
- A preference that follows the person everywhere goes into their global file, with their agreement. The repository's file is read by the whole team.

> Said: "no, not like that, I want you to use the components, always"

> ✅ `Build screens with the components in src/ui/. Do not write a native <button> or <input>: when a variant is missing, add it to the component.`

In the report, list apart **the rules that come from the user** and **those you deduced from the repository**. The second group is what they need to reread.

## 5. After each correction

1. Was the rule already written? Then find out why it failed (not loaded, vague, buried, contradicted) rather than adding a copy.
2. If not, write it at the narrowest level that would have prevented the mistake elsewhere, in the place given by [placement.md](placement.md).
3. Can a machine see it? Propose the check at the same time.
4. Look for other places in the code that break it, and list them.
