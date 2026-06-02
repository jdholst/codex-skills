# Goal Mode Brief

Every architecture review HTML report must include a **Goal Mode Brief** section near the top of the report, after the header and before the candidate cards. This section is not optional. It gives Codex Pursue goal mode a self-contained execution workflow derived from the same candidates rendered in the report.

Render the brief as a loud, bordered report section, visually stronger than a normal note or callout. It should be easy to spot before the candidate cards and should read like an execution contract.

The brief must be generated from the actual opportunities in the report, preserve the exact ordering of opportunities as presented in the report, and list `Strong`, `Worth exploring`, and `Speculative` items separately.

## Classification workflow

Before rendering the section, group the report opportunities by recommendation strength without reordering them:

- `Strong` opportunities become implementation work.
- `Worth exploring` opportunities become exploration and planning work only.
- `Speculative` opportunities become manual-review items only.

If a group is empty, still render the heading and write `None.` so the workflow remains explicit.

## Required HTML placement

Insert this section before `<section id="candidates">`. Include visible border styling on the section or its immediate wrapper:

```html
<section id="goal-mode-brief" class="rounded-xl border-2 border-slate-900 bg-white p-6 shadow-sm">
  <p>Goal Mode Brief</p>
  <h2>Pursue goal: implement Strong opportunities, then explore the next ones</h2>
  <!-- generated from the actual opportunities in the report -->
</section>
```

## Required section content

The section must include these subsections:

- `Implement in order` — an ordered list of all `Strong` opportunities. Each item must include the opportunity title and a one-sentence instruction that identifies the target Module, current shallow Interface, intended deeper Interface, likely affected files, and narrow verification surface.
- `Explore only, then plan` — an ordered list of all `Worth exploring` opportunities. Each item must include the opportunity title and a one-sentence instruction to explore it without implementing it.
- `Verification rule` — instruct Goal Mode to use the repo's local development workflow, including `AGENTS.md` and any TDD requirements. For each `Strong` opportunity, add/update focused tests first, implement the smallest scoped change, run narrow tests, then broaden verification before moving to the next `Strong` opportunity.
- `Planning output` — instruct Goal Mode to write one plan document for each `Worth exploring` opportunity, preferably under `docs/architecture/problems/` unless the repo already has a better architecture planning location.
- `Stop condition` — instruct Goal Mode to stop after the `Worth exploring` plan documents are complete.
- `Speculative hold` — list all `Speculative` opportunities as manual-review items only.

Each `Worth exploring` plan document must include:

- target Module
- current Interface friction
- proposed Interface shape
- files affected
- migration steps
- test strategy
- risks
- explicit non-goals
- why implementation should be chosen manually later

## Constraints

- Implement all `Strong` opportunities one by one, in report order.
- After all `Strong` opportunities are complete, explore all `Worth exploring` opportunities in report order.
- Do not implement Worth exploring opportunities.
- Do not explore, plan, or implement Speculative opportunities.
- Do not ask Goal Mode to implement every opportunity.
- Do not propose exact TypeScript interfaces during architecture review. In the Goal Mode Brief, `proposed Interface shape` is only a required section for later `Worth exploring` plan documents.
- The brief must be self-contained enough that a new Codex goal-mode agent can read only the HTML report and understand the workflow.
