---
name: daily-session
description: Run a structured daily study session (warm-up recall of weak areas, main milestone work, wind-down), then log it, write session notes, and update the tracker. Use when the user wants to study, continue a plan, or start today's session.
argument-hint: "[topic]"
allowed-tools: Bash(node scripts/session-status.js)
---
Run a structured daily study session.

Topic: $ARGUMENTS (if empty, recommend one in step 1)

Keep reads small: these logs are large, so never load `progress/tracker.md` or a `progress.md` in full. Grep for the section you need, then read only those lines.

Steps:
1. Choose the topic. If one was given, use it. Otherwise read the "Active Study Plans" table and "Notes" priorities in `progress/tracker.md`, plus the "Skill Demand" table in `progress/job-market.md`, and recommend one. Prefer skills that keep appearing in job postings; if there are fewer than 3 postings logged, follow the priority note instead.
2. Find the last `### [` heading in `study-plans/<topic>/progress.md` and read only that session block. Grep `study-plans/<topic>/plan.md` for the current week's tasks.
3. Greet the user with a brief summary: "Today's focus: <topic>. Last session: <date>. You left off at: <last milestone>." If the last session in any plan was more than 14 days ago, say so and propose starting with a short diagnostic instead of the next milestone.
4. Ask: "Ready to continue, or do you want to switch topics?"
5. Once confirmed, run the session in this conversation as a Socratic tutor, tracking what the notes in step 7 will need:
   - **Warm-up**: 2 cold recall questions on fresh scenarios: the most overdue row in the tracker's "Active Weak Areas" table (oldest `Next due`, any topic) and one item from the previous session. After a long gap, the diagnostic is 3–5 overdue rows. Record each question and the answer as settled (answered cold, needed a hint, or corrected). A right-shaped answer with a vague mechanism is a hint, not a cold pass: ask for the exact mechanism before scoring it.
   - **Main work**: pick up from the current milestone in the study plan. Before explaining a concept, check `memory/index.md` and point to the existing file if there is one. If the session includes a coding exercise or concrete problem, capture the prompt and the approach reached (or, if it's logged with `/add-problem`, note the link instead of duplicating it).
   - **Wind-down**: ask the user to summarize what they learned in 2–3 sentences (teach-back), and ask for a self-rating (1–5). Never fill in a rating they didn't give; log "not given" instead.
6. Log the session to `study-plans/<topic>/progress.md` using the block in `study-plans/_progress-template.md` (heading `### [YYYY-MM-DD] Session <N>`, which `scripts/session-status.js` parses), including the warm-up recall counts and the self-rating. Tick any milestone completed.
7. Create `notes/<topic>/session-<N>/notes.md` from `notes/_template.md`, with `<N>` matching the session number just logged.
8. Update `progress/tracker.md`: set "Last updated", apply the rule at the top of "Active Weak Areas" to every row tested today, add a row for each new miss or "To revisit" item, and update the plan's row (% complete, last session) in "Active Study Plans".
9. If a new cross-topic concept came up, suggest a `memory/concepts/` or `memory/patterns/` entry. Don't add it unasked.
10. Run `node scripts/session-status.js` and fix anything listed under "Needs attention".
11. If a plan week was just completed, offer `/mock <topic>`. If the last weekly review is more than 7 days old or there are none, offer `/review-progress` to write one.
12. Show the files changed and ask whether to commit them as "<topic> - Session <N>".
