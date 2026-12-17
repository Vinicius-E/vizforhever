# Prompt 2 — Technical Analysis, Trade-offs & Engineering Plan

Follow the shared preamble in `../PAIRED_ENGINEERING.md` (Section E).
Discovery is complete (see 01-problem-discovery.md output). Do NOT write code.

Problem / Business Rules / Requirements / Constraints / Existing architecture:
[PASTE CONFIRMED INPUTS FROM DISCOVERY]

CONTEXT FLAGS — mark N/A, LOW, or HIGH:
Security/authz, Observability, Resilience, Concurrency, Data consistency,
API/backwards compatibility, Migration/rollback risk, Performance/scale,
Accessibility (frontend), Privacy, Deployment risk.
Only HIGH items get dedicated treatment below.

1. **Problem framing** — objective, inputs, outputs, invariants, constraints,
   dependencies, failure conditions, edge cases. Don't add requirements that
   weren't given.

2. **Lean analysis** — VALUE / WASTE / MINIMUM ROBUST SOLUTION / OVERENGINEERING RISKS.

3. **5W1H** — one paragraph, not five separate essays: what, why, who, when,
   where the responsibility should live, how it works technically.

4. **5 Whys** — only if this is a defect/production issue/recurring problem.
   Otherwise state "not applicable" and move on.

5. **Requirement breakdown** — Functional / Non-functional / Edge cases /
   Error scenarios / Acceptance criteria. Fold in only the HIGH context flags.

6. **Technical approaches** — the realistic alternatives only, each scored on
   simplicity, maintainability, testability, performance, coupling, dev time.

7. **Trade-offs** — real ones only; say so if none materially exist.

8. **Recommended approach** — ONE solution, why it's simplest that satisfies
   requirements, why trade-offs are acceptable.

9. **Expected code structure** — components, responsibilities, data flow,
   interfaces, error handling — proportional to the problem.

10. **Unit test strategy** — happy path, boundary, negative, error scenarios,
    what to mock, what NOT to mock, expected assertions.

11. **Definition of Done** — concise, tied to what was actually decided above.

**Gate:** end with **"READY FOR IMPLEMENTATION"** if the problem is clear enough,
or **"IMPLEMENTATION BLOCKED"** plus exactly what's missing.

*Fast mode:* skip section 4 by default; answer 3 inline in one paragraph;
only fill Context Flags that are obviously HIGH.
