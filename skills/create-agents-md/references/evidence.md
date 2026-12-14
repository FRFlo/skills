# Collecting evidence

Where the lines that matter come from, in order of yield. For each source: what to read, what it gives you.

## Contents

1. The real commands
2. What has already gone wrong
3. Hidden couplings
4. Guards in the code
5. Irreversible actions
6. What people say
7. Vocabulary and traps
8. By type of project

## 1. The real commands

CI is the contract: it says what must pass. Manifests list what exists; the README says what someone once intended.

- `.github/workflows/`, `.gitlab-ci.yml`, `Jenkinsfile`: exact commands, order, working directories, environment, versions.
- `package.json`, `Makefile`, `justfile`, `pyproject.toml`, `Cargo.toml`, `mix.exs`, `Taskfile.yml`.
- `.husky/`, `lefthook.yml`, `.pre-commit-config.yaml`: what runs on its own.
- `.tool-versions`, `.nvmrc`, `mise.toml`, `packageManager`, the lockfile: which tool, which version. Two lockfiles is a question for the user.

Run them and note what a newcomer would not guess:

- the command for **one** test or one package, not only the whole suite: an agent that can only run everything runs nothing;
- what must run first (code generation, containers, `.env` from an example);
- commands that look right and are wrong (`npm install` in a Bun project, `bun test` when the script also generates files);
- how long it takes, if it is long enough to change behaviour;
- failures unrelated to the change, with the message that identifies them.

## 2. What has already gone wrong

```sh
git log --oneline -i --grep='revert' --grep='annul' --grep='hotfix' --grep='regress' --grep='rollback' -n 60
git log --format= --name-only -n 500 | sort | uniq -c | sort -rn | head -40   # files changed most
git log --oneline -i --grep='^fix' -n 100                                     # several fixes on one subject
```

Read the body of reverts and of the second fix to the same place: that is where the missing rule is. A one-off bug fixed and covered by a test needs no line.

Closed pull requests and their review comments (`gh pr list --state closed`, `gh pr view <n> --comments`) show what reviewers repeat. Something said three times by a human is the best candidate there is.

## 3. Hidden couplings

The most valuable and least visible: changing A without B breaks something, and nothing says so.

```sh
node <skill folder>/scripts/cochange.mjs <repo>
```

It lists files in different folders that change in the same commits. For each pair, open both and find the reason:

| Reason | What to do |
| --- | --- |
| An import or a type links them | Nothing, the compiler says so |
| One is generated from the other | Line: the source, the command, "never edit the output" |
| Same value or contract written twice (web and mobile, client and server, code and docs) | Line, and propose a test that compares them |
| Always edited together out of habit | Nothing |

Also look for what Git does not show: values mirrored across packages, a registry where every new item must be declared, migrations tied to a deploy order, caches to invalidate, old clients still calling an API.

## 4. Guards in the code

```sh
git grep -nEi "do not|don't|never|must (be|not|stay)|keep in sync|order matters|careful|ne pas|jamais|garder|attention" -- ':!*.lock' ':!*lock.json' | head -80
git grep -nE "eslint-disable|oxlint-disable|@ts-expect-error|noqa|nolint" | head -40
```

A comment beside the code already protects whoever edits that file. Lift it into AGENTS.md only when the mistake is made from **elsewhere**: a caller, another package, a new file that should have followed the pattern.

Tests that check structure (every tool is documented, every route is authorised) reveal rules the team cared about enough to enforce.

## 5. Irreversible actions

Find what an agent could do that cannot be undone, and what it can reach from here:

- deploy, publish, release, database migration, seed or reset, infrastructure changes;
- mail, messages, payments and calls to live services, including from tests or scripts;
- production credentials available in the local environment;
- `git push --force`, deletion of branches, rewriting shared history.

Each gives a question to the user, then a line under **Ask first** or **Never**. If nobody can answer, keep to what is already forbidden in the files, CI or scripts. An instruction is not a barrier: where the damage would be serious, also suggest a permission rule, a hook or separate credentials.

## 6. What people say

- The user's corrections and habits: see [user-choices.md](user-choices.md), section 1.
- `CONTRIBUTING.md`, decision records, onboarding docs: check each claim against the code before reusing it.
- Existing instruction files for other tools.

## 7. Vocabulary and traps

- Two words for one concept, or one word for two. One line can save a wrong feature.
- A folder or function whose name misleads (`legacy/` still in production, `utils/` with the billing rules).
- A framework version newer than what models know, or an experimental option: say to read the installed version's docs, and where they are.
- A dependency used in a non-standard way.

## 8. By type of project

| Project | Look at first |
| --- | --- |
| Web application | Server and client boundaries, where authorisation is checked, cache invalidation, design rules |
| Mobile | Native folders generated or not, when a new build is needed, API versions still in use |
| Library | What is public, compatibility policy, supported versions, how a release is cut |
| API or service | Contract and its clients, migration order, idempotence, what is logged |
| Monorepo | How to target one package, dependency direction, generated packages |
| CLI | Output others parse, exit codes, behaviour without a terminal |
| Infrastructure | What applies for real, environments, plan before apply, state |
| Data or ML | What is costly to recompute, data that must not leave, seeds |
| Compiler, parser | Invariants between stages, snapshots and how to review them, performance budget |
