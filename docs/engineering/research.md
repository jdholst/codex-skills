Quickstart:

```bash
npx skills add mattpocock/skills --skill=research
```

```bash
npx skills update research
```

[Source](https://github.com/mattpocock/skills/tree/main/skills/engineering/research)

## What it does

`research` answers a question by reading the sources that own the answer and leaving cited, durable evidence behind. It works only from **primary sources** — official docs, source code, specs, first-party APIs — never a secondary write-up of them, so what it saves is traceable back to something authoritative rather than a summary of a summary.

## When to reach for it

Type `/research`, or the agent reaches for it automatically when a task turns into reading legwork.

Reach for it when the next step is *finding something out* — how an API behaves, what a spec actually says, whether a claim holds — and you'd rather not stall your own thread doing the reading. For sharpening a plan by interview instead of by reading, use [grilling](https://aihero.dev/skills-grilling); for exploring what to build with throwaway code, use [prototype](https://aihero.dev/skills-prototype).

## Prerequisites

Task-local research needs only a repository with a `docs/research/` destination. The durable cross-feature route additionally needs the Notion connector and Research Notes destination configured by [setup-matt-pocock-skills](https://aihero.dev/skills-setup-matt-pocock-skills).

## Delegated legwork

The defining move is **research routing**. Task-local findings become dated files under `docs/research/`. Durable cross-feature findings live under Notion Research Notes, with Notion authoritative and a versioned repository mirror carrying the canonical Notion URL and synchronization timestamp.

## Where it fits

A reach-for-it-anytime standalone that feeds the thinking skills: its evidence is something to grill, plan, or design against, so it sits upstream of work like [grilling](https://aihero.dev/skills-grilling) and [to-spec](https://aihero.dev/skills-to-spec) rather than in the build chain. [notion-tracker](https://aihero.dev/skills-notion-tracker) owns durable publication. For the whole map, see [ask-matt](https://aihero.dev/skills-ask-matt).
