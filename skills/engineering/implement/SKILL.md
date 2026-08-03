---
name: implement
description: "Implement a piece of work based on a spec or set of tickets."
disable-model-invocation: true
---

# Implement

Implement one tracker card or one single-session spec. Keep this as the only implementation entry point. Automatically choose direct TDD for normal cards; choose Pursue/Goal mode only when the card is genuinely complex enough to need autonomous multi-step exploration.

A card is genuinely complex when its outcome and stop conditions are clear but reaching them requires several uncertain, dependent implementation moves that cannot be reduced to one ordinary TDD loop. Do not choose Pursue merely because a card is large, unfamiliar, or has many checklist items.

## 1. Load and claim the work

Read the full spec or ticket, its comments/evidence, blockers, and originating milestone. Read `docs/agents/issue-tracker.md`; when Notion is configured, use `$notion-tracker`.

Confirm the card is on the frontier before changing code. Claim it first:

- set `Owner`;
- set `Status = In Progress`;
- record the branch.

If no card exists for a single-session feature, create a rich `Project Work` card from the settled conversation before implementation.

## 2. Establish the branch and pull request

Use the tracker-configured Git strategy:

- Dedicated milestone: work on its shared milestone branch and pull request.
- Project Work card: use one branch and pull request for that card.

At the first implementation write, push the branch, create or locate the **draft pull request**, add the Notion card link or badge, and record the pull-request URL on the card.

## 3. Build with TDD

Use `/tdd` at the pre-agreed seams. Work one red-green tracer-bullet slice at a time.

Run typechecking and focused tests regularly. Run the repository's required broad checks once the card behavior is complete. Do not claim manual QA was run unless a human or actual browser/device check produced evidence.

## 4. Review and record evidence

Use `/code-review` against the correct fixed point. Resolve blocking Standards and Spec findings.

Before handoff, re-read the Notion card's checklist. Check off each completed checklist item and update the boxes to reflect the work actually completed:

- check every `Automated Checks` item that was run successfully, with its command and result in the evidence;
- check each objectively demonstrated `Acceptance Criteria` item, while remembering that this is not human approval;
- check only the `Regression Checks` items that were actually verified by the agent, and leave manual regression scenarios for the human;
- leave `Manual QA` and all other human-only items unchecked;
- leave incomplete or failed items unchecked and record the gap or failure.

Do not move work to `In QA` until the checklist and dated evidence agree. Fetch the card after updating it and report any partial or failed checklist update.

Append dated evidence to the card:

- delivered behavior;
- focused and broad commands with outcomes;
- code-review result;
- manual QA still required;
- known caveats.

Commit the task-level work. For milestone branches, keep commits scoped to the current card.

## 5. Hand off to QA

Set the card to `In QA` only after implementation, automated verification, and code review are complete. Present the card's manual QA guide and stop for the user.

- On QA rejection, append the observed failure, return the card to `In Progress`, fix it through TDD, and repeat review.
- On **explicit human QA approval**, append the approval evidence and set the card to `Completed`.

Never infer explicit human QA approval from passing tests, silence, code review, or a request to continue. The milestone pull request may remain draft until every required card is completed and `/milestone-closeout` succeeds.
