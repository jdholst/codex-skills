---
name: notion-tracker
description: Operate a project workflow whose specs, milestones, taskboards, tickets, QA evidence, and completion state live in Notion while GitHub is used for branches and pull requests. Use when another engineering skill needs to discover or provision a Notion board, create or update a task, wire blocking relations, find the work frontier, record implementation or QA evidence, manage triage state, link a pull request, or build a wayfinder map.
---

# Notion Tracker

Notion is the source of truth for project work. Act as the tracker adapter beneath `to-spec`, `to-tickets`, `triage`, `wayfinder`, `implement`, `code-review`, `research`, and `milestone-closeout`; do not replace their engineering discipline.

Read [references/workflow-contract.md](references/workflow-contract.md) before the first write in a session.

When the configured project is Sparkline, also read [references/sparkline-profile.md](references/sparkline-profile.md). Treat its URLs as discovery seeds, then fetch them live before every write.

## Preconditions

1. Read `docs/agents/issue-tracker.md`. Run `/setup-matt-pocock-skills` if it is missing or does not identify the Notion project topology.
2. Confirm the Notion app is connected. If it is unavailable, stop before changing tracker state and ask the user to connect it.
3. Fetch the target page, database, and data source before writing. Use the live schema and exact property names.
4. Search for the intended title and close synonyms before creating a page. Update an unambiguous existing item instead of duplicating it.

Never create project artifacts at the workspace root when the configuration names a project parent.

## Route the work

- **Single-session feature or maintenance task**: create or reuse one card on `Project Work`.
- **Multi-session feature**: create a milestone page under `Milestones`, then a dedicated board under `Taskboards`.
- **Large effort whose path is still unclear**: create a wayfinder map and decision-ticket database, then hand the resolved map to `to-spec`.
- **Sprint**: treat it as a human grouping of one or two milestones. Do not add sprint state or properties.

## Provision a board

Clone the nearest live project board when possible. For a new normalized board:

1. Create it under the configured `Taskboards` page.
2. Create the properties in the contract, including the `Blocked by` self-relation and its dual `Blocks` relation. With the connector DDL, one `DUAL 'Blocks'` declaration creates both properties; do not issue a second `ADD COLUMN` for `Blocks`.
3. Preserve `Dependencies` as a readable summary; relations are canonical.
4. Create a table view and `Kanban by Status`, grouped by `Status`.
5. Fetch the database again and verify its parent, data source, property options, relation targets, and views.

When migrating an existing board, add missing properties without renaming or deleting existing ones. Backfill relations only when every dependency title resolves uniquely. Report ambiguous or missing titles instead of guessing. After writing `Blocked by`, verify whether the connector populated `Blocks`; if it did not, write the inverse URLs explicitly and verify both sides.

## Create specs and tickets

For a single-session feature, put the compact spec and task contract on one `Project Work` card. For multi-session work, put the spec on the milestone page and create tracer-bullet cards on its dedicated board.

Every generated ticket:

- starts with `Status = Not Started` and `Triage State = ready-for-agent`;
- has one category, normally `enhancement` for planned work;
- contains observable acceptance criteria, scope boundaries, a QA Guide, and the originating spec or milestone link;
- uses the configured `Phase`, `Milestone`, `Priority`, and `Type` options exactly;
- receives blocking relations in a second pass after every ticket has a Notion URL;
- keeps `Dependencies` synchronized to the linked blocker titles.

Use the card body shape in the workflow contract. Do not put detailed implementation plans or brittle file lists into property fields.

### Checklist ownership

Treat every checklist item in `Acceptance Criteria`, `Automated Checks`, `Manual QA`, and `Regression Checks` as a real work item. Do not leave completed agent work represented only in prose:

- The implementer checks each automated check immediately after running it and records the command and outcome in `Implementation Evidence`.
- The implementer checks an acceptance-criteria item when the implementation provides objective evidence for it. This is implementation evidence, not human acceptance.
- The implementer checks a regression item when the relevant automated or otherwise reproducible verification was actually performed. Label manual regression steps for the human and leave those unchecked.
- Manual QA items remain unchecked until a human performs the scenario and explicitly reports the result. An agent must not check a human-only item based on code inspection, passing tests, or silence.
- Leave any unperformed or failed item unchecked and record the reason or failure in dated evidence. Re-read the card before moving it to `In QA` to ensure the boxes and evidence match the work actually performed.

## Work the frontier

The frontier is every card that:

- is `Not Started`;
- is `ready-for-agent`;
- has no owner;
- has no `Blocked by` card whose status is not `Completed`.

Fetch relation targets and their live statuses before declaring a card unblocked. Claim a card by setting `Owner` before implementation begins.

## Manage the lifecycle

Apply these transitions:

1. **Claim**: set `Owner`, `Status = In Progress`, and the branch name.
2. **First implementation write**: create or locate the draft pull request and set `Pull Request`.
3. **Implementation ready for review**: append dated implementation and automated-verification evidence, then set `Status = In QA`.
4. **QA rejected**: append the observed failure and return the card to `In Progress`.
5. **QA accepted**: after explicit human QA approval, append approval evidence and set `Status = Completed`.

### Human approval gate

Never infer approval from passing tests, code review, silence, or a request to continue. Only a clear human statement accepting the task's QA may move `In QA` to `Completed`.

## Keep triage separate

Use `Triage State` and `Category` for incoming requests. Do not overload the four-column work `Status`.

- Raw request: `needs-triage`
- Waiting for the reporter: `needs-info`
- Agent-ready: `ready-for-agent` plus `Status = Not Started`
- Human-only: `ready-for-human`
- Rejected: `wontfix`

Keep exactly one triage state and one category. A generated `to-tickets` card bypasses triage and starts `ready-for-agent`.

## Record evidence and GitHub links

Append dated sections; do not rewrite earlier evidence. Record commands and outcomes precisely, distinguish automated checks from manual QA, and never mark an unchecked step complete.

GitHub stores code and pull requests, not duplicate issues:

- Dedicated milestone: one branch and draft pull request, with task-level commits.
- Project Work card: one branch and pull request for that card.
- Add linked Notion task badges or links to the pull-request description.
- Put the branch and pull-request URL on every affected card.

## Wayfinder operations

Create the map as a Notion page under the configured milestone area and a child decision-ticket database. Use ticket types `research`, `prototype`, `grilling`, and `task`; use an `Owner` claim, blocking relations, and `Open`, `Claimed`, `Resolved`, or `Out of scope` state.

Record each resolution on its ticket, then add only a linked one-line gist to the map. When the map is clear, pass it to `to-spec`; do not turn decision tickets into implementation cards.

## Research operations

- Task-local research: write a dated, cited file under `docs/research/`.
- Durable cross-feature research: create or update the configured Notion Research Notes page and maintain a repository mirror under `docs/research/`.
- Treat the durable Notion page as authoritative. Put `Canonical Notion page` and `Last synced from Notion` near the top of the mirror.

Read the Notion page before refreshing its mirror. Never overwrite newer Notion content from a stale repository copy.

## Verify every mutation

Fetch the changed page or data source after every create, schema change, relation backfill, or lifecycle transition. Confirm the parent, properties, content section, relation URLs, and status. Report partial success explicitly.
