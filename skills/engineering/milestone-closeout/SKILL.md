---
name: milestone-closeout
description: Audit and close a multi-session project milestone tracked in Notion. Use when all required milestone cards have reached human-approved completion and the user wants to run final acceptance checks, review the accumulated diff, capture architecture follow-ups, prepare the milestone pull request for review, or record a merged milestone as Done.
disable-model-invocation: true
---

# Milestone Closeout

Close a milestone in two resumable stages: pre-merge audit, then post-merge completion. Notion remains authoritative for milestone, task, QA, and evidence state; GitHub remains authoritative for code and pull-request state.

Use `$notion-tracker` for tracker operations and [references/closeout-record.md](references/closeout-record.md) for the evidence shape.

## Preconditions

1. Read `docs/agents/issue-tracker.md`, the milestone page, every required task card, and the configured board schema.
2. Resolve the milestone branch, draft pull request, target branch, and merge-base.
3. Confirm every required task is `Completed`, meaning explicit human QA approval is recorded on the branch.
4. Treat optional polish and clearly labelled backlog cards as non-blocking.

If required work is `Not Started`, `In Progress`, or `In QA`, stop and report the exact cards. Do not close them on the user's behalf.

## Stage A: pre-merge audit

### 1. Audit the milestone contract

Compare the milestone's purpose, done-when statement, scope, success criteria, and required validation evidence against the completed cards and accumulated branch behavior.

Report:

- satisfied criteria with evidence links;
- missing or partial criteria;
- scope added without approval;
- stale milestone statements that no longer match the implemented result.

Create or reopen a blocking card for any missing required behavior. Keep the milestone and pull request open.

### 2. Run final verification

Run the milestone's named focused checks, then the repository's required broad checks. Re-run the milestone-level manual or browser proof when its acceptance criteria depend on integrated behavior rather than isolated cards.

Record exact commands, counts, relevant artifact paths, and failures. Never convert an unrun checklist item into passing evidence.

### 3. Review the accumulated diff

Run `$code-review` against the target branch or merge-base with:

- the milestone page as the spec source;
- the whole milestone diff, not only the last card;
- repository standards and the fixed smell baseline.

Resolve blocking correctness or spec findings before continuing. Record non-blocking review notes on the milestone and pull request.

### 4. Scan changed architecture

Perform a targeted architecture scan over the milestone's changed hot spots using the `codebase-design` vocabulary and the same candidate standard as `improve-codebase-architecture`.

Classify findings:

- **Critical correctness risks**: create blocking Notion cards and stop closeout.
- **Strong architecture improvements without correctness risk**: create `Not Started` follow-up cards on Project Work or the next relevant milestone.
- **Worth exploring**: create a planning card only when the expected value is concrete.
- **Speculative**: record in the closeout summary; do not create work.

Architecture cleanliness alone does not hold a completed milestone open.

### 5. Prepare the pull request

Update the draft pull request with:

- the milestone page;
- linked Notion task badges or links;
- delivered behavior;
- automated and manual verification;
- known caveats;
- follow-up cards;
- release or migration notes when applicable.

Keep the pull request draft until the human approval gate.

### 6. Human approval gate

Present the audit, verification, review, architecture follow-ups, and pull-request summary. Ask for explicit human approval to mark the pull request ready.

Do not infer approval from completed task cards or passing checks. On rejection, record the feedback and create or reopen the required cards.

On explicit human approval:

- append the pre-merge closeout record to the milestone;
- mark the pull request ready for review;
- leave the milestone short of `Done` until the pull request merges.

## Stage B: post-merge completion

When invoked after merge:

1. Verify the pull request is merged into the configured target branch.
2. Record the pull-request URL, merge commit, merge time, released version when applicable, and final verification state.
3. Confirm all non-blocking architecture and polish work exists as linked Notion follow-up cards.
4. Update the milestone status to `Done` and append the final closeout record.
5. Do not rewrite historical task evidence or completed boards.

If the pull request is closed without merge or the target branch does not contain the merge commit, do not mark the milestone Done.

## Boundaries

- Do not migrate completed historical boards during closeout.
- Do not complete task cards; card completion belongs to the human QA gate in `implement`.
- Do not implement architecture follow-ups inline.
- Do not publish a release unless the user separately asked for release actions.
