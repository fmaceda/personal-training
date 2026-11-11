---
name: review-progress
description: Generate a progress report across all study plans via the progress-reporter agent, and optionally save it as a weekly review. Use when the user asks how they're doing, what to study next, or for a weekly review.
allowed-tools: Bash(node scripts/session-status.js)
---
Generate a full progress summary across all active study plans.

Steps:
1. Run `node scripts/session-status.js` for the current numbers.
2. Invoke the `progress-reporter` agent, passing it that output. The agent reads the files it needs itself, so don't read them here first.
3. Display the report.
4. Ask: "Would you like to save this as a weekly review? (saves to `progress/weekly-reviews/<YYYY-WW>.md`)". `WW` is the ISO week number, zero-padded (e.g. `2026-46`).
5. If yes, write it from `progress/weekly-reviews/_template.md`, filling the template's sections from the report. Ask the user for any reflective section the report can't answer instead of inventing it.
