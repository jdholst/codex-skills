---
name: notion-task-badges
description: Compatibility alias for rendering Notion task backlinks in GitHub pull requests. Use when the user asks for the former Notion task-badge workflow.
disable-model-invocation: true
---

# Notion Task Badges

## Compatibility alias

Delegate this request to `$notion-tracker`.

Ask the tracker to resolve the exact task URLs, preserve task titles, and render GitHub-friendly Notion backlinks. If a pull request exists, keep the card's `Pull Request` property and the PR backlink section consistent.

This alias may reuse the local badge generator for presentation, but it must not own task discovery, link state, or workflow transitions.
