Quickstart:

```bash
npx skills add mattpocock/skills --skill=notion-tracker
```

```bash
npx skills update notion-tracker
```

[Source](https://github.com/mattpocock/skills/tree/main/skills/engineering/notion-tracker)

## What it does

`notion-tracker` is the single Notion boundary for project discovery, board provisioning, cards, dependency relations, status transitions, QA evidence, wayfinder maps, and GitHub backlinks.

Notion is the source of truth. Other skills ask this skill to perform tracker operations; they do not carry their own schema or lifecycle rules.

## When to reach for it

Type `/notion-tracker`, or the agent reaches for it automatically whenever a configured workflow needs to read or mutate Notion.

Reach for it directly for tracker administration, migration, evidence updates, or one already-shaped card. For feature decomposition, use [to-tickets](https://aihero.dev/skills-to-tickets), which invokes the tracker with more planning context.

## Prerequisites

The Notion connector must be available and [setup-matt-pocock-skills](https://aihero.dev/skills-setup-matt-pocock-skills) must have written the project hierarchy and property mapping under `docs/agents/`.

This fork includes a Sparkline discovery profile for Project, Milestones, Research Notes, Taskboards, Project Work, and the current active milestone. The skill still fetches those seeds live before writing.

## One contract, many callers

The leading idea is the **tracker boundary**. `to-spec`, `to-tickets`, `implement`, `triage`, `wayfinder`, `code-review`, and `milestone-closeout` share one normalized contract instead of gradually drifting into separate interpretations of the same board.

The boundary also owns the **frontier**: a card is takeable only when its relation-based blockers are complete and it is not already claimed. `Dependencies` remains readable compatibility text; `Blocked by` and `Blocks` are the graph.

## It's working if

- Every write is preceded by live discovery and followed by verification.
- Implementation stops at `In QA` until explicit human approval is recorded.
- Triage state and work status can change independently.
- GitHub backlinks are present without creating GitHub Issues.

## Where it fits

`notion-tracker` is a model-invoked shared boundary beneath the main chain. [to-tickets](https://aihero.dev/skills-to-tickets) gives it tracer-bullet cards, while [implement](https://aihero.dev/skills-implement) gives it lifecycle and evidence transitions. For the whole flow, see [ask-matt](https://aihero.dev/skills-ask-matt).
