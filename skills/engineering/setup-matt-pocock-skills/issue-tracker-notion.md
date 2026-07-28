# Issue tracker: Notion

Notion is authoritative for specs, milestones, boards, tickets, QA evidence, and completion state. GitHub is used for branches, commits, CI, and pull requests; do not mirror Notion cards into GitHub issues.

Use the `$notion-tracker` skill for every tracker mutation.

## Project topology

- **Project page:** `<Notion page URL>`
- **Milestones page:** `<Notion page URL>`
- **Research Notes page:** `<Notion page URL>`
- **Taskboards page:** `<Notion page URL>`
- **Project Work database:** `<Notion database URL>`
- **Project Work data source:** `<collection:// URL>`
- **Active milestone page:** `<Notion page URL or None>`
- **Active milestone database:** `<Notion database URL or None>`
- **Active milestone data source:** `<collection:// URL or None>`

Fetch each target before use. Update this file only after verifying a moved or replaced target.

## Routing

- Single-session feature or maintenance task → one rich card on Project Work.
- Multi-session feature → milestone page under Milestones plus a dedicated board under Taskboards.
- Large, foggy effort → Notion wayfinder map and decision-ticket database, then `to-spec`.
- Sprint → informal grouping of one or two milestones; no tracker property.

## Board property mapping

Record the exact live names after fetching the data source:

- Title: `Task`
- Work status: `Status`
- Milestone: `Milestone`
- Phase/area: `Phase`
- Priority: `Priority`
- Type: `Type`
- Acceptance summary: `Acceptance Criteria`
- Readable dependency summary: `Dependencies`
- Canonical blockers: `Blocked by`
- Canonical dependents: `Blocks`
- Triage: `Triage State`
- Category: `Category`
- Claim holder: `Owner`
- Git branch: `Branch`
- Pull request: `Pull Request`

Work status is `Not Started → In Progress → In QA → Completed`. Only explicit human QA approval permits `Completed`.

## Tracker operations

### Publish a spec

- Single-session: create or update a Project Work card containing the compact spec, acceptance criteria, scope, and QA guide.
- Multi-session: create or update a milestone page; do not create an implementation card for the whole milestone.

### Publish tickets

Create all approved tracer-bullet cards first. Set `Not Started`, `ready-for-agent`, and one category. Wire `Blocked by` relations in a second pass, verify the inverse `Blocks` values and write them explicitly if the connector did not, then synchronize the `Dependencies` summary.

### Fetch the frontier

List cards that are `Not Started`, `ready-for-agent`, unowned, and whose linked blockers are all `Completed`.

### Implement a ticket

Claim it with `Owner`, set `In Progress`, record the branch, and link the draft pull request at the first implementation write. Append implementation and automated evidence, then set `In QA`. On human rejection, return it to `In Progress`; on explicit human approval, set `Completed`.

### Triage

Keep `Triage State` and `Category` separate from `Status`. Planned tickets bypass triage and start `ready-for-agent`.

### Wayfinding

Create a map page plus a child decision-ticket database. Use ownership for claims, relations for blocking, and resolution content on the decision ticket. Hand the completed map to `to-spec`.

### Pull requests

Dedicated milestone work uses one draft pull request with task-level commits. Project Work uses one branch and pull request per card. Link every affected Notion card from the pull-request description and record the pull-request URL on each card.

## Migration rule

Do not normalize completed historical boards. For the current active board, add missing properties and backfill only exact, unique dependency-title matches. Preserve all existing statuses and page content.
