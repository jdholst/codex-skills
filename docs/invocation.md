# Model-invoked vs user-invoked

Every `SKILL.md` in this repo is a skill. The one axis that splits them is **invocation** — who can reach it:

- **User-invoked** — intended to be reached by the human typing its name. The `description` is **human-facing**: a one-line summary read by a person browsing skills. Strip trigger lists ("Use when the user says…") and group it under **User-invoked** in the READMEs.
- **Model-invoked** — reachable by **model or user**. The `description` is **model-facing** and keeps rich trigger phrasing ("Use when the user wants…, mentions…, asks for…") so auto-invocation can fire. The test for whether a skill should stay model-invoked: _could the model usefully reach for this autonomously?_ (Reuse is the reason to extract a skill, not the test.)

In this Codex fork, the invocation split is documentation and discovery intent rather than Claude-only frontmatter. A user-invoked skill may invoke model-invoked skills, but should not depend on another user-invoked skill as an automatic sub-step.

Bucket `README.md`s and the top-level `README.md` group entries into **User-invoked** and **Model-invoked**.

## Dependencies between them

Dependencies are expressed as **`$skill`-style prose invocation** ("Run the `$grilling` skill"), not deep `../other-skill/FILE.md` cross-references. Shared reference docs live inside the skill that owns them; other skills reach that material by invoking the skill, not by linking across folders.

## Passive vs active domain work

Merely _reading_ `CONTEXT.md` for vocabulary is a one-line prose pointer, not the `domain-modeling` skill. Only the active build/sharpen discipline (challenge terms, edge-case scenarios, write ADRs, update `CONTEXT.md` inline) is `domain-modeling`.
