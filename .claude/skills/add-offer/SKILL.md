---
name: add-offer
description: Log a job posting to progress/job-market.md and update the Skill Demand table. Use when the user pastes or describes a job posting, or asks to record an offer or role they're considering.
argument-hint: "<pasted posting or summary>"
---
Log a job posting to `progress/job-market.md` so its requirements can guide study priorities.

Posting: $ARGUMENTS

If no posting was given, ask the user to paste it.

Steps:
1. Extract the role, company, seniority, must-have skills, and nice-to-have skills. Ask the user only for what's missing, plus their interest (High/Medium/Low). Don't infer requirements the posting doesn't state.
2. Normalize skill names to match existing rows in "Skill Demand" and existing `study-plans/` folder names (e.g. "NodeJS", "Node" → `Node.js`), so counts don't split across spellings.
3. Add a row to the "Postings" table with today's date and Status "Reviewing". Remove the empty placeholder row if it's still there.
4. Update the "Skill Demand" table: for each skill, increment its must-have or nice-to-have count, and map it to its `study-plans/` plan and that plan's status in `progress/tracker.md` (Active / Backlog / Completed), or "no plan" if none exists. Keep the table sorted by must-have count, then nice-to-have.
5. Report what changed: skills with no plan, and any backlog plan that now outranks an active one. Suggest changes to the tracker (or `/add-topic` for a skill with no plan), but don't move plans without asking.
