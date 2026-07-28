Quickstart:

```bash
npx skills add mattpocock/skills --skill=notion-task-badges
```

```bash
npx skills update notion-task-badges
```

[Source](https://github.com/mattpocock/skills/tree/main/skills/productivity/notion/notion-task-badges)

## What it does

`notion-task-badges` preserves the former command for rendering Notion task backlinks in a GitHub pull request.

It is a **compatibility alias**. [notion-tracker](https://aihero.dev/skills-notion-tracker) owns task discovery and link state; badge rendering is presentation only.

## When to reach for it

You invoke this by typing `/notion-task-badges` — the agent won't reach for this compatibility alias on its own.

Reach for it when you want the familiar badge output. For tracker updates or PR linking, use [notion-tracker](https://aihero.dev/skills-notion-tracker).

## Prerequisites

The Notion connector and project tracker mapping must be configured through [setup-matt-pocock-skills](https://aihero.dev/skills-setup-matt-pocock-skills).

## Backlinks, not issues

The resulting PR points to authoritative Notion cards. GitHub remains the home of code review and CI, not duplicate issues.

## Where it fits

This is a presentation alias over [notion-tracker](https://aihero.dev/skills-notion-tracker), often used during [implement](https://aihero.dev/skills-implement). For the whole map, see [ask-matt](https://aihero.dev/skills-ask-matt).
