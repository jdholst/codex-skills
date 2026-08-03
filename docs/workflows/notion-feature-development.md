# Notion Feature Development

This is the end-to-end feature lifecycle for the personalized Matt Pocock workflow. Notion is authoritative for milestones, taskboards, cards, durable research, QA evidence, and completion state. GitHub owns branches, continuous integration, pull requests, and merge history; GitHub Issues are not used.

Local `CONTEXT.md` and ADRs remain authoritative for domain language and architectural decisions.

## 1. Set up the project

Run `/setup-matt-pocock-skills` once in the implementation repository and choose **Notion**.

The setup resolves and records the project's:

- Project page
- Milestones page
- Research Notes page
- Taskboards page
- Shared Project Work board
- Active milestone and dedicated taskboard, when one exists

It writes the tracker contract to `docs/agents/issue-tracker.md`, research routing to `docs/agents/research.md`, and the normal domain and triage configuration. It reads and verifies existing Notion objects before it creates or changes anything.

## 2. Clarify and research

Start with the feature idea. Use `/research` when facts or prior art are missing:

- Task-local research is a dated file under `docs/research/`.
- Durable cross-feature research is published under Notion Research Notes.
- A durable research mirror remains in the repository with the canonical Notion URL and last synchronization timestamp. Notion is authoritative.

Then run `/grill-with-docs`. This resolves product and implementation decisions, sharpens domain vocabulary, and updates `CONTEXT.md` or ADRs when a durable architectural decision has been made.

## 3. Route the work

`/to-spec` selects one of three paths:

### Single-session feature

Use this path when one fresh implementation context can finish the work.

- Publish one rich card on the shared Project Work board.
- Include the compact spec, acceptance criteria, out-of-scope boundaries, and Human QA guide.
- Start at `Status = Not Started` and `Triage State = ready-for-agent`.
- Use one branch and one draft pull request for the card.

### Multi-session milestone

Use this path when the work needs several fresh implementation contexts.

- Publish the full specification as a milestone page.
- Create or reuse the dedicated milestone taskboard.
- Run `/to-tickets` to create tracer-bullet cards and wire dependency relations.
- Use one branch and one draft pull request for the milestone, with task-level commits.

### Foggy work

Use `/wayfinder` when the destination is known but the route is not yet clear.

- Create a Notion map page and a decision-ticket database.
- Claim tickets with `Owner`; express blockers with `Blocked by` and `Blocks`.
- Resolve decisions until the fog is gone.
- Hand the resolved map to `/to-spec`.

Sprints are informal groupings of one or two milestones. They are not another database property or workflow state.

## 4. Create the board and cards

`/to-tickets` uses `/notion-tracker` to provision the normalized schema when needed, then creates all cards before wiring dependency relations in a second pass.

The dependency graph is canonical in `Blocked by` and `Blocks`. `Dependencies` is a derived readable summary and a compatibility fallback for migrated boards. A card is on the frontier only when it is `Not Started`, `ready-for-agent`, unowned, and every `Blocked by` card is `Completed`.

Each card contains:

- Context and goal
- Observable acceptance criteria
- Out-of-scope boundaries
- Implementation notes
- Automated and Human QA steps
- Evidence and GitHub backlinks

Planned cards begin as `ready-for-agent`. Raw reports go through `/triage`, which changes `Triage State` and `Category` without moving the four-column work `Status`.

## 5. Implement frontier cards

Start a fresh context for each frontier card and run `/implement`.

The implementation loop:

1. Read the card, milestone spec, domain docs, and relevant ADRs.
2. Verify all blockers are complete, then claim it with `Owner`.
3. Move the card to `In Progress`.
4. Create or reuse the correct branch and open or update a draft pull request at the first implementation step.
5. Use `/tdd` at the agreed seams, run focused and repository-level checks, and keep commits scoped to the card.
6. Run `/code-review` against both repository standards and the Notion spec/card.
7. Append commands, results, commit, branch, and pull-request evidence to the card.
8. Update the card checkboxes: check completed automated checks, objectively evidenced acceptance criteria, and regression checks actually performed by the agent; leave Manual QA and human-only regression items unchecked.
9. Move the card to `In QA` and stop.

Pursue mode is selected only for a genuinely complex card whose goal is clear but whose implementation needs autonomous multi-step exploration. Ordinary cards use the standard implementation loop.

## 6. Human QA gate

Automated checks never complete a card.

The human tester follows the card's QA guide on the branch or draft pull request:

- If QA is rejected, record the observed failure, move the card back to `In Progress`, fix it with `/implement`, and return it to `In QA`.
- If QA is approved explicitly, record the approver and evidence, then move the card to `Completed`.

The implementation handoff must reflect the checklist state. Agent-checked acceptance criteria are implementation evidence only; they do not replace the human approval gate.

For a Project Work card, all card completion happens before its pull request is merged. For a milestone, all required cards must be completed before closeout begins.

## 7. Milestone closeout

Run `/milestone-closeout` after every required milestone card has explicit Human QA approval and `Status = Completed`.

Milestone closeout:

1. Audits the milestone acceptance criteria against the completed cards and implementation evidence.
2. Runs milestone-level tests and a final two-axis code review.
3. Performs a targeted architecture scan over the changed surfaces.
4. Creates Notion follow-up cards for every actionable finding.
5. Blocks closure only for critical correctness risks; non-blocking architecture and polish work remains in the backlog.
6. Requests explicit human approval before changing the draft pull request to ready for review.

After the pull request is merged, run the final closeout stage. It verifies the merge, records the pull request and merge commit on the milestone, and only then marks the milestone `Done`.

## State and ownership contract

Work status:

```text
Not Started → In Progress → In QA → Completed
```

Triage state:

```text
needs-triage | needs-info | ready-for-agent | ready-for-human | wontfix
```

Category:

```text
bug | enhancement
```

`Status` answers “where is implementation?” `Triage State` answers “who or what should act next?” These properties never stand in for each other.

## Git boundaries

| Work shape | Branch | Pull request | Commit boundary |
| --- | --- | --- | --- |
| Project Work card | One per card | One draft PR per card | Small implementation commits |
| Dedicated milestone | One per milestone | One draft PR per milestone | At least one scoped commit per card |

The draft pull request opens at the first implementation step. Cards may reach `Completed` after Human QA on the branch, but a milestone reaches `Done` only after the final pull request merge is verified.
