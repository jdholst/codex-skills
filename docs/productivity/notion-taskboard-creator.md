Quickstart:

```bash
npx skills add mattpocock/skills --skill=notion-taskboard-creator
```

```bash
npx skills update notion-taskboard-creator
```

[Source](https://github.com/mattpocock/skills/tree/main/skills/productivity/notion/notion-taskboard-creator)

## What it does

`notion-taskboard-creator` preserves the former command for creating an implementation board.

It is a **compatibility alias**. Planned work routes through [to-tickets](https://aihero.dev/skills-to-tickets), while [notion-tracker](https://aihero.dev/skills-notion-tracker) owns the normalized schema and board operations.

## When to reach for it

You invoke this by typing `/notion-taskboard-creator` — the agent won't reach for this compatibility alias on its own.

Reach for it when migrating an old taskboard workflow. For a new feature plan, use [to-tickets](https://aihero.dev/skills-to-tickets).

## Prerequisites

The Notion connector and project hierarchy must be configured through [setup-matt-pocock-skills](https://aihero.dev/skills-setup-matt-pocock-skills).

## Hybrid routing

Single-session work uses the shared Project Work board. Multi-session work receives a dedicated milestone board. Sprints remain informal groupings, not another board.

## Where it fits

This compatibility entry point flows into [to-tickets](https://aihero.dev/skills-to-tickets) and [notion-tracker](https://aihero.dev/skills-notion-tracker). For the whole map, see [ask-matt](https://aihero.dev/skills-ask-matt).
