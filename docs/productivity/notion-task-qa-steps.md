Quickstart:

```bash
npx skills add mattpocock/skills --skill=notion-task-qa-steps
```

```bash
npx skills update notion-task-qa-steps
```

[Source](https://github.com/mattpocock/skills/tree/main/skills/productivity/notion/notion-task-qa-steps)

## What it does

`notion-task-qa-steps` preserves the former command for adding a human-runnable QA guide and verification evidence to a card.

It is a **compatibility alias**. [notion-tracker](https://aihero.dev/skills-notion-tracker) owns read-before-write updates and the human approval gate.

## When to reach for it

You invoke this by typing `/notion-task-qa-steps` — the agent won't reach for this compatibility alias on its own.

Reach for it for focused QA authoring. During normal feature work, [implement](https://aihero.dev/skills-implement) records evidence and prepares the QA handoff automatically.

## Prerequisites

The Notion connector and project tracker mapping must be configured through [setup-matt-pocock-skills](https://aihero.dev/skills-setup-matt-pocock-skills).

## Human approval is the gate

Automated evidence can move a card to `In QA`; it cannot move the card to `Completed`. Only explicit human QA approval does that.

## Where it fits

This alias feeds [notion-tracker](https://aihero.dev/skills-notion-tracker) inside the implementation and QA loop. For the whole flow, see [ask-matt](https://aihero.dev/skills-ask-matt).
