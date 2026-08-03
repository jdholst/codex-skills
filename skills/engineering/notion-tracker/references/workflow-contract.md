# Notion Workflow Contract

Use this reference when provisioning or operating the configured Notion tracker.

## Project topology

`docs/agents/issue-tracker.md` records stable URLs or IDs for:

- Project page
- Milestones page
- Research Notes page
- Taskboards page
- Project Work database and data source
- Current active milestone page, database, and data source when one exists

Fetch configuration targets before using them. If a URL moved, update the repository configuration only after verifying the replacement.

## Routing

| Work shape | Notion artifact | Git shape |
| --- | --- | --- |
| Single-session feature | One rich card on Project Work | One branch and draft pull request |
| Multi-session feature | Milestone page plus dedicated taskboard | One milestone branch and draft pull request; task-level commits |
| Foggy multi-session effort | Wayfinder page plus decision-ticket database | Planning only until handed to `to-spec` |
| Incoming request | Project Work or configured intake surface | No branch until `ready-for-agent` |

A sprint is only a human grouping of one or two milestones.

## Normalized implementation board

Use the live board's exact property names when adapting an existing schema. New boards have:

| Property | Type | Contract |
| --- | --- | --- |
| `Task` | Title | Concise verb-led outcome |
| `Status` | Select/status | `Completed`, `In QA`, `In Progress`, `Not Started` |
| `Milestone` | Select or text | Dedicated milestone name; optional on Project Work |
| `Phase` | Select | Project-specific implementation area |
| `Priority` | Select | `High`, `Medium`, `Low` |
| `Type` | Select | `Implementation`, `Validation`, `Planning` |
| `Acceptance Criteria` | Text | One-sentence outcome summary |
| `Dependencies` | Text | Readable summary derived from `Blocked by` |
| `Blocked by` | Self relation | Canonical incoming blocking edges |
| `Blocks` | Dual self relation | Canonical outgoing blocking edges |
| `Triage State` | Select | `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix` |
| `Category` | Select | `bug`, `enhancement` |
| `Owner` | People | Claim holder |
| `Branch` | Text | Git branch |
| `Pull Request` | URL | GitHub pull request |

Relations are authoritative. `Dependencies` remains for scanability and boards created before relation support.

## Implementation lifecycle

`Not Started → In Progress → In QA → Completed`

- `Not Started`: shaped and agent-ready, but unclaimed.
- `In Progress`: claimed and actively being implemented or fixed.
- `In QA`: implementation, automated verification, and code review are recorded; waiting for human QA.
- `Completed`: the human explicitly accepted QA on the branch. The milestone pull request may still await merge.

Do not skip `In QA`. Do not equate automated success with human acceptance.

## Triage lifecycle

Triage and implementation are independent dimensions:

- `needs-triage`: maintainer decision needed.
- `needs-info`: reporter response needed.
- `ready-for-agent`: fully shaped for autonomous implementation.
- `ready-for-human`: requires human judgment or access.
- `wontfix`: rejected or intentionally not actioned.

Planned tickets created by `to-tickets` use `ready-for-agent`; they do not enter `needs-triage`.

## Card body

```markdown
# Context

Why this task exists and what user or system outcome it enables.

# Acceptance Criteria

- Observable outcome.
- Observable outcome.

# Out Of Scope

- Explicit boundary.

# Suggested Approach

Durable design guidance without brittle file-by-file instructions.

# QA Guide

## Automated Checks

- [ ] Focused behavior check.
- [ ] Required broad checks.

## Manual QA

- [ ] Human-runnable behavior and expected result.

## Regression Checks

- [ ] Existing behavior that must remain intact.

## Known Caveats

Known limitation, or `None known`.

# Goal Mode Brief

Include this only for a genuinely complex card selected for Pursue mode.

# Implementation Evidence

Append dated evidence during implementation; never pre-check it.
```

## Checklist ownership and handoff

Checklist boxes are execution records, not decoration. The implementer checks every completed item after re-reading the card before handoff:

- Check `Automated Checks` after running each command and record its outcome in dated `Implementation Evidence`.
- Check an `Acceptance Criteria` item when objective implementation evidence demonstrates it. Keep the card in `In QA`; this does not equal human approval.
- Check a `Regression Checks` item only when its automated or reproducible verification was performed. Leave manual regression scenarios for the human.
- Leave `Manual QA` and any other human-only item unchecked until a human performs it and reports explicit approval.
- Leave incomplete or failed items unchecked and record the gap or failure. Never check a box merely because the code was changed or a related test passed.

## Blocking and frontier

Create every card first. In a second pass:

1. Resolve each blocker title to one card on the same board.
2. Add the blocker URLs to `Blocked by`.
3. Fetch the graph and inspect the dual `Blocks` relation.
4. If the connector did not populate the inverse values, write the exact dependent URLs to `Blocks`.
5. Rewrite `Dependencies` as the linked titles in a readable list.
6. Fetch the card and confirm both relation directions.

The frontier is unowned, `Not Started`, `ready-for-agent` work whose blockers are all `Completed`.

## Pull requests

- Open a draft pull request when the first implementation change is pushed.
- Keep it draft while any required card is not `Completed`.
- Dedicated milestone pull requests list every task card.
- Project Work pull requests link their one card.
- `milestone-closeout` marks a pull request ready only after its audit and explicit human approval.

## Research

### Task-local

Create `docs/research/YYYY-MM-DD-<slug>.md`. Cite primary sources. Link it from the task card when it affects implementation.

### Durable

Create or update a page under Research Notes and mirror it to `docs/research/YYYY-MM-DD-<slug>.md`.

The mirror begins with:

```markdown
Canonical Notion page: <url>
Last synced from Notion: <ISO-8601 timestamp>
```

This is a Notion-authoritative mirror. Fetch Notion before refreshing it.

## Backward compatibility

For a legacy board without relation or triage properties:

- Read `Dependencies` as a fallback.
- Do not change existing statuses or body content during schema migration.
- Add missing normalized properties.
- Backfill only exact, unique dependency-title matches.
- Surface unresolved matches for human review.
