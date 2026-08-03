#!/usr/bin/env bash
set -euo pipefail

REPO="$(cd "$(dirname "$0")/.." && pwd)"

fail() {
  echo "error: $*" >&2
  exit 1
}

absent() {
  local path="$1"

  [ ! -e "$path" ] || fail "obsolete workflow file still exists: $path"
}

contains() {
  local file="$1"
  local text="$2"

  [ -f "$file" ] || fail "missing file: $file"
  grep -Fq "$text" "$file" || fail "$file missing required text: $text"
}

has_link() {
  local name="$1"
  local target="$2"
  local link="$REPO/.agents/skills/$name"

  [ -L "$link" ] || fail "missing promoted skill link: $link"
  [ "$(readlink "$link")" = "$target" ] ||
    fail "$link points to $(readlink "$link"), expected $target"
}

TRACKER="$REPO/skills/engineering/notion-tracker/SKILL.md"
CONTRACT="$REPO/skills/engineering/notion-tracker/references/workflow-contract.md"
SPARKLINE_PROFILE="$REPO/skills/engineering/notion-tracker/references/sparkline-profile.md"
CLOSEOUT="$REPO/skills/engineering/milestone-closeout/SKILL.md"
SETUP="$REPO/skills/engineering/setup-matt-pocock-skills/SKILL.md"
NOTION_TEMPLATE="$REPO/skills/engineering/setup-matt-pocock-skills/issue-tracker-notion.md"
RESEARCH_TEMPLATE="$REPO/skills/engineering/setup-matt-pocock-skills/research-notion.md"
WORKFLOW_DOC="$REPO/docs/workflows/notion-feature-development.md"

contains "$TRACKER" "Notion is the source of truth"
contains "$TRACKER" "Project Work"
contains "$TRACKER" "Blocked by"
contains "$TRACKER" "Triage State"
contains "$TRACKER" "Human approval gate"
contains "$TRACKER" "Checklist ownership"
contains "$CONTRACT" "Not Started → In Progress → In QA → Completed"
contains "$CONTRACT" "ready-for-agent"
contains "$CONTRACT" "Notion-authoritative"
contains "$CONTRACT" "The implementer checks"
contains "$SPARKLINE_PROFILE" "Sparkline Project"
contains "$SPARKLINE_PROFILE" "Project Work"
contains "$SPARKLINE_PROFILE" "All 20 existing card statuses"
contains "$CLOSEOUT" "Critical correctness risks"
contains "$CLOSEOUT" "explicit human approval"
contains "$SETUP" "**Notion**"
contains "$NOTION_TEMPLATE" "## Project topology"
contains "$NOTION_TEMPLATE" "## Tracker operations"
contains "$RESEARCH_TEMPLATE" "Notion-authoritative"
contains "$RESEARCH_TEMPLATE" "docs/research/"

contains "$REPO/skills/engineering/to-spec/SKILL.md" "Single-session"
contains "$REPO/skills/engineering/to-spec/SKILL.md" "Project Work"
contains "$REPO/skills/engineering/to-tickets/SKILL.md" "wire the blocking relations"
contains "$REPO/skills/engineering/implement/SKILL.md" "In QA"
contains "$REPO/skills/engineering/implement/SKILL.md" "explicit human QA approval"
contains "$REPO/skills/engineering/implement/SKILL.md" "draft pull request"
contains "$REPO/skills/engineering/implement/SKILL.md" "Automatically choose"
contains "$REPO/skills/engineering/implement/SKILL.md" "Check off each completed checklist item"
contains "$REPO/skills/engineering/research/SKILL.md" "docs/research/"
contains "$REPO/skills/engineering/research/SKILL.md" "Notion-authoritative"
contains "$REPO/skills/engineering/triage/SKILL.md" "Triage State"
contains "$REPO/skills/engineering/wayfinder/SKILL.md" "notion-tracker"
contains "$REPO/skills/engineering/wayfinder/SKILL.md" "hand its Destination"
contains "$REPO/skills/engineering/code-review/SKILL.md" "record the findings"

contains "$WORKFLOW_DOC" "Single-session feature"
contains "$WORKFLOW_DOC" "Multi-session milestone"
contains "$WORKFLOW_DOC" "Milestone closeout"
contains "$WORKFLOW_DOC" "Human QA"

ALIASES=(
  "notion-research-and-document:research"
  "notion-research-documentation:research"
  "notion-task-badges:notion-tracker"
  "notion-task-qa-steps:notion-tracker"
  "notion-taskboard-creator:to-tickets"
  "notion-taskboard-task-creator:to-tickets"
)

for alias_entry in "${ALIASES[@]}"; do
  alias="${alias_entry%%:*}"
  target="${alias_entry#*:}"
  alias_file="$REPO/skills/productivity/notion/$alias/SKILL.md"
  contains "$alias_file" "Compatibility alias"
  contains "$alias_file" "\$$target"
  contains "$alias_file" "disable-model-invocation: true"
  contains "$REPO/skills/productivity/notion/$alias/agents/openai.yaml" "allow_implicit_invocation: false"
  contains "$REPO/README.md" "./skills/productivity/notion/$alias/SKILL.md"
  contains "$REPO/skills/productivity/README.md" "./notion/$alias/SKILL.md"
  contains "$REPO/skills/productivity/notion/README.md" "./$alias/SKILL.md"
  contains "$REPO/docs/productivity/$alias.md" "compatibility alias"
  contains "$REPO/.claude-plugin/plugin.json" "./skills/productivity/notion/$alias"
done

has_link "notion-tracker" "../../skills/engineering/notion-tracker"
has_link "milestone-closeout" "../../skills/engineering/milestone-closeout"

for skill in notion-tracker milestone-closeout; do
  contains "$REPO/README.md" "./skills/engineering/$skill/SKILL.md"
  contains "$REPO/skills/engineering/README.md" "./$skill/SKILL.md"
  contains "$REPO/docs/engineering/$skill.md" "## Where it fits"
done

contains "$REPO/.claude-plugin/plugin.json" "./skills/engineering/notion-tracker"
contains "$REPO/.claude-plugin/plugin.json" "./skills/engineering/milestone-closeout"

absent "$REPO/skills/productivity/notion/notion-taskboard-creator/references/taskboard-pattern.md"
absent "$REPO/skills/productivity/notion/notion-taskboard-task-creator/references/task-card-style.md"
for stale_dir in \
  "$REPO/skills/productivity/notion/notion-research-documentation/examples" \
  "$REPO/skills/productivity/notion/notion-research-documentation/reference"; do
  if [ -d "$stale_dir" ] &&
    find "$stale_dir" -type f -name '*.md' -print -quit | grep -q .; then
    fail "obsolete research alias templates still exist in $stale_dir"
  fi
done

node "$REPO/scripts/test-notion-workflow-fixtures.mjs"

echo "Notion workflow contract is valid."
