---
description: Start an interactive quiz session on a topic
argument-hint: "<topic>"
---
Start an interactive quiz session on a topic. Run it in this conversation, one question at a time, not in a subagent: a subagent can't hold a back-and-forth with the user.

Usage: /quiz <topic>

Steps:
1. Grep `study-plans/<topic>/plan.md` for the current level, and read the last session block of `study-plans/<topic>/progress.md`
2. Grep the tracker's "Active Weak Areas" table for this topic's rows, and check `memory/index.md` for relevant concepts to test
3. Ask the user for a starting difficulty if the level is unknown, then mix conceptual, coding, design, and trade-off questions, starting with overdue weak areas
4. For each question:
   - Ask the user to think aloud before offering any hint
   - For coding questions, always ask: "What's the time and space complexity?"
   - Score the answer: Needs Work / Good / Strong. On Needs Work, point to the relevant file in `memory/` or `topics/`
   - Raise difficulty after 2 consecutive Strong scores on a concept; lower it after 2 consecutive Needs Work scores
5. End with a summary: topics covered, scores, and recommended follow-up
6. Ask: "Log these results to your progress file? (Y/N)"
7. If yes, append a quiz summary to `study-plans/<topic>/progress.md` and apply the rule at the top of the tracker's "Active Weak Areas" to every row tested
