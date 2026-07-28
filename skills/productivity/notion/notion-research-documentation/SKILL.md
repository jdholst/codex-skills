---
name: notion-research-documentation
description: Compatibility alias for synthesizing Notion sources into durable research documentation. Use when the user invokes the former Notion research-documentation workflow.
disable-model-invocation: true
---

# Notion Research Documentation

## Compatibility alias

Delegate this request to `$research`.

- Preserve the requested Notion sources, output format, and destination.
- Treat the result as durable cross-feature research: Notion is authoritative and the repository mirror must include its canonical URL and sync timestamp.
- Let `$research` gather Notion context, synthesize the report, publish it, and verify it through `$notion-tracker`.

Do not maintain a second research workflow in this alias.
