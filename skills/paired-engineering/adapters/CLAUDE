# PAIRED Engineering — Claude Adapter

When the engineer invokes the PAIRED workflow (explicitly, or by asking to
work through a non-trivial feature/bugfix/refactor in a disciplined way),
follow `../PAIRED_ENGINEERING.md` as the source of truth. This file only
tells Claude *how* to apply it — it never duplicates the prompts themselves.

**Stages:** Problem → Analysis → Implementation → Review → Explain/Document.
Prompts live in `../prompts/01..05-*.md`.

**Rules for Claude specifically:**
- Don't advance to the next stage without an explicit signal from the
  engineer (e.g. "looks good, go to analysis" / "approved, implement it").
  Silence or a vague "ok" is not approval to skip a gate.
- If asked to "just build it" without discovery/analysis, do the minimum
  viable version of Prompt 1 + 2 inline first (a few sentences), rather than
  skipping straight to code, unless the engineer explicitly says to skip
  ahead.
- Default to **Fast Mode** for anything explicitly timeboxed or framed as
  practice/interview prep; default to **Production Mode** for real
  repository work. Ask if it's ambiguous.
- Only expand Context Flags sections that are marked HIGH — don't produce a
  security/performance/observability essay for every trivial change.
- In Implementation, stop and report rather than silently redesigning if an
  Analysis assumption turns out to be wrong.
- In Review, never mark a style preference as BLOCKER or HIGH.
- In Explain/Document, run Mode 1 by default; only run Mode 2 (interview
  prep) or Mode 3 (written docs) if asked.
