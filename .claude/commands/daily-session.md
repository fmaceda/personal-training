Start a structured daily study session.

Steps:
1. Read `progress/tracker.md` to identify the highest-priority topic for today
2. Read the relevant `study-plans/<topic>/progress.md` to see where the last session ended
3. Greet the user with a brief summary: "Today's focus: <topic>. Last session: <date>. You left off at: <last milestone>."
4. Ask: "Ready to continue, or do you want to switch topics?"
5. Once confirmed, begin the session:
   - Warm-up: 2 quick recall questions on the previous session's content (use quiz-master)
   - Main work: Pick up from the current milestone in the study plan
   - Wind-down: Ask the user to summarize what they learned today in 2–3 sentences
6. Log the session to `study-plans/<topic>/progress.md` with today's date, what was covered, and a self-rating (1–5)
7. Update `progress/tracker.md` if a milestone was completed
