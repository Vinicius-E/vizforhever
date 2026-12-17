---
name: "paired-engineering"
description: "PAIRED Methodology"
---

# AI Engineering — PAIRED

Portable, tool-agnostic methodology for AI-assisted software engineering.

- `PAIRED_ENGINEERING.md` — canonical methodology: critique of the original
  draft, refined workflow with decision gates, Fast Mode vs Production Mode,
  and a one-page cheat sheet. Read this first.
- `prompts/` — the five reusable prompts, each referencing the shared
  preamble instead of repeating it.
- `adapters/CLAUDE.md` — how Claude specifically should apply the workflow.
  Add `adapters/AGENTS.md` the same way for Codex or other agents — mirror
  the pattern, don't fork the methodology.

Keep this directory in version control. Tool-specific instructions should
reference these files rather than copy them, so the methodology has one
source of truth as it evolves.
