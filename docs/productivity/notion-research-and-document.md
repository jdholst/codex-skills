Quickstart:

```bash
npx skills add mattpocock/skills --skill=notion-research-and-document
```

```bash
npx skills update notion-research-and-document
```

[Source](https://github.com/mattpocock/skills/tree/main/skills/productivity/notion/notion-research-and-document)

## What it does

`notion-research-and-document` preserves the former invocation for external-source research published in Notion.

It is a **compatibility alias**. The actual research and publication contract lives in [research](https://aihero.dev/skills-research), so the two paths cannot drift.

## When to reach for it

You invoke this by typing `/notion-research-and-document` — the agent won't reach for this compatibility alias on its own.

Reach for it when migrating an existing prompt or habit. For new work, invoke [research](https://aihero.dev/skills-research) directly.

## Prerequisites

The Notion connector and Research Notes destination must be configured through [setup-matt-pocock-skills](https://aihero.dev/skills-setup-matt-pocock-skills).

## Durable research

Publishing to Notion selects the durable cross-feature route: Notion is authoritative, and the repository mirror records the canonical page URL and synchronization timestamp.

## Where it fits

This is a compatibility entry point into [research](https://aihero.dev/skills-research), which delegates its Notion writes to [notion-tracker](https://aihero.dev/skills-notion-tracker). For the whole map, see [ask-matt](https://aihero.dev/skills-ask-matt).
