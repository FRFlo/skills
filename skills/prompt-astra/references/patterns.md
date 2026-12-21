# Prompt patterns

Use only the matching pattern. Bracketed information is task-specific input, not an instruction to fabricate facts.

1. **Instruction audit (read-only).** Identify [in-scope files and official guidance]. For each issue give file and line, why the rule affects this task, and the smallest proposed diff. Mark tool/model compatibility as a finding only when supported by the current official docs. Keep security, permissions and approvals separate and unchanged. Do not apply edits.
2. **Intent before implementation.** Review [authorized context] with the newest decisions first. Explain the audience, intended outcome and observable success. Challenge questionable premises with concrete evidence, propose the simplest viable option and how to check it, then wait for approval if this is a planning-only request.
3. **Bug outcome.** Use known repro details, logs or a known-good reference. Reproduce the observable failure, make a scoped fix, rerun the reproduction and relevant regression checks. Continue independent work when one check is blocked; report clear evidence and limits.
4. **Long-running goal.** Offer a `/goal` version only if supported and requested or useful for a long task with a repeatable, meaningful verifier. Give one outcome, measurable pass condition, a deadline or retry budget, escalation rules, and updates at milestones or direction changes. Never enable a mode on the user's behalf.
5. **Overnight batch or split work.** Start with [ranked work items] and [deadline with timezone]. Ask for the split to be proposed before any piece starts. Isolate independent work; parallelize only when available and authorized, never run two pieces that touch the same files at once, and keep the number running small. A piece that depends on another starts from its integrated result. Integrate one piece at a time and rerun the full check after each; reject a piece report without check output. Document reversible choices within scope, park approval-gated actions, and leave a handoff with completed work, evidence, decisions and pending items.
6. **Audio review.** Identify meaningful timestamps, what was heard, speaker confidence, and relevant tone or background changes. Mark unknown speakers and uncertain words. If only a transcript is available, ground the output in it and do not infer sound or exact timestamps.
7. **Video investigation.** Find [event] with the visible and audible cues available, inspect the relevant interval at finer granularity when possible, and distinguish timestamps, observations and inference. Produce a clip only if requested and supported; otherwise report the verified observations and the missing capability.
8. **Design or creative brief.** Pin the audience, intended impression, optional reference and hard constraints, leaving execution choices open. Review the rendered result rather than the source alone: for a web interface, capture and inspect representative desktop and mobile views; for motion, inspect the actual playback if possible; for static 3D, render representative camera angles; for interactive scenes, exercise the intended controls and states. Fix observed issues and disclose checks that could not be done.
9. **Compare alternatives.** Give both candidates the same data, starting state and rubric. If authorized and supported, use isolated agents/worktrees with no shared edits; otherwise compare sequentially in equivalent conditions. Present evidence side by side, score each criterion, justify a recommendation, and do not merge.
10. **Self-audit.** Ask the implementation thread to review its own result as a maintainer. Rank defects, missing states and product gaps by impact and cite concrete evidence such as a file/line, command result or rendered artifact. Fix only an authorized, bounded subset and prove the fixes; report the rest. Do not inflate the list to hit a quota.

## Steer a run already in progress

State the changed constraint and what stays unchanged. Keep completed work unless the new information invalidates it. Recheck affected work and dependent acceptance criteria, preserve the deadline unless explicitly changed, and report any revised priorities at the next checkpoint. Do not restart by default; say if the client cannot steer an in-flight run.

These are original drafting guides inspired by [@0xCodez’s post](https://x.com/0xcodez/status/2131667061084446925) and its [full article](https://www.xitter.cf/0xCodez/article/2131667061084446925) (English mirror). They do not reproduce the source prompts or prescribe product settings.

## Match the amount of autonomy

- **Explain, don’t edit.** Ask the agent to read the relevant code, trace one concrete input to its output, cite the relevant symbols or file locations, and distinguish observed behavior from inference. Do not edit files or run commands with side effects.
- **Compare before choosing.** If the user wants a decision before implementation, ask for two simple options, the main trade-off, and a recommendation. Make the decision the stop point; do not authorize a patch.
- **Diagnose before changing.** For a diagnosis-only request, ask for the observed symptom, evidence for the likely cause, uncertainty, and the smallest proposed next step. Do not silently turn the diagnosis into implementation.
- **Review safely.** Report security findings defensively, with location, impact, and remediation; redact secrets and do not request exploits. For suspected dead code, check imports, runtime registration and configuration, label weak evidence, and list candidates before proposing deletion.

Inspired by [@ldt0545’s workflow examples](https://x.com/ldt0545/status/2133227456018649188).
