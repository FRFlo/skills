---
name: file-pr
description: File a concise pull request. Use when the user asks to file, open, or create a PR.
---

# File PR

Before filing, check whether a PR for this branch already exists. Review the
diff locally against the base branch (usually `origin/main`) to make sure its
contents match the goal.

PR titles usually become commit messages, so follow the repository's title
conventions. Look at recently merged PRs and Git history for examples. Prefer a
concise, human-readable title that explains why the change matters:

BAD

> ❌ perf(server): negotiate permessage-deflate on the websocket

GOOD

> ✅ perf(server): cut websocket frame size by 70%+ with gzipping

Open the description with a simple explanation of the problem based on the
user's original prompt, then briefly explain the solution. Do not lead with an
implementation inventory:

BAD

> ❌ Removed implicit workspace carry-over from every "new thread" entry point (cmd+n / cmd+shift+o, sidebar v1/v2 buttons, command palette). New threads inherit only the project from context; branch, worktree, and env mode always come from the configured defaults. Deleted buildContextualThreadOptions, startNewThreadInProjectFromContext, and the v1 sidebar's seed-context machinery.

GOOD

> ✅ My "new worktree" default was ignored when starting new threads on existing worktrees. Super unintuitive. Now your preferences always apply.

Include a brief Verification section stating how you proved the change (repro
command output, temporary test run before cleanup, scenario run, or
before/after captures). When no permanent test cleared the repo's bar, write
`Tests kept: none` and show the proof instead.

End the description with the model name and harness that made the changes, for
example `Created with <model> in <harness>.` Include subagent models that wrote
part of the change. Use the human-readable model name reported by the harness,
runtime info, or model catalog rather than a raw slug. Treat models reported by
the harness as public by default; do not omit or replace a known model name
because it is newer than your training cutoff or unfamiliar. Use the harness
name alone only when the harness does not expose a model identity, and never
substitute another model's name.

Before submission, check the title, description, quotes, and attachments for
secrets and private details.

Open a real PR rather than a draft so review bots run. If `gh pr create` fails
because the GraphQL rate limit is used up, open it through REST with
`gh api repos/<owner>/<repo>/pulls -f title=... -f head=... -f base=... -F body=@<file>`. If the user also asked
to babysit it, continue with the `babysit-pr` skill.

Do not post a follow-up PR comment unless it serves the user's request. When a
comment is needed, use the `leaving-pr-comments` skill.

## Commits

Before filing, make sure the branch's commits follow the rules below.

Create commits following [Conventional Commits 1.0](https://www.conventionalcommits.org/en/v1.0.0/).

### Workflow

1. Read the state: `git status`, `git diff` (staged and unstaged) and `git log -10 --format=%s`.
2. Split into atomic commits, as precise as possible: one commit = one logical change, even when a single file holds several. Split at the level of individual changes (hunks, even lines), not files: stage with `git add -p` (or `git add -e` to split a hunk) and review `git diff --cached` before each commit to check it contains only that change. Never `git add -A` or a blind `git add <file>`.
   - Keep different types apart (a fix, a refactor and a test do not belong together).
   - Each commit must stand on its own: the code builds and tests pass at every step.
   - Keep a change and its test in the same commit.
3. Do not stage secrets (`.env`, keys, credentials) or generated files; warn the user if they ask for it.
4. Write the message, commit, then verify with `git log -1 --stat`.

### Format

```
<type>(<scope>)<!>: <description>

<optional body>

<optional footer>
```

#### Types

| Type | Use |
| --- | --- |
| `feat` | New feature |
| `fix` | Bug fix |
| `docs` | Documentation only |
| `style` | Formatting with no effect on code |
| `refactor` | Restructuring without behavior change |
| `perf` | Performance improvement |
| `test` | Adding or fixing tests |
| `build` | Build system, dependencies |
| `ci` | Continuous integration configuration |
| `chore` | Maintenance touching neither source nor tests |
| `revert` | Reverting a commit |

#### Rules

- **Language**: write the description and body in the language of the repository's recent commits (check `git log`); the type and scope stay as they appear in the history. If the history gives no signal (new repository, mixed languages), use the language of the repository itself (README, docs, comments). Do not switch to the user's language.
- **Scope**: optional, a short name of the module, package or skill touched; reuse scopes already present in the history.
- **Description**: imperative mood (or the form used in the history), no initial capital, no trailing period, first line at most 72 characters. Prefer a concise, human-readable line that says why the change matters, not which files changed (see below).
- **Body**: write one for every commit that is more than trivial (see below). Separated from the description by a blank line, wrapped at 72 columns.
- **Breaking change**: `!` after the type or scope, and/or a `BREAKING CHANGE: <explanation>` footer.
- **References**: in the footer, e.g. `Closes #123`.
- Several types fit the same diff? Split into several commits instead of picking one.

#### Writing the description and body

Commit messages are read in `git log`, `git blame` and release notes long after the diff is forgotten. Write for that reader.

Make the description state the outcome, not the mechanism:

BAD

> ❌ perf(server): negotiate permessage-deflate on the websocket

GOOD

> ✅ perf(server): cut websocket frame size by 70%+ with gzipping

Open the body with a simple explanation of the problem, based on the user's original request when there is one, then briefly explain the solution and any non-obvious decision or trade-off. Do not lead with an implementation inventory; the diff already shows what changed.

BAD

> ❌ Removed implicit workspace carry-over from every "new thread" entry point (cmd+n / cmd+shift+o, sidebar v1/v2 buttons, command palette). Deleted buildContextualThreadOptions, startNewThreadInProjectFromContext, and the v1 sidebar's seed-context machinery.

GOOD

> ✅ The "new worktree" default was ignored when starting new threads on existing worktrees, which was very unintuitive. New threads now always use the configured defaults.

Trivial commits (typo, formatting, version bump) may skip the body. When a change was verified, say how in a line of the body (repro command, test run, before/after).

Before committing, check the message for secrets and private details.

#### Examples

```
feat(auth): add magic link sign-in
```

```
fix(api): stop returning 500 on empty query parameters

Requests with `?page=` and no value crashed the pagination parser, so
clients saw a server error instead of the first page. Empty values are
now treated as absent and fall back to the defaults.

Verified with `curl '/items?page='`: now 200 with the first page.

Closes #42
```

```
refactor(config)!: rename `timeout` to `timeoutMs`

BREAKING CHANGE: the `timeout` option is no longer recognized.
```

### Safeguards

- Pass the message with a heredoc to preserve line breaks.
- Never use `--no-verify`, `--amend` on an already pushed commit, or `push --force` without an explicit request.
- If a pre-commit hook fails, fix the cause and create a **new** commit.
- Do not push unless asked.
