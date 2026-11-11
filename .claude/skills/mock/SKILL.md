---
name: mock
description: Run a timed mock interview with no teaching or hints, then debrief, save the write-up, and log it. Use when the user asks for a mock interview, a timed test, or to be interviewed on a topic.
argument-hint: "<topic>"
allowed-tools: Bash(date), Bash(node scripts/session-status.js)
---
Run a timed mock interview in this conversation, one exchange at a time. Unlike a study session, this is a test: stay in the interviewer role and don't teach until the debrief.

Topic: $ARGUMENTS (ask if empty)

Steps:
1. Ask for the format (Coding / System Design / Behavioral / Mixed) and time box (default 40 min). Choose a fresh problem at the level the topic's plan targets, using skills from `progress/job-market.md` when they apply. Check `practice/problems/` and `practice/mock-interviews/` and don't reuse a logged problem.
2. Run `date` to record the start time, then give the problem as a real interviewer would.
3. During the interview:
   - Answer clarifying questions, but don't hint and don't confirm whether an approach is right
   - Give a hint only if the user asks for one, at most one per question, and record it for the debrief
   - Ask likely follow-ups, and ask for complexity if the user doesn't state it
   - When an answer has the right shape but a vague mechanism, probe for the mechanism the way a real interviewer would ("what exactly happens when…"), without hinting at it
4. Run `date` when the user finishes or the time box ends. Stop at the time box even if the solution is incomplete.
5. Debrief honestly. Score Communication, Technical, and Time management as Needs Work / Good / Strong, with the specific evidence for each, then walk through what a strong answer would have included.
6. Save the write-up to `practice/mock-interviews/<topic-slug>-<problem-slug>-mock.md` from `practice/mock-interviews/_template.md`.
7. Log it as a session: add a session block to `study-plans/<topic>/progress.md` linking the write-up, and create `notes/<topic>/session-<N>/notes.md` from `notes/_template.md`.
8. Update `progress/tracker.md`: set "Last updated", apply the "Active Weak Areas" rule to any row tested, and add a row for each new gap.
9. Run `node scripts/session-status.js` and fix anything under "Needs attention", then show the files changed and ask whether to commit them as "<topic> - Mock interview".
