---
description: Scaffold and log a solved practice problem
argument-hint: "<short-title> [topic]"
---
Scaffold and log a solved practice problem into `practice/problems/`.

Usage: /add-problem <short-title> [topic]

Steps:
1. Determine the topic — use `[topic]` if given, otherwise infer from context (e.g. the active study plan from `progress/tracker.md`, or ask if ambiguous).
2. Build the filename as `practice/problems/<topic-slug>-<short-title-slug>.md` (lowercase, hyphen-separated, e.g. `sql-customer-order-count.md`). If a file with that name already exists, ask before overwriting.
3. Create the file from `practice/problems/_template.md`, pre-filled with:
   - Problem name, source/link (ask if not provided — allow "Custom practice problem" if it wasn't sourced externally), difficulty, topic(s), today's date, attempt number
   - Problem statement, approach, and solution code — from context if this is being logged right after solving it in the current conversation, otherwise ask the user to paste/describe each section
4. Fill in complexity analysis — ask the user for their stated time/space complexity, do not just invent it.
5. Once the Problem Statement, Approach, and Solution sections are filled in, invoke the `solution-reviewer` agent on the solution.
6. Merge solution-reviewer's feedback into the file:
   - Use its correctness/complexity verdict to fill or correct the Complexity Analysis section
   - Add its "Interview Communication" and "Follow-up" notes under "What I Got Wrong / Struggled With" if relevant
   - Use its "Lessons to Log" suggestion to fill the "Lessons Learned" section, including whether to suggest a `memory/` update
7. If solution-reviewer suggests a new memory pattern/concept, surface that suggestion to the user per CLAUDE.md convention (suggest adding to `memory/concepts/` or `memory/patterns/` — don't add it unasked).
8. Make sure the problem has a row in the "Problems solved" table of that session's block in `study-plans/<topic>/progress.md`; counts are calculated from those tables by `scripts/session-status.js`.
9. Confirm: "Logged '<Problem Name>' to `practice/problems/<filename>.md`."
