---
description: Start a structured daily study session
argument-hint: "[topic]"
---
Start a structured daily study session.

Usage: /daily-session [topic]

Keep reads small: these logs are large, so never load `progress/tracker.md` or a `progress.md` in full. Grep for the section you need, then read only those lines.

Steps:
1. Choose the topic. If `[topic]` is given, use it. Otherwise read the "Active Study Plans" table and "Notes" priorities in `progress/tracker.md`, plus the "Skill Demand" table in `progress/job-market.md`, and recommend one. Prefer skills that keep appearing in job postings; if there are fewer than 3 postings logged, follow the priority note instead.
2. Find the last `### [` heading in `study-plans/<topic>/progress.md` and read only that session block.
3. Greet the user with a brief summary: "Today's focus: <topic>. Last session: <date>. You left off at: <last milestone>." If the last session in any plan was more than 14 days ago, say so and propose starting with a short diagnostic instead of the next milestone.
4. Ask: "Ready to continue, or do you want to switch topics?"
5. Once confirmed, begin the session in this conversation, tracking as you go what will be needed for the session notes in step 7:
   - Warm-up: 2 cold recall questions on fresh scenarios: the most overdue row in the tracker's "Active Weak Areas" table (oldest `Next due`, any topic) and one item from the previous session. After a long gap, the diagnostic is 3–5 overdue rows. Record each question and the answer as settled during the discussion (note if it was answered cold, needed a hint, or was corrected).
   - Main work: pick up from the current milestone in the study plan. If the session includes a practical/coding exercise or a concrete problem, capture the prompt and the approach/solution reached (or, if it's logged as a full problem via `add-problem`, note the link instead of duplicating it).
   - Wind-down: ask the user to summarize what they learned today in 2–3 sentences, and ask for their self-rating (1–5). Never fill in a rating they didn't give; log "not given" instead.
6. Log the session to `study-plans/<topic>/progress.md` using the block in `study-plans/_progress-template.md`, including the warm-up recall counts and the self-rating
7. Create `notes/<topic>/session-<N>/notes.md` from `notes/_template.md`, with `<N>` matching the session number just logged in step 6
8. Update `progress/tracker.md`: set "Last updated", apply the rule at the top of "Active Weak Areas" to every row tested today, add a row for each new miss or "To revisit" item, and update the plan's row if a milestone was completed
9. Run `node scripts/session-status.js` and fix anything listed under "Needs attention"
10. If a plan week was just completed, offer `/mock <topic>`. If the last weekly review is more than 7 days old or there are none, offer to write one from `progress/weekly-reviews/_template.md`
11. Show the files changed and ask whether to commit them as "<topic> - Session <N>"
