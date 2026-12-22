# Auditing and restructuring an existing file

## 1. Find out why it is like this

```sh
git log --format='%h %ad %s' --date=short -- AGENTS.md CLAUDE.md
git blame -w AGENTS.md | head -60
```

A file that only grows is being used as a log. A file deleted and recreated was useless or harmful once: read that commit. Blocks rewritten at every commit come from a tool.

## 2. Classify every line

`scripts/ledger.mjs` gives one row per line. A long bullet usually holds one rule and ten descriptions: judge it sentence by sentence, and give the row all its verdicts ("move the limit, delete the rest"). Generic words such as "keep aligned" or "verify before" deserve a verdict too, and often a deletion.

| Verdict | When | Action |
| --- | --- | --- |
| **Keep** | Passes the test, true, right place | Nothing |
| **Tighten** | Right idea, vague or wordy | Rewrite: trigger, action, reason |
| **Move** | True and useful, but only for one folder or kind of task | Nested file, skill or docs, with a routing line |
| **Enforce** | A check could do it, or it must hold even when ignored | Propose the check, at the layer `enforce-rules` picks. Delete the line once it exists, not before, or shorten it to one sentence with the reason |
| **Fix** | The code says otherwise | Correct it from the code, or ask if it states an intention |
| **Delete** | Found by reading the repository, outdated, generic, duplicate | Record the reason |
| **Ask** | Looks wrong or pointless but someone wrote it on purpose | Question to the user |

Check truth, not only existence. `check.mjs` finds dead paths and names that appear nowhere in the code; only reading tells you that a described flow has changed. Open the file behind each claim.

**A name absent from the code is a lead, not a verdict.** It may belong to a dependency, a service or a configuration: the rule may describe how a library behaves, precisely because the code does not show it. Look in the installed package, its documentation or the commit that added the line. If doubt remains, keep the rule and ask.

Check first the lines most often false: versions, commands, values, "not implemented yet", visual descriptions.

**Constraint or description?** It decides how careful to be.

- A **constraint** limits what someone may do: threshold, order, prohibition, function to go through, exception, promise to users. Keep it entire, number included, even if the code also contains it: the code does not say that it must not change.
- A **description** tells how the code works today (list of modules, steps of an algorithm, class names). Delete it if reading the file named gives the same thing, after extracting any constraint it hides.
- In doubt, constraint. Without an answer from the user, a verified false fact is corrected, not kept: the code is the evidence. A false *intention* is a question.

## 3. Recognise the symptoms

| Symptom | Likely cause | Remedy |
| --- | --- | --- |
| Bullets over 100 words | Session notes pasted in | Extract the rule, move the rest beside the code |
| "Historical", "at this stage", test counts | Memory mistaken for instructions | Delete, or keep the permanent trap |
| "Verify before relying on this" | The author was not sure | Verify now: keep or delete |
| Feature documentation | No other home | Nested file or `docs/` |
| Same rule in several files | One copy per tool | One source, bridges |
| Rule broken despite being written | Not loaded, vague, buried, contradicted | Fix that cause, do not add capitals |
| Contradicts the lint config | One of them changed | The config wins unless the user says otherwise |
| CAPITALS, "IMPORTANT", "NEVER" repeated | Written to make an older model listen; newer ones over-apply it to cases it was not meant for | One plain sentence with its reason. If it must hold, **Enforce** |
| "Think hard", "be thorough", "take your time" | A wish about effort | Delete: effort is a setting, not a line |
| "Sacrifice grammar", "as few words as possible" | Written to shorten an older model's replies; can make a newer one's hard to read | Ask: it is a style preference. Offer the wanted length and reader instead |
| Numbered steps for an ordinary task | A procedure kept where a goal would do | State the goal. A procedure that really is fixed (a release) becomes a skill |
| A fix for one mistake, months old | Possibly a mistake of an earlier model | Check whether it still happens with the current one. A constraint stays; a workaround nobody can reproduce is **Ask** |

## 4. Restructure

Take the ledger's groups one by one, starting with those where a mistake costs most (security, data, money), then the largest. For each group:

1. **Open** the files it cites, plus those the lines describe without naming. A group is usually five to ten files.
2. **Judge** each line with section 2: is it true today, is it a constraint or a description, who needs it?
3. **Write** what survives in its new place. Leaving it in the root has to be justified: a rule about one folder paid for by every task is what made the file long. Two or three rules about the same folder are enough for a nested file. First choice: a nested `AGENTS.md` beside the code, loaded when someone works there. Then a skill, for a kind of task. `docs/` only if people read it too. Never a "misc" file: what has no home usually has no use.
4. **Remove** the old lines from the file they came from, and leave one routing line at the root if someone outside the folder must know.
5. **Fill in** the rows: verdict, what you opened, new place. Then the next group.

For a line that cites no file, search for its nouns in the code. What cannot be verified here (service, missing dependency) is kept, with `not verifiable: <why>` in "Checked in".

Two opposite failures to avoid: a short file that lost its constraints, and the same text spread over six files, errors included. If nothing was fixed or deleted in files said to be stale, you have moved them, not audited them.

When all groups are done:

1. Reread the root in the template's order, and merge what now says the same thing. Keep generated blocks byte for byte.
2. **Nothing lost.** `ledger.mjs --lost` lists the values and names that disappeared. Names from deleted descriptions are normal there. Read each number, limit and prohibition one by one. By reading, check the rest: orders ("before", "after"), prohibitions, exceptions, pairs of files. Every absence must be a decision: found in a check, false, or restored.

Example of rows:

   | Old line | Verdict | Checked in | Now |
   | --- | --- | --- | --- |
   | `AGENTS.md:12` run `bun test` | Fix | `package.json`, `ci.yml:31` | `AGENTS.md:5`, `bun run test` |
   | `AGENTS.md:21` 10 MB upload limit | Move | `upload.ts:14` | `src/uploads/AGENTS.md:6` |
   | `AGENTS.md:13` test counts | Delete | past session | – |

"Checked in" names what you opened, not the old file itself. In the report, give the counts by verdict and list every rule deleted or fixed.

Separate the commits when asked to commit: moves first, then rewording, then deletions. The reviewer can then see that a move loses nothing.

## 5. Report of an audit without changes

```md
## Verdict
One or two sentences: does this file help today, and what hurts most?

## False or dangerous
- `AGENTS.md:27`: what it says → what the code does (`path:line`)

## Gaps
Mistakes visible in the history that no line prevents, with the evidence.

## To move, enforce or delete
| Lines | Verdict | Destination or reason |

## Proposed file
Expected size, outline, and the five lines that matter most, already written.
```

Order by harm: a false line costs more than a useless one, and a missing one costs only where history shows the mistake. If the file is good, say so and stop.
