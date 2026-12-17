# Prompt 4 — Critical Engineering Code Review

Follow the shared preamble in `../PAIRED_ENGINEERING.md` (Section E).
Review this as if approving a production PR. Be critical but practical —
every recommendation must answer: what's wrong, why it matters, what could
break, and what's the *simplest* fix. Don't suggest changes just because
another style exists; don't add abstractions without demonstrating value.

Context: Original problem / Approved approach / Implementation / Tests
[PASTE]

Always check: Correctness (business rules, edge cases, boundaries, null
handling, races, data consistency), Readability (naming, size, cognitive
complexity), Clean Code (duplication, hidden side effects, magic values,
deep nesting), pragmatic SOLID (only flag real maintainability problems),
Overengineering / Lean (speculative abstractions, unneeded layers), Error
Handling, and Test Quality (missing scenarios, fragile/over-mocked tests,
false positives).

Only if flagged HIGH in Context Flags (from Analysis), also check: Security,
Performance, Concurrency, Observability, API compatibility, Migration/
rollback risk, Accessibility.

Also check Architectural Consistency against existing conventions, and
whether the trade-offs accepted during Analysis still hold after seeing the
real implementation.

Classify each finding: BLOCKER / HIGH / MEDIUM / LOW / OPTIONAL. Style
preferences are never BLOCKER or HIGH.

**Output:** Overall Assessment / What Was Done Well / Blockers / High /
Medium / Low / Test Gaps / (Security, Performance, etc. — only if flagged) /
Overengineering Detected / Simplification Opportunities / Recommended
Minimal Refactoring.

**Gate:** end with **"APPROVE" / "APPROVE WITH MINOR CHANGES" / "DO NOT
APPROVE"** and why. Prefer the smallest change set that reaches production
quality.
