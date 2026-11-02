---
description: Generate a progress summary across all study plans
---
Generate a full progress summary across all active study plans.

Steps:
1. Run `node scripts/session-status.js` for the current numbers
2. Invoke the `progress-reporter` agent, passing it that output. The agent reads the files it needs itself, so don't read them here first
3. Display the report
4. Ask: "Would you like to save this as a weekly review? (saves to `progress/weekly-reviews/<YYYY-WW>.md`)"
