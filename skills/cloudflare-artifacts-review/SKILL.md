---
name: cloudflare-artifacts-review
description: Design or review a bounded Cloudflare Artifacts pilot for agent-generated Git diffs. Use when deciding whether to complement a primary Git forge with temporary artifact repositories. Do not deploy or transfer repositories.
---

# Cloudflare Artifacts Review

Start with one synthetic repository and a single review task. Identify the source SHA, expected head and retention period. Keep Gitea (or the existing forge) authoritative; avoid bidirectional sync. Do not copy real code or history, provision resources, or touch DNS without a separate explicit request.

1. Compare with the forge's existing draft-PR flow. Choose Artifacts only if isolated review or the embedded UI solves a concrete problem. Check current limits and runtime prerequisites in the vendor docs instead of assuming free-tier quotas.
2. Sketch the boundary: producer can write only its disposable repository; reviewers use a read-only server-side SDK handler with authentication and repository-level authorization. Keep tokens and bindings off the client. A broad namespace binding without an authorization check is not sufficient. Account for direct origin access as well as the friendly UI.
3. Pilot acceptance: an authorized reviewer can inspect the tree, commits and diff; an unauthenticated user and a user authorized only for another repository cannot read them; write and token routes are rejected. Compare the preview head to the expected SHA. No automatic upstream push, PR creation or merge.
4. Promotion, if separately authorized: recheck the upstream base, scan the diff for secrets, run the primary forge's tests and submit only the approved commits for human review. Document expiry and teardown; report what was exercised versus only designed.

References: [SDK guide](https://developers.cloudflare.com/artifacts/guides/artifacts-sdk/) and [launch post](https://x.com/zebassembly/status/2133580305353105653).
