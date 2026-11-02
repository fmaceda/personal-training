---
description: Run a timed mock interview with no hints
argument-hint: "<topic>"
---
Run a timed mock interview in this conversation, one exchange at a time. Unlike a study session, this is a test: stay in the interviewer role, and don't teach.

Usage: /mock <topic>

Steps:
1. Ask for the format (Coding / System Design / Behavioral / Mixed) and time box (default 40 min). Choose a fresh problem at the level the topic's plan targets, using skills from `progress/job-market.md` when they apply. Don't reuse a logged problem.
2. Run `date` to record the start time, then give the problem as a real interviewer would.
3. During the interview:
   - Answer clarifying questions, but give no hints and don't confirm whether an approach is right
   - If the user is completely stuck, offer one hint only if they ask, and record it as a hint in the debrief
   - Ask likely follow-ups, and ask for complexity if the user doesn't state it
4. Run `date` when the user finishes or the time box ends. Stop at the time box even if the solution is incomplete.
5. Debrief honestly. Score Communication, Technical, and Time management on Needs Work / Good / Strong, with the specific evidence for each, then walk through what a strong answer would have included.
6. Save the result to `practice/mock-interviews/<topic>-<slug>-mock.md` from `practice/mock-interviews/_template.md`.
7. Update the tracker's "Active Weak Areas": apply its rule to any row tested, and add a row for each new gap.
