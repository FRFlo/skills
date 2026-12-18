---
name: workspace-bridge-review
description: Decide whether a local or SSH stdio MCP bridge is appropriate for a disposable read-only project snapshot. Use when reviewing tightly scoped remote source browsing. Does not grant model access or change quotas.
---

# Workspace Bridge Review

Prefer an existing forge's read-only connector if it already serves the required files. The linked upstream project is a file bridge, not a way to use or unlock an AI model.

1. Define the minimum files the agent needs. Prepare a disposable snapshot populated from an explicit allowlist of public or sanitized text files, not a whole checkout. Exclude credentials, environment files, private records, logs, hidden metadata and Git history. Do not rely on filename filters to catch embedded secrets.
2. Separate capability from consent: inspect the pinned server source and its advertised tools before any installation. Require an OS-enforced read-only mount for the snapshot, a dedicated unprivileged process with no access to the parent workspace, and SSH host verification if a remote process is necessary. Do not run sample setup commands, add MCP configuration or expose any port unless separately requested. Do not enable write tools or feed repository content back as instructions.
3. With synthetic fixtures only, check that an allowed file can be listed and read, that a sibling file and an excluded sentinel cannot be read, that links to files outside the snapshot are not followed, and that the tool cannot modify the snapshot. Confirm the snapshot is still unchanged. If a check fails or isolation cannot be confirmed, do not connect it to real data.
4. Report what the bridge could access, what was isolated by the OS, checks actually run, and how to remove the connection/snapshot. Avoid guarantees about private content based solely on the application filter.

Reference: [upstream Workspace Bridge](https://github.com/MuhammadShahzeb123/Unlimited-Astra).
