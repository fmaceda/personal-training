Generate a full progress summary across all active study plans.

Invokes the `progress-reporter` agent with full context.

Steps:
1. Read `progress/tracker.md`
2. Read all `study-plans/*/progress.md` files
3. Read `progress/weekly-reviews/` for the last 2 entries
4. Pass all data to the `progress-reporter` agent
5. Display the report
6. Ask: "Would you like to save this as a weekly review? (saves to `progress/weekly-reviews/<YYYY-WW>.md`)"
