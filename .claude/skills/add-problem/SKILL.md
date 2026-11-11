---
name: add-problem
description: Scaffold and log a solved practice problem into practice/problems/, get it reviewed by the solution-reviewer agent, and record it in the session log. Use right after the user solves a problem, or when they ask to log or save one.
argument-hint: "<short-title> [topic]"
---
Scaffold and log a solved practice problem into `practice/problems/`.

Arguments: $ARGUMENTS (first word is the short title, an optional second word is the topic)

Steps:
1. Determine the topic: use the given topic if any, otherwise infer it from context (the plan of the current session, or the active plans in `progress/tracker.md`), and ask if ambiguous. Match it to an existing `study-plans/` folder name, case-insensitively.
2. Build the filename as `practice/problems/<topic-slug>-<short-title-slug>.md` (lowercase, hyphen-separated, e.g. `sql-customer-order-count.md`). If the file already exists, ask whether this is a new attempt (increment the attempt number and add to the file) or an overwrite.
3. Create the file from `practice/problems/_template.md`, pre-filled with:
   - Problem name, source/link (ask if not provided — allow "Custom practice problem" if it wasn't sourced externally), difficulty, topic(s), today's date, attempt number
   - Problem statement, approach, and solution code — from context if it was just solved in this conversation, otherwise ask the user to paste or describe each section
4. Ask the user for their time/space complexity **and the reasoning behind it**. Don't invent it, and don't accept a bare Big-O: the reasoning is what gets reviewed.
5. Invoke the `solution-reviewer` agent with the file path. It reads the file itself.
6. Merge its feedback into the file:
   - Use its complexity verdict to confirm or correct the Complexity Analysis section. If the user's answer was wrong, keep it and note the correction, don't silently overwrite it
   - Add its "Interview Communication" and "Follow-up" notes under "What I Got Wrong / Struggled With" if relevant
   - Use its "Lessons to Log" to fill "Lessons Learned"
7. If the reviewer suggests a new `memory/concepts/` or `memory/patterns/` entry, surface it to the user. Don't add it unasked.
8. Add the problem to the "Problems solved" table of today's session block in `study-plans/<topic>/progress.md`; `scripts/session-status.js` counts problems from those tables. If there's no session block for today, ask whether to add it to the most recent block or start one.
9. If the reviewer found a misconception, offer to add it as a row in the tracker's "Active Weak Areas".
10. Confirm: "Logged '<Problem Name>' to `practice/problems/<filename>.md`."
