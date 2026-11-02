---
description: Scaffold a new topic and study plan
argument-hint: "<topic-name>"
---
Scaffold a new topic and study plan.

Usage: /add-topic <topic-name>

Steps:
1. Create the following folder structure:
   ```
   study-plans/<topic-name>/
     plan.md        (from study-plans/_template.md)
     progress.md    (initialized with today's date, no sessions yet)
   topics/<topic-name>/
     README.md      (brief description of the topic and what interviews test)
   ```
2. Check `memory/index.md` — list any existing memory entries relevant to this topic
3. Ask the user for the study-planner inputs (timeline, comfort level 1–5, target role if any, hours per week), then invoke the `study-planner` agent with the answers to fill in `study-plans/<topic-name>/plan.md`
4. Add the new topic to `progress/tracker.md` under "Backlog" (or "Active Study Plans" if the user is starting it now)
5. Confirm: "Topic '<topic-name>' added. Run /daily-session to start your first session."
