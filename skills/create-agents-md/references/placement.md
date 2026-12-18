# Where each rule goes

One rule, one home. Everywhere else, at most a pointer.

## Decide

```
Can a tool detect the violation?
├── Yes → lint rule, type, test or hook. In AGENTS.md: nothing, or the reason if the error message does not give it
└── No
    ├── Must it hold even if the agent ignores it? → permission, hook, branch protection. A line is not a barrier
    ├── Does it concern a single file? → comment in that file
    ├── Does it concern one folder? → nested AGENTS.md in that folder
    ├── Is it a procedure or a body of knowledge for one kind of task,
    │   spread over several folders (release, design, performance)? → skill, plus one routing line at the root
    ├── Is it background for people too? → docs/, plus a link where it matters
    ├── Is it a personal preference? → the user's global file, not the repository
    └── Otherwise → root AGENTS.md
```

**A routing line names its trigger, not its topic.** The agent must recognise itself in it while working:

> ❌ `For design, see DESIGN.md.`

> ✅ `Before changing a component, a style or any text users read, load the acme-identity skill in .agents/skills/acme-identity/.`

## Nested files

Create one when a folder has at least three or four rules that do not concern the rest, or its own commands. A package of a monorepo, a second platform, a sensitive area such as payments or privacy are typical. A folder with one rule does not need a file.

- Write only what differs. Parents are usually loaded too, so repeating them costs twice and drifts.
- Never contradict the parent without saying so: `Here, unlike the root: …`.
- Put the file at the highest folder where all its rules are true.
- Rules about an area that callers elsewhere must respect stay at the root: someone who never opens the folder never sees the nested file.

## How tools load these files

Verified in the official documentation in December 2026. It changes often: when a decision depends on it, read the linked page again.

| Tool | What it reads | Watch out |
| --- | --- | --- |
| [Codex](https://learn.chatgpt.com/docs/agent-configuration/agents-md) | `~/.codex/AGENTS.md`, then one file per folder from the Git root down to the **starting** folder. `AGENTS.override.md` replaces `AGENTS.md` beside it | Built once at startup. Stops at 32 KiB for the whole chain (`project_doc_max_bytes`) |
| [Claude Code](https://code.claude.com/docs/en/memory) | `CLAUDE.md`, parents at startup, subfolders when a file there is touched. Reads `AGENTS.md` by itself **only if no `CLAUDE.md` or `CLAUDE.local.md`** exists in the working folder or above (since 2.1.277) | Otherwise needs a bridge. Recommended under 200 lines. HTML comments are stripped |
| [GitHub Copilot](https://docs.github.com/en/copilot/customizing-copilot/adding-repository-custom-instructions-for-github-copilot) | `AGENTS.md` anywhere, the nearest wins. Also `.github/copilot-instructions.md` | Two sources can contradict each other |
| Gemini CLI | `GEMINI.md`, unless `.gemini/settings.json` has `{ "context": { "fileName": "AGENTS.md" } }` | Needs the setting |
| Aider | Nothing by default: `read: AGENTS.md` in `.aider.conf.yml` | Needs the setting |

The [AGENTS.md format](https://agents.md/) is plain Markdown with no required field. The nearest file wins and the user's message overrides everything. The site lists the other compatible tools.

Because some tools load nested files only when they start in that folder, a rule whose violation is serious needs a routing line at the root.

## The CLAUDE.md bridge

If the team uses recent Claude Code versions and no `CLAUDE.md` exists, add none. If one is needed (older versions, Claude-only instructions, an existing file):

```md
@AGENTS.md

<!-- Only what concerns Claude Code goes below. -->
```

- Prefer the import to a symlink: Claude's edit tools refuse to write through one, and Windows checkouts may break it.
- Versions unknown and no `CLAUDE.md` anywhere: add one at the root only, and mention it in the report.
- **Where some exist, bridge every folder that has an `AGENTS.md`.** One `CLAUDE.md` in a subfolder is enough to switch off native reading of `AGENTS.md` for sessions started there, root file included.
- **A `CLAUDE.md` deleted on purpose stays deleted.** Look first: `git log --oneline --diff-filter=D -- '*CLAUDE.md'`. If there was one, say what its absence costs and ask, do not recreate it.
- Never copy the content. Two copies diverge.

## Skills

Follow the [specification](https://agentskills.io/specification) so that every tool accepts them: folder named like `name` (lowercase letters, digits, hyphens, 64 characters at most), `description` up to 1,024 characters saying what it does **and** when to use it, `SKILL.md` under 500 lines, references one level deep. Keep to `name`, `description`, `license`, `compatibility`, `metadata` and `allowed-tools`.

Store them where the project already does. Otherwise `.agents/skills/`, with `.claude/skills` as a symlink to it if Claude Code is used.

For the design and voice of a product, the `create-identity-skill` skill builds the reference, the skill and the checks.

### Codex: verify installation, not just repository layout

A skills catalogue can keep source files under `skills/`; a consuming repo can install the chosen workflow under `.agents/skills/<name>/SKILL.md`. Use `~/.agents/skills` only for intentional personal reuse across projects. Neither directory replaces the scoped `AGENTS.md` rules. Do not move the catalogue or copy all workflows into the root file just to make discovery work.

In a fresh session in the consuming repo, check three cases separately: discover the installed name; invoke the skill explicitly; give a matching natural-language request and check whether it selects the skill. Add one unrelated prompt to catch accidental triggering. A trial against pasted instructions checks their behavior, not native discovery. Keep release, merge, or other consequential workflows explicitly invoked and constrained by approvals, even if a harness can select skills automatically.

See the [Codex customization guide](https://learn.chatgpt.com/docs/customization/overview) and the [discussion that prompted this clarification](https://x.com/ldt0545/status/2133905663243788579).
