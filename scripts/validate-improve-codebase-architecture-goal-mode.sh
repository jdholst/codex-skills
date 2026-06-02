#!/usr/bin/env bash
set -euo pipefail

REPO="$(cd "$(dirname "$0")/.." && pwd)"
SKILL="$REPO/skills/engineering/improve-codebase-architecture/SKILL.md"
BRIEF="$REPO/skills/engineering/improve-codebase-architecture/GOAL-MODE-BRIEF.md"

fail() {
  echo "error: $*" >&2
  exit 1
}

contains() {
  local file="$1"
  local text="$2"

  grep -Fq "$text" "$file" || fail "$file missing required text: $text"
}

[ -f "$BRIEF" ] || fail "missing Goal Mode Brief addendum: $BRIEF"

contains "$SKILL" "[GOAL-MODE-BRIEF.md](GOAL-MODE-BRIEF.md)"
contains "$SKILL" "Required report section"
contains "$SKILL" "Do not write or open the report until this section is present"

contains "$BRIEF" "Goal Mode Brief"
contains "$BRIEF" "not optional"
contains "$BRIEF" "loud, bordered report section"
contains "$BRIEF" "<section id=\"goal-mode-brief\""
contains "$BRIEF" "border"
contains "$BRIEF" "generated from the actual opportunities in the report"
contains "$BRIEF" "preserve the exact ordering"
contains "$BRIEF" "Strong"
contains "$BRIEF" "Worth exploring"
contains "$BRIEF" "Speculative"
contains "$BRIEF" "AGENTS.md"
contains "$BRIEF" "TDD"
contains "$BRIEF" "add/update focused tests first"
contains "$BRIEF" "Do not implement Worth exploring opportunities"
contains "$BRIEF" "Do not explore, plan, or implement Speculative opportunities"
contains "$BRIEF" "docs/architecture/problems/"
contains "$BRIEF" "Do not propose exact TypeScript interfaces"
