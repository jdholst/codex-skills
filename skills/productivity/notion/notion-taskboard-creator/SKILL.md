---
name: notion-taskboard-creator
description: Compatibility alias for provisioning a normalized Notion implementation board. Use when the user invokes the former taskboard creator.
disable-model-invocation: true
---

# Notion Taskboard Creator

## Compatibility alias

Delegate planned feature work to `$to-tickets`, which uses `$notion-tracker` to create or reuse the correct board.

- Preserve any requested project, milestone, or source-board context.
- Use the shared `Project Work` board for single-session work.
- Use a dedicated milestone board for multi-session work.
- Provision the normalized schema and status-grouped view before creating cards.
- Do not create a separate sprint board.

For a schema-only repair with no tickets, invoke `$notion-tracker` directly. This alias does not retain its own schema logic.
