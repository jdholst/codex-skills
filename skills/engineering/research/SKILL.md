---
name: research
description: Investigate a question against high-trust primary sources and capture cited findings for later engineering work. Use when the user wants docs or API facts gathered, reading legwork delegated to a background agent, task-local research saved in the repo, or durable cross-feature research published to a configured Notion project with a repository mirror.
---

Spin up a **background agent** to do the research, so you keep working while it reads.

Its job:

1. Investigate the question against **primary sources** — official docs, source code, specs, first-party APIs — not a secondary write-up of them. Follow every claim back to the source that owns it.
2. Write the findings to a single dated Markdown file under `docs/research/`, citing each claim's source.
3. Decide the storage mode from the question:
   - **Task-local** — useful only to the current task: keep the repository file and link it from the tracker card.
   - **Durable cross-feature** — likely useful to later milestones or decisions: publish it under the configured Notion Research Notes page and maintain the repository file as a **Notion-authoritative** mirror.
4. For a durable mirror, put `Canonical Notion page` and `Last synced from Notion` near the top. Fetch the Notion page before refreshing the mirror; never overwrite newer Notion content with a stale repository copy.
5. Return the repository path and, when durable, the Notion page URL. Research feeds `grill-with-docs`, `wayfinder`, or `to-spec`; it does not make the product decision.
