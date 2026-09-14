Start a structured daily study session.

Steps:
1. Read `progress/tracker.md` to identify the highest-priority topic for today
2. Read the relevant `study-plans/<topic>/progress.md` to see where the last session ended
3. Greet the user with a brief summary: "Today's focus: <topic>. Last session: <date>. You left off at: <last milestone>."
4. Ask: "Ready to continue, or do you want to switch topics?"
5. Once confirmed, begin the session, tracking as you go what will be needed for the session notes in step 7:
   - Warm-up: 2 quick recall questions on the previous session's content (use quiz-master). Record each question and the answer as settled during the discussion (note if it was answered cold, needed a hint, or was corrected).
   - Main work: pick up from the current milestone in the study plan. If the session includes a practical/coding exercise or a concrete problem, capture the prompt and the approach/solution reached (or, if it's logged as a full problem via `add-problem`, note the link instead of duplicating it).
   - Wind-down: ask the user to summarize what they learned today in 2–3 sentences
6. Log the session to `study-plans/<topic>/progress.md` with today's date, what was covered, and a self-rating (1–5)
7. Create `notes/<topic>/session-<N>/notes.md` (using `notes/_template.md`, `<N>` matching the session number just logged in step 6), with three sections:
   1. **Concepts Reviewed** — a concise, scannable list of the topics/concepts touched this session, with a short example per concept whenever one would help it click
   2. **Warm-Up: Questions & Answers** — the warm-up questions from step 5 with the answers as discussed
   3. **Practical Exercise** — the exercise/problem worked through this session, its approach/solution (or a link to the logged problem), and complexity if applicable

   This is a quick-recall index for later review, not a copy of `progress.md`'s detailed narrative log.
8. Update `progress/tracker.md` if a milestone was completed
