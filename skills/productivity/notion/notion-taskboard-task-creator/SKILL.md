---
name: notion-taskboard-task-creator
description: Compatibility alias for creating rich, dependency-aware Notion work cards on the configured project tracker.
disable-model-invocation: true
---

# Notion Taskboard Task Creator

## Compatibility alias

Delegate planned feature decomposition to `$to-tickets`.

- Pass through the target project or milestone, scope, acceptance criteria, dependencies, and QA expectations.
- Let `$to-tickets` create tracer-bullet cards first, then wire `Blocked by` and `Blocks` relations in a second pass through `$notion-tracker`.
- New planned cards start `Not Started` and `ready-for-agent`.
- Preserve the shared card body contract, including context, acceptance criteria, out of scope, implementation notes, QA guide, and evidence.

For one already-shaped card, `$notion-tracker` may create it directly. For raw incoming work that still needs classification, route to `$triage`. Do not duplicate ticket-writing or schema logic in this alias.
