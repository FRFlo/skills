#!/usr/bin/env bash
# Rebuild patches/file-pr.patch from the upstream file-pr skill and the local
# commit skill, then write the patched result to skills/file-pr/SKILL.md.
#
# Usage: scripts/build-file-pr-patch.sh <upstream file-pr SKILL.md>
set -euo pipefail

upstream=${1:?usage: $0 <upstream file-pr SKILL.md>}
root=$(cd "$(dirname "$0")/.." && pwd)
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT

mkdir -p "$tmp/a/skills/file-pr" "$tmp/b/skills/file-pr"
cp "$upstream" "$tmp/a/skills/file-pr/SKILL.md"

{
  cat "$upstream"
  printf '\n## Commits\n\nBefore filing, make sure the branch'"'"'s commits follow the rules below.\n'
  # Commit skill body: drop frontmatter and H1, demote headings one level
  # (fenced code blocks are left untouched).
  awk '
    /^---$/ && !body { fm++; if (fm == 2) body = 1; next }
    !body { next }
    /^```/ { fence = !fence }
    !fence && /^# / { next }
    !fence && /^#/ { print "#" $0; next }
    { print }
  ' "$root/skills/commit/SKILL.md" | cat -s
} > "$tmp/b/skills/file-pr/SKILL.md"

cd "$tmp"
git diff --no-index --no-prefix a b > "$root/patches/file-pr.patch" || test $? -eq 1
cp b/skills/file-pr/SKILL.md "$root/skills/file-pr/SKILL.md"
