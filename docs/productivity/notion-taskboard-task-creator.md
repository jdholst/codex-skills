Quickstart:

```bash
npx skills add mattpocock/skills --skill=notion-taskboard-task-creator
```

```bash
npx skills update notion-taskboard-task-creator
```

[Source](https://github.com/mattpocock/skills/tree/main/skills/productivity/notion/notion-taskboard-task-creator)

## What it does

`notion-taskboard-task-creator` preserves the former command for creating rich Notion cards.

It is a **compatibility alias**. [to-tickets](https://aihero.dev/skills-to-tickets) owns tracer-bullet decomposition, and [notion-tracker](https://aihero.dev/skills-notion-tracker) owns schema, deduplication, and writes.

## When to reach for it

You invoke this by typing `/notion-taskboard-task-creator` — the agent won't reach for this compatibility alias on its own.

Reach for it for existing prompts that name the old skill. For multi-card feature decomposition, invoke [to-tickets](https://aihero.dev/skills-to-tickets).

## Prerequisites

The Notion connector and project hierarchy must be configured through [setup-matt-pocock-skills](https://aihero.dev/skills-setup-matt-pocock-skills).

## Relations after cards

All cards are created before their `Blocked by` and `Blocks` relations are wired. That second pass makes the frontier queryable instead of hiding it in prose.

## Where it fits

This compatibility entry point flows into [to-tickets](https://aihero.dev/skills-to-tickets), with [notion-tracker](https://aihero.dev/skills-notion-tracker) as the write boundary. For the whole map, see [ask-matt](https://aihero.dev/skills-ask-matt).
