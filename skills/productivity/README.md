# Productivity

General workflow tools, not code-specific.

## User-invoked

Reachable only when you type them (Claude Code: `disable-model-invocation: true`; Codex: `policy.allow_implicit_invocation: false` in `agents/openai.yaml`).

- **[grill-me](./grill-me/SKILL.md)** — Get relentlessly interviewed about a plan or design until every branch of the design tree is resolved.
- **[handoff](./handoff/SKILL.md)** — Compact the current conversation into a handoff document so another agent can continue the work.
- **[teach](./teach/SKILL.md)** — Teach the user a new skill or concept over multiple sessions, using the current directory as a stateful teaching workspace.
- **[to-questionnaire](./to-questionnaire/SKILL.md)** — Turn a decision you can't answer alone into a Markdown questionnaire for the one person who can — filled in async, or together over a meeting.
- **[wait-what](./wait-what/SKILL.md)** — Fire this the moment a message doesn't land. The agent re-pitches it with the context you're missing, in plain English, using your `CONTEXT.md` vocabulary.
- **[notion-research-and-document](./notion/notion-research-and-document/SKILL.md)** — Compatibility alias that routes external-source Notion research through `research`.
- **[notion-research-documentation](./notion/notion-research-documentation/SKILL.md)** — Compatibility alias that routes Notion-source synthesis through `research`.
- **[notion-task-badges](./notion/notion-task-badges/SKILL.md)** — Compatibility alias that routes task backlinks through `notion-tracker`.
- **[notion-task-qa-steps](./notion/notion-task-qa-steps/SKILL.md)** — Compatibility alias that routes QA guides and evidence through `notion-tracker`.
- **[notion-taskboard-creator](./notion/notion-taskboard-creator/SKILL.md)** — Compatibility alias that routes planned board creation through `to-tickets`.
- **[notion-taskboard-task-creator](./notion/notion-taskboard-task-creator/SKILL.md)** — Compatibility alias that routes planned cards through `to-tickets`.

## Model-invoked

Model- or user-reachable (rich trigger phrasing so the model can reach for them).

- **[grilling](./grilling/SKILL.md)** — Interview the user relentlessly about a plan, decision, or idea until every branch of the design tree is resolved.
- **[writing-for-agents](./writing-for-agents/SKILL.md)** — Writing documents for agents: skills, AGENTS.md/CLAUDE.md, and any doc an agent reaches by a pointer.
