# PAIRED Engineering — Refined Methodology
Canonical, vendor-neutral workflow for AI-assisted software engineering.
Source of truth. Tool adapters (CLAUDE.md, AGENTS.md, etc.) reference this file — they never fork it.

---

## A. Critical Assessment of the Original Draft

**Strengths**
- Correct core sequencing: understand → decide → build → challenge → explain. This is the right shape and shouldn't change.
- Explicit "AI proposes, engineer decides" framing is the single most important governance rule in the whole document — it's what keeps this from degrading into "paste requirement, get code."
- Anti-overengineering language (YAGNI, "do not invent trade-offs," "do not mechanically apply SOLID") is repeated deliberately, which is good — this is the failure mode AI assistants hit most often.

**Weaknesses**
- **Massive redundancy across prompts.** Lean analysis, 5W1H, "don't overengineer," and "tests must prove behavior not coverage" are each restated in 3–4 of the 5 prompts almost verbatim. That's fine for a human skimming once, but it bloats every context window and makes the prompts expensive to reuse.
- **No decision gates.** Nothing tells the engineer (or the AI) when it's actually okay to move from Prompt 1 → 2 → 3. "Once X is clear" is vague — clear according to whom, checked how?
- **One-size-fits-all weight.** The same 11-section analysis prompt is meant to work for a 90-minute interview *and* a real production feature. In practice these need different depths, or people will skip the framework under time pressure — which defeats its purpose.
- **Missing context-sensitive engineering concerns.** Concurrency, observability, migration/rollback, API compatibility, and deployment risk are only implicitly covered ("non-functional requirements") instead of being explicit optional checklist items an engineer can consciously include or exclude.
- **Prompt 5 is overloaded.** It currently does documentation, interview prep, a 2-minute pitch, *and* a trade-off table, in one call. These are different audiences (a teammate reading docs later vs. you rehearsing for an interview) and should be separable.
- **No explicit "stop and ask" mechanism when information is missing** — Prompt 2 has "IMPLEMENTATION BLOCKED," which is good, but the other four prompts have no equivalent circuit breaker.

---

## B. What Should Be Preserved Unchanged

- The 5-stage shape: Problem → Analysis → Implementation → Review → Explanation/Documentation (PAIRED).
- The rule that AI does not design or code until the prior stage is explicitly approved.
- Lean framing (value / waste / minimum robust solution / overengineering risks) as the core decision lens.
- 5W1H as the structured-thinking tool for Analysis.
- 5 Whys gated behind "only if there's an actual defect/root cause to investigate."
- Tests as *proof of behavior*, not coverage-for-its-own-sake — stated in Analysis, Implementation, and Review consistently.
- The severity classification in Review (Blocker/High/Medium/Low/Optional).
- The interview timebox (15 / 90 / 30) as one *mode*, not the only mode.

## C. What Should Be Removed or Merged

- Collapse the repeated "don't overengineer / KISS / YAGNI / don't invent trade-offs" reminders into **one shared preamble** (below) that every prompt references instead of restating.
- Merge Prompt 5's four outputs (explanation, docs, interview Q&A, 2-min pitch) into one prompt with **selectable output modes**, so the engineer requests only what they need.
- Drop the standalone "5 Whys" section header from Prompt 2 in fast mode — keep it available but off by default; it rarely applies inside a 90-minute window.
- Remove the PDF-generation instruction from the canonical prompt set — packaging/output format is a tooling concern, not a methodology concern (see Section I).

## D. Missing Elements (Now Made Explicit, Optional, Context-Sensitive)

A single **Context Flags** block, filled in once at the start of Analysis, replaces scattered non-functional-requirement questions:

```
CONTEXT FLAGS (mark N/A, LOW, or HIGH for each)
- Security / authz:
- Observability (logging, metrics, tracing):
- Resilience (retries, timeouts, fallback):
- Concurrency / race conditions:
- Data consistency guarantees:
- API / backwards compatibility:
- Migration or rollback risk:
- Performance / scale:
- Accessibility (frontend only):
- Privacy / data handling:
- Deployment risk (blast radius):
```
Only HIGH-flagged items get dedicated treatment in Analysis and Review. This keeps the framework light while making sure nothing is silently skipped — it was skipped *on purpose*, and that's visible.

## E. Refined PAIRED Workflow

| Stage | Question | Gate to move forward |
|---|---|---|
| **P — Problem** | What are we actually solving? | The 5 key questions are answered (or explicitly deferred) and Scope (Must/Should/Could/Out) is written down. |
| **A — Analysis** | What's the simplest robust approach? | One recommended solution, its trade-offs, and a test strategy exist. Prompt ends "READY FOR IMPLEMENTATION" or "BLOCKED." |
| **I — Implementation** | Build the approved solution, nothing else. | Tests defined in Analysis pass; no undiscussed scope was added. |
| **R — Review** | Is this actually production quality? | No BLOCKER findings remain open (or they're explicitly accepted with a reason). |
| **E/D — Explain & Document** | Can I explain this without AI, and can someone else understand it later? | Engineer can restate the 5 key decisions unaided; docs exist if the work will outlive the conversation. |

**Shared preamble** (referenced, not repeated, by every prompt):
> Do not fabricate requirements or trade-offs. Do not apply SOLID, design patterns, or extra abstraction mechanically — only where they solve a real problem in *this* task. Prefer the simplest thing that fully satisfies the requirement. If required information is missing, stop and say what's missing instead of guessing.

## F. Improved Prompts

See `/prompts/01-problem-discovery.md` through `/prompts/05-explain-document.md`. Each now:
- opens with one line referencing the shared preamble instead of restating it;
- includes the Context Flags block where relevant;
- ends with an explicit gate statement (READY / BLOCKED, or APPROVE / CHANGES / NO).

## G. Fast Mode (Interview / Timeboxed, ~90–135 min total)

Use when: takehome interviews, timeboxed pairing exercises, katas.

1. **Discovery (10–15 min)** — ask the 5 questions, write Scope only. Skip "Unknown/Ambiguous" as its own section; fold into the questions.
2. **Analysis (15–20 min)** — Lean value/waste + one recommended approach + test list. Skip 5W1H as separate headers; answer it inline in one paragraph. Skip 5 Whys unless it's a debugging task. Context Flags: only fill in items that are obviously HIGH.
3. **Implementation (45–60 min)** — build incrementally, tests alongside code. Skip the step-by-step "state what is being implemented" narration; just do it and keep commits/checkpoints small.
4. **Review (10–15 min)** — self-review using only Correctness, Readability, Test Quality, Overengineering. Skip Security/Performance/Architecture sections unless flagged HIGH.
5. **Debrief (30 min, human-led)** — use the "2-minute technical explanation" and the trade-off table only.

## H. Production Mode (Normal Engineering Work)

Use when: real features, real codebases, real reviewers.

- Run all sections of Prompts 1–5.
- Context Flags block is mandatory; every HIGH flag must be addressed in both Analysis and Review.
- Review must include Security, Performance, Architectural Consistency, and Trade-off Validation regardless of flags — these get a quick "N/A, here's why" if genuinely not applicable, but they aren't skipped silently.
- Documentation output (Section 13/14 of the original Prompt 5) is expected to be committed, not just displayed in chat.
- No hard timebox; the gates (Section E) govern pacing instead.

## I. Recommended File / Folder Structure

```
/ai-engineering/
  PAIRED_ENGINEERING.md        <- this file: methodology, modes, gates, cheat sheet
  prompts/
    01-problem-discovery.md
    02-technical-analysis.md
    03-implementation.md
    04-code-review.md
    05-explain-document.md
  adapters/
    CLAUDE.md                  <- tells Claude how/when to invoke this workflow
    AGENTS.md                  <- Codex/agent-compatible instructions
  README.md
```
Rationale unchanged from the original draft and still correct: Markdown is portable, diffable, and doesn't lock the methodology into one vendor's "skill" format. Output formats (PDF, Word, etc.) are a delivery detail handled at the Documentation step, not part of the methodology files themselves.

## J. Claude / Codex Adapter Strategy

- `adapters/CLAUDE.md` should be short: it names the five stages, states the gate rule ("don't advance without an explicit approval signal from the engineer"), and points to `../prompts/*.md` rather than re-embedding them.
- Build a native Claude skill **only if** this workflow gets invoked often enough that automatic triggering (e.g., "let's PAIRED this feature") saves real time. Until then, a referenced Markdown adapter is enough and avoids maintaining two copies of the methodology.
- Same logic applies to any Codex/agent `AGENTS.md` — mirror the adapter pattern, don't duplicate the prompts.

## K. One-Page Cheat Sheet

```
PAIRED — problem first, AI assists, engineer decides.

P  Problem      5 key questions -> Scope (Must/Should/Could/Out)
A  Analysis     Lean (value/waste/minimum/overengineering-risk) + 5W1H
                 + Context Flags (only HIGH ones get real treatment)
                 -> ONE recommended approach + test strategy
                 -> "READY FOR IMPLEMENTATION" or "BLOCKED"
I  Implement    Smallest coherent steps, tests alongside code,
                 stop and report if an assumption breaks
R  Review       Correctness / Readability / Tests / Overengineering
                 (+ Security / Perf / Architecture if flagged HIGH)
                 -> Blocker/High/Medium/Low/Optional
                 -> APPROVE / APPROVE WITH CHANGES / NO
E/D Explain+Doc  5 things you must explain unaided.
                 Docs only if the work outlives this conversation.

Fast mode:       interviews/katas, skip anything not HIGH-flagged.
Production mode: real code, HIGH flags mandatory, no skipping Security/
                 Perf/Architecture without a stated reason.

Rule that never changes: AI proposes and accelerates. You decide,
validate, test, and own the result.
```
