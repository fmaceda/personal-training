Start an interactive quiz session on a topic.

Usage: /quiz <topic>

Steps:
1. Check `study-plans/<topic>/progress.md` for current level and recent weak spots
2. Check `memory/index.md` for relevant concepts to test
3. Invoke the `quiz-master` agent with context:
   - Topic
   - Current level (from study plan)
   - Weak areas flagged in recent session logs
4. Run the quiz session (quiz-master handles the flow)
5. After the session ends, ask: "Log these results to your progress file? (Y/N)"
6. If yes, append a quiz summary to `study-plans/<topic>/progress.md`
