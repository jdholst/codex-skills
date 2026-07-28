Quickstart:

```bash
npx skills add mattpocock/skills --skill=implement
```

```bash
npx skills update implement
```

[Source](https://github.com/mattpocock/skills/tree/main/skills/engineering/implement)

## What it does

`implement` claims the next unblocked Notion card, opens or updates the correct draft pull request, drives the change through test-driven development and review, records evidence, and stops at `In QA`.

It does **not** mark automated success as done. The spec is already settled and the seams are already agreed; only explicit human QA approval can move a card from `In QA` to `Completed`.

## When to reach for it

You invoke this by typing `/implement` — the agent won't reach for it on its own.

Reach for it once the work is written down as a Project Work card or split into milestone tickets and you're ready to turn the frontier card into code. If the spec doesn't exist yet, write it first — for that, use [to-spec](https://aihero.dev/skills-to-spec), or [to-tickets](https://aihero.dev/skills-to-tickets) to break a milestone spec into tickets. If you just want to build something test-first without tracked feature workflow, drop to [tdd](https://aihero.dev/skills-tdd) directly.

## Prerequisites

[setup-matt-pocock-skills](https://aihero.dev/skills-setup-matt-pocock-skills) must have configured the tracker and Git boundaries. A Notion-backed project also needs the Notion connector available so the skill can claim the card, record evidence, and hand off to QA.

## Pre-agreed seams

The idea `implement` runs on is the **seam** — the stable interface a feature is tested at, chosen before any code is written. It doesn't invent seams mid-build; it uses the ones already picked (during [to-spec](https://aihero.dev/skills-to-spec)) and writes tests against them via [tdd](https://aihero.dev/skills-tdd). Working at pre-agreed seams is what keeps the implementation honest: the tests target something durable, so the code underneath can move without the tests moving.

Around that core it keeps the loop tight — typecheck often, run single test files as it goes, run the whole suite once at the end — then closes the agent loop with a review pass, evidence on the card and draft PR, and a human QA handoff.

It automatically selects Pursue/Goal mode only when the outcome and stop conditions are clear but reaching them requires several uncertain, dependent implementation moves. Large or unfamiliar cards that still fit one ordinary TDD loop stay in the normal mode.

## Where it fits

`implement` is the repeatable build step near the end of the main chain:

```txt
grill-with-docs → to-spec → to-tickets → implement → human QA → milestone-closeout
```

Reach for it after the work has been specced and sequenced, not before. Its key neighbours are [to-tickets](https://aihero.dev/skills-to-tickets), which produces the relation-backed frontier, and [tdd](https://aihero.dev/skills-tdd), which it drives internally before its [code-review](https://aihero.dev/skills-code-review) and human QA handoff. Dedicated milestones finish with [milestone-closeout](https://aihero.dev/skills-milestone-closeout). When you're unsure which skill or flow fits, [ask-matt](https://aihero.dev/skills-ask-matt) routes you.
