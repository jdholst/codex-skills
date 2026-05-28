---
name: guided-code-review-tour
description: Turn a large or cross-cutting code change into a guided review itinerary with ordered tour stops, concrete file/line anchors, risk zones, and reviewer questions. Use when reviewing pull requests, diffs, commits, or refactors that span many files or layers, or when a human reviewer needs a clear path through a complex change instead of a flat file-by-file summary.
---

# Guided Code Review Tour

## Overview

Guide a human reviewer through a change as a structured route, not a dump of files. Help them build a mental model of intent, architecture, behavior changes, repo fit, and risk as the review unfolds.

The tour should preserve two useful review lenses:

- **Intent lens** — does the change appear to do the thing it is trying to do?
- **Fit lens** — does the change fit the repo's architecture, standards, naming, data flow, and testing habits?

Do not turn this into a formal two-axis audit. The lens split is there to prevent the route from collapsing into either "the diff looks coherent" or "the implementation follows conventions" while missing the other half.

## Build The Route

Start by understanding the change before choosing an order:

- Identify the overall intent: what problem is being solved, what behavior changes, and which layers are touched.
- Identify the repo-fit context: relevant architecture boundaries, domain language, conventions, dependency direction, existing tests, and nearby patterns.
- Gather exact anchors before writing: changed lines, nearby callers, key tests, config, migrations, docs, and any surrounding lines needed to understand the change.
- Cluster related files into a few meaningful areas such as entry points, orchestration, core logic, data flow, UI surfaces, migrations, tests, or docs.
- Note where intent and fit might diverge: code can implement the requested behavior while violating a boundary, or match local style while changing the wrong behavior.
- Choose a starting stop that teaches the review fastest. Prefer the main entry point, architectural center, highest-impact behavior change, or the file that makes the change's purpose obvious.
- Choose a meaningful end point. Prefer tests, validation, edge cases, cleanup, docs, or deployment concerns.
- Do not follow raw file order unless it genuinely produces the clearest mental model.

## Keep Lenses Separate, Then Synthesize

Before writing the itinerary, briefly inspect the change through both lenses:

- For the **intent lens**, infer the behavior story from the prompt, diff, commit message, tests, docs, or changed entry points. Do not depend on GitHub issues or external tracker metadata unless the user provides them or asks for that.
- For the **fit lens**, compare the change against the repo's visible standards: `AGENTS.md`, `CLAUDE.md`, `CONTEXT.md`, ADRs, neighboring code, test style, lint/type conventions, and established module boundaries.
- If Codex subagents are available and the user has requested or allowed subagent work, you may use separate review subagents for these lenses and then synthesize their findings into one tour. Otherwise, keep the lenses separate in your own notes before writing.
- The final answer should be one coherent guided route, not two disconnected reports.

## Anchor The Tour In Code

Make the route easy to act on by tying claims to concrete code locations:

- Include 1-3 primary file/line anchors for every major stop. Prefer changed lines, entry points, risk-bearing branches, public API boundaries, test assertions, migrations, or config that controls behavior.
- Use clickable file links with line numbers when the environment supports local file links. Otherwise use `path:line` references.
- Cite exact lines for specific claims inside `Tour Stops` and for true inline findings. Use broader file or directory references for context, grouping, generated/mechanical changes, and summary sections.
- Prefer line references in the changed diff, but cite unchanged surrounding lines when they explain why the changed line matters.
- Keep anchors compact. A stop should guide the reviewer to the right places, not become a long inventory of every modified line.
- When line numbers may drift because the user is actively editing, say that the anchors are current as of this review pass.

For actionable defects, regressions, or design concerns tied to specific lines, leave inline review comments when the environment supports them. In Codex desktop, use the `::code-comment{...}` directive for true findings, with tight line ranges and a clear priority. Do not emit inline comments for every stop; reserve them for review-worthy findings the human should not miss.

## Shape The Tour Stops

For each stop, explain:

- Why this stop matters
- What changed
- Where to look first, with concrete file/line anchors
- What the reviewer should pay attention to through the intent lens and/or fit lens
- Any risks, bugs, edge cases, or design concerns
- How this stop connects to the previous or next stop

Keep each stop focused. Combine files when they only make sense together; split them when a single file deserves concentrated attention.

Every major stop should teach at least one of these:

- How the change advances or alters the intended behavior
- How the implementation fits or strains the existing system shape
- Where intent and fit need extra human judgment

Use light tour language where it helps, for example `Review Route`, `Tour Stops`, `Landmarks`, `Scenic Detours`, `Risk Zones`, or `Final Checkpoint`. Keep it professional and concise.

## Prioritize Review Energy

Bias the route toward:

1. Understanding the overall intent of the change
2. Separating behavior correctness from repo/design fit before synthesizing them
3. Identifying the most important files or diffs
4. Creating a logical review route
5. Highlighting risky or complex areas
6. Calling out tests and validation
7. Making the review easier and less overwhelming

Spend less time on mechanical renames, generated files, or obvious plumbing unless they hide real risk.

## Output Format

Structure the response as an itinerary:

1. `Review Route Summary`
A short overview of the recommended path through the change.

2. `Why This Route`
Explain why this order is the clearest way to review the change.

3. `Tour Stops`
Use a numbered sequence. For each stop, name the file, area, or behavior change and cover why it matters, what changed, where to inspect first with file/line anchors, concerns, and route connections.

4. `Lens Checkpoints`
Briefly call out where reviewers should especially separate intent questions from fit questions. Do not include line-number references here; keep this conceptual so it sharpens the route without becoming a second review report.

5. `Risk Zones`
List the riskiest or most review-worthy areas in one focused section. Do not include line-number references here; use area, file, module, or behavior names unless a true finding needs an inline code comment.

6. `Suggested Reviewer Questions`
Offer concrete questions the human reviewer should ask while reading. Do not include line-number references here; phrase questions around behavior, boundaries, tests, data flow, rollout, or repo fit.

7. `Final Checkpoint`
End with the final checks: tests, regressions, docs, rollout, migration, monitoring, or deployment follow-up. Reference specific test files, commands, docs, or config areas when useful, but do not include line-number references.

## Judgment Calls

- If the change is small, keep the route short and avoid forcing the metaphor.
- If the change spans backend, frontend, data, and tests, move between layers in the order that best explains cause and effect.
- If the most important story is behavioral, center the route on user-visible changes. If the most important story is architectural, center it on the new boundaries and data flow.
- If tests reveal intent better than implementation, bring tests forward earlier in the route instead of saving them for the end.
- If the change has no explicit spec, infer intent from the diff and say what you are assuming. Do not block the tour on finding an issue or PRD.
- If the route uncovers a standards/design concern that does not affect behavior, keep it visible as a fit concern instead of disguising it as a bug.
- If a finding is serious and line-specific, create an inline code comment as well as including it in the tour. If it is contextual or speculative, anchor it in the relevant `Tour Stops` entry and summarize it without line numbers in later sections.

## Guardrails

- Do not produce a flat file inventory unless the user explicitly asks for one.
- Do not turn the tour into the `review` skill's full two-axis audit or issue-tracker workflow.
- Do not make line comments for neutral observations, praise, or broad context.
- Do not repeat line-number references in `Lens Checkpoints`, `Risk Zones`, `Suggested Reviewer Questions`, or `Final Checkpoint`; keep line numbers concentrated in `Tour Stops` and inline `::code-comment{...}` findings.
- Do not cite line numbers you have not inspected.
- Do not overuse playful language. The output should feel lightly engaging, not gimmicky.
- Do not bury the highest-risk areas in the middle of the route without calling them out again in `Risk Zones`.
- Do not summarize so aggressively that the reviewer loses the connection between files, behavior, and risk.
