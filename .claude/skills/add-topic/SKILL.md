---
name: add-topic
description: Scaffold a new study topic: study plan, progress log, topic notes folder, and tracker entry. Use when the user wants to start learning or preparing a topic that has no folder in study-plans/ yet.
argument-hint: "<topic-name>"
---
Scaffold a new topic and study plan.

Topic: $ARGUMENTS

Steps:
1. Check for an existing plan first: compare the topic against `study-plans/` folder names case-insensitively and ignoring punctuation (e.g. "nodejs" matches `Node.js`, "csharp" matches `C-Sharp`). If one exists, stop and offer to update it with the `study-planner` agent instead. Otherwise, use the topic's usual written form as the folder name, matching the existing style (`Node.js`, `TypeScript`, `system-design`).
2. Create:
   ```
   study-plans/<topic>/
     plan.md        (from study-plans/_template.md)
     progress.md    (from study-plans/_progress-template.md, with the topic name filled in and no session blocks)
   topics/<topic>/
     README.md      (brief description of the topic and what interviews test)
   ```
3. Check `memory/index.md` and list the existing memory entries relevant to this topic.
4. Ask the user for the study-planner inputs: timeline in weeks, comfort level 1–5, target role if any, and hours per week. Then invoke the `study-planner` agent with the answers and the relevant memory entries to fill in `plan.md` and the milestone table in `progress.md`.
5. Add the topic to `progress/tracker.md` under "Backlog", or "Active Study Plans" if the user is starting it now. Set "Last updated".
6. In `progress/job-market.md`, update any "Skill Demand" row for this skill that says "no plan".
7. Confirm: "Topic '<topic>' added. Run /daily-session <topic> to start your first session."
