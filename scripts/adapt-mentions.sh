#!/usr/bin/env bash
# Point mentions of skills that are not in this collection at the ones that are.
# The synchronisation overwrites the upstream skills, so it runs this script
# afterwards. Safe to run again: a mention already adapted is left alone.
#
# Usage: scripts/adapt-mentions.sh
set -euo pipefail

cd "$(cd "$(dirname "$0")/.." && pwd)/skills"

# sub <skill> <text to find> <replacement>
sub() {
  local file="$1/SKILL.md"
  [[ -f "$file" ]] || return 0
  sed -i "s|$2|$3|g" "$file"
}

# pick-ui-library became pick-library.
for skill in animate gestures prototype; do
  sub "$skill" 'pick-ui-library' 'pick-library'
done

# emil-design-eng is not kept; better-interface reviews the visual design.
sub break-ui 'emil-design-eng' 'better-interface'

# variant and break are named prototype and break-ui here.
for skill in build-design explain-interface state-machine; do
  sub "$skill" '`variant`' '`prototype`'
  sub "$skill" '`break`' '`break-ui`'
done

# The superpowers skills are not part of this collection.
sub systematic-debugging 'Use the `superpowers:test-driven-development` skill for writing proper failing tests' 'Write a proper failing test first'
sub systematic-debugging 'Use the `superpowers:verification-before-completion` skill before claiming success' 'Run the verification again and read its output before claiming success'

# file-pr writes the description and adds no line about the model or the tool.
for skill in full-send full-stop; do
  file="$skill/SKILL.md"
  [[ -f "$file" ]] || continue
  perl -0pi -e 's/with a short problem\/fix summary, a Verification note\n(\s+)\(`Tests kept: none` is fine\), and your model\/harness blurb\./with a description written by `file-pr` (a Verification\n$1note, `Tests kept: none` is fine)./' "$file"
done
sub sol-loop 'add above the model blurb:' 'add at the end of the description:'
