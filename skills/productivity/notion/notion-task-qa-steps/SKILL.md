---
name: notion-task-qa-steps
description: Compatibility alias for adding or updating a human QA guide and verification evidence on a Notion work card.
disable-model-invocation: true
---

# Notion Task QA Steps

## Compatibility alias

Delegate this request to `$notion-tracker`.

Pass through the task URL or title plus all implementation evidence. The tracker must read before writing, update the existing `QA Guide` rather than duplicate it, preserve unrelated content, and verify the saved page.

Adding QA instructions or automated evidence never marks a card `Completed`. Only explicit human QA approval may move work from `In QA` to `Completed`.
