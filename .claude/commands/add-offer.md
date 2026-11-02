---
description: Log a job posting and update skill demand
argument-hint: "<pasted posting or summary>"
---
Log a job posting to `progress/job-market.md` so its requirements can guide study priorities.

Usage: /add-offer <pasted posting or summary>

Steps:
1. Extract the role, seniority, must-have skills, and nice-to-have skills. Ask the user only for what's missing, plus their interest (High/Medium/Low). Don't infer requirements the posting doesn't state.
2. Add a row to the "Postings" table.
3. Update the "Skill Demand" table: for each skill, count must-have and nice-to-have mentions, and map it to its `study-plans/` plan and status, or "no plan" if none exists.
4. Report what changed: skills with no plan, and any backlog plan that now outranks an active one. Suggest changes to the tracker, but don't move plans without asking.
