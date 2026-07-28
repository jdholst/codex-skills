---
name: notion-research-and-document
description: Compatibility alias for researching an external source and publishing durable findings to Notion. Use when the user invokes the former Notion-specific research workflow.
disable-model-invocation: true
---

# Notion Research and Document

## Compatibility alias

Delegate this request to `$research`.

- Pass through the topic, sources, depth, and requested Notion destination.
- Treat a request to publish in Notion as durable cross-feature research: Notion is authoritative and the repository mirror must include the canonical Notion URL and sync timestamp.
- Let `$research` perform source gathering, synthesis, publication, verification, and handoff.

Do not recreate the former standalone workflow here. The shared research rules and `$notion-tracker` own destination resolution, deduplication, and Notion writes.
