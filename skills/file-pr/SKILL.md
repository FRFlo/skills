---
name: file-pr
description: File a clear pull request, or update the description of one that is already open. Use when the user asks to file, open, create or update a PR, or to refresh its description.
---

# File PR

A pull request description is read by someone who was not in the session. It
says what was wrong, what changed for people, and how it was proven, in as few
lines as the change allows.

This skill has two modes: **file** a new PR, or **update** one that exists.
Check first whether a PR already exists for the branch: if it does, update it,
never open a second one.

## Writing the description

Write in the language of the repository: look at `git log` and at recently
merged PRs, and follow them. Name the headings in that language.

Open with the problem as the user would describe it, based on their original
request, then say what the change does in one sentence. Do not lead with an
inventory of what changed: the diff shows that.

BAD

> ❌ Removed implicit workspace carry-over from every "new thread" entry point (cmd+n / cmd+shift+o, sidebar v1/v2 buttons, command palette). Deleted buildContextualThreadOptions, startNewThreadInProjectFromContext, and the v1 sidebar's seed-context machinery.

GOOD

> ✅ My "new worktree" default was ignored when starting new threads on existing worktrees. Super unintuitive. Now your preferences always apply.

Use one heading per element below, and only the ones that apply. Leave a
section out rather than write "None". The length follows the size of the
change: a small fix is a few lines, a large PR earns more, and nothing is
padded to look complete.

| Heading | Put there | When |
| --- | --- | --- |
| Problem | What was wrong, from the user's side | Always |
| Solution | What the change does, in one sentence | Always |
| What changes for users | What they will see or do differently | The change is visible to them; for an internal change, say it is not |
| Decisions and trade-offs | The non-obvious choices, with what was rejected and why | A choice a reviewer could reasonably question |
| Before and after | An image or a short video of each state | Any change to an interface |
| Breaking changes | What users or developers must now do, step by step | Something stops working as before |
| Risks and rollback | What could break, who is affected, how to undo it | Data, migrations, authentication, shared code or anything hard to reverse |
| Verification | How the change was proven: command and output, reproduction before and after, scenario played. Say what was not verified. Write `Tests kept: none` when no permanent test cleared the repository's bar | Any change of behavior |
| Related issues | `Closes #123` to close at merge, `Refs #123` to keep it open | An issue exists |
| Credits | The people whose work this builds on, with a link to the original PR | The work continues someone else's |

Credit people with verified identities, never guessed emails. Do not add a line
about the model or the tool that wrote the change.

## The title

Follow Conventional Commits: `type(scope): result`. Reuse the types and scopes
that recent merged PRs use. Put the result for people first, not the mechanism:

BAD

> ❌ perf(server): negotiate permessage-deflate on the websocket

GOOD

> ✅ perf(server): cut websocket frame size by 70%+ with gzipping

The title often becomes the commit message at merge, so it must read well in
`git log`.

## Filing a new PR

1. Review the diff against the base branch (usually `origin/main`) and check
   that it matches the goal.
2. Make sure the commits follow the `commit` skill. Do not rewrite history that
   is already pushed unless asked.
3. Write the title and the description as above, and prove the change before
   writing the Verification section, never after.
4. Check the title, the description, the quotes and the attachments for secrets
   and private details.
5. Open a real PR, not a draft, so review bots run. If `gh pr create` fails
   because the GraphQL rate limit is used up, use REST:
   `gh api repos/<owner>/<repo>/pulls -f title=... -f head=... -f base=... -F body=@<file>`.
6. If the user also asked to babysit it, continue with `babysit-pr`.

## Updating an open PR

Use it when pushes have changed what the PR does, when review changed the plan,
or when the user asks for a fresh description.

1. **Read the live PR**: title, description, base, commits, diff against the base,
   open review threads and check results. Never rewrite from memory.
2. **Compare the description with what the PR now does.** Correct what became
   false, add the sections that now apply, and remove only what no longer does.
3. **Keep what people wrote.** Text added by the author or by a reviewer, and
   blocks added by other tools (a council table, a review line), stay as they
   are. If one of them is now wrong, fix it with the smallest edit and list it
   in your report.
4. **Change the title only when it is no longer true**, meaning the result it
   announces no longer matches the change. Say so in your report.
5. **Touch nothing else**: not the draft state, the base branch, labels,
   reviewers or auto-merge.
6. Check the same secrets and private details as when filing, save the new
   description, then read the PR again to confirm it was saved.

Report what you changed in the description in two or three lines, and why.

## Comments

Do not post a follow-up comment unless it serves the user's request, and do not
announce a description update in one. When a comment is needed, use the
`leaving-pr-comments` skill.
