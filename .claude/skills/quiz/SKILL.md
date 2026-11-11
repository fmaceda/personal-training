---
name: quiz
description: Run an interactive quiz on a topic, one question at a time with adaptive difficulty, starting from overdue weak areas. Use when the user asks to be quizzed, drilled, or tested informally on a topic.
argument-hint: "<topic>"
---
Run an interactive quiz on a topic, in this conversation, one question at a time. Don't hand it to the `quiz-master` agent: a subagent can't hold a back-and-forth with the user.

Topic: $ARGUMENTS (ask if empty)

Steps:
1. Grep `study-plans/<topic>/plan.md` for the current level and week, and read the last session block of `study-plans/<topic>/progress.md`.
2. Grep the tracker's "Active Weak Areas" table for this topic's rows, and check `memory/index.md` for relevant concepts to test.
3. Ask for a starting difficulty if the level is unknown. Then mix conceptual, coding, design, and trade-off questions, starting with overdue weak areas, each on a fresh scenario rather than one already in the logs.
4. For each question:
   - Ask the user to think aloud before offering any hint
   - For coding questions, always ask: "What's the time and space complexity, and why?"
   - Don't accept a right-shaped answer with a vague mechanism: ask for the exact mechanism before scoring
   - Score the answer: Needs Work / Good / Strong, and note if a hint was used. On Needs Work, point to the relevant file in `memory/` or `topics/`
   - Raise difficulty after 2 consecutive Strong scores on a concept; lower it after 2 consecutive Needs Work scores
5. End with a summary: topics covered, scores, and recommended follow-up.
6. Ask: "Log these results to your progress file? (Y/N)"
7. If yes:
   - Add a row (date, score, weak areas flagged) to the "Quiz Results" table in `study-plans/<topic>/progress.md`, creating the table under a `## Quiz Results` heading if it's missing. Don't add a session block: a quiz isn't a session and doesn't need a notes file.
   - Apply the rule at the top of the tracker's "Active Weak Areas" to every row tested (only a Strong answer with no hint counts as a cold pass), add rows for new gaps, and set "Last updated".
