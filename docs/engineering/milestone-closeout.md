Quickstart:

```bash
npx skills add mattpocock/skills --skill=milestone-closeout
```

```bash
npx skills update milestone-closeout
```

[Source](https://github.com/mattpocock/skills/tree/main/skills/engineering/milestone-closeout)

## What it does

`milestone-closeout` audits a completed milestone, runs final verification and review, scans the changed architecture, and carries the draft pull request through human approval and merge evidence.

It never treats automated green checks as permission to close. Critical correctness risks block closure; useful architecture and polish findings become Notion backlog cards instead of silently expanding the milestone.

## When to reach for it

You invoke this by typing `/milestone-closeout` — the agent won't reach for it on its own.

Reach for it after every required card on a dedicated milestone board has explicit human QA approval and is `Completed`. For one card that still needs implementation or QA, use [implement](https://aihero.dev/skills-implement).

## Prerequisites

The milestone, board, and pull request must be linked through the Notion configuration created by [setup-matt-pocock-skills](https://aihero.dev/skills-setup-matt-pocock-skills). The Notion connector and repository verification commands must be available.

## Closure has two gates

The leading idea is **closeout**, not another implementation pass. Before merge, it proves the milestone acceptance criteria, runs final tests and [code-review](https://aihero.dev/skills-code-review), and performs a targeted architecture scan. It then asks a human before marking the draft pull request ready.

After merge, it verifies the actual merged pull request and commit. Only that evidence permits the milestone to become `Done`.

## It's working if

- Every acceptance criterion traces to completed cards and concrete evidence.
- Architecture findings become follow-up cards, with only critical correctness risks blocking.
- The draft pull request remains draft until explicit human approval.
- The milestone stays open until the merge commit is recorded in Notion.

## Where it fits

`milestone-closeout` is the user-invoked final stage after [implement](https://aihero.dev/skills-implement) and its per-card QA loop. It invokes [code-review](https://aihero.dev/skills-code-review) for the final two-axis check and [notion-tracker](https://aihero.dev/skills-notion-tracker) for follow-ups and evidence. For the whole flow, see [ask-matt](https://aihero.dev/skills-ask-matt).
