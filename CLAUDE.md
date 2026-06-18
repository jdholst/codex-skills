This repo is Codex-first. `AGENTS.md` is the canonical instruction file; keep
this file as a compatibility pointer for agents that still read `CLAUDE.md`.

Skills are organized into bucket folders under `skills/`:

- `engineering/` — daily code work
- `productivity/` — daily non-code workflow tools
- `misc/` — kept around but rarely used
- `personal/` — tied to my own setup, not promoted
- `in-progress/` — drafts not yet ready to ship
- `deprecated/` — no longer used

Every skill in `engineering/`, `productivity/`, or `misc/` must have a reference in the top-level `README.md` and be exposed through `.codex-plugin/plugin.json`. Skills in `personal/`, `in-progress/`, and `deprecated/` must not appear in either.

The Codex plugin manifest points at `.agents/skills/`, which contains symlinks to promoted skill folders only. Keep that filtered discovery surface in sync with the promoted buckets.

Each skill entry in the top-level `README.md` must link the skill name to its `SKILL.md`.

Each bucket folder has a `README.md` that lists every skill in the bucket with a one-line description, with the skill name linked to its `SKILL.md`. Bucket `README.md`s and the top-level `README.md` group entries into **User-invoked** and **Model-invoked**.

Every `SKILL.md` is either user-invoked (intended to be reached explicitly by the human) or model-invoked (model- or user-reachable). In this Codex fork, that split is represented by README/plugin discovery and description style rather than Claude-only frontmatter. For the full definitions, description conventions, and dependency rules, see [docs/invocation.md](./docs/invocation.md).
