# Session Notes: SQL — Session 5

**Date**: 2026-08-21

---

## Topics Reviewed

- **`LEFT JOIN` fan-out — confirmed retained** on a new products/categories scenario: "0 or 1 category → 1 row, no overcount" vs. "3 categories → 3 rows, the real overcount driver."
  - *(see Session 4 notes for the mechanism)*
- **Exact match vs. `LIKE` — confirmed retained** on a new tickets/status scenario, no hints.
  - *(see Session 4 notes for the mechanism)*
- **Self-join + date arithmetic for day-over-day comparisons** — join a table to itself on a date offset; two common bugs: an ambiguous unqualified column when both aliases share a name, and getting the `INTERVAL` arithmetic direction backwards.
  - *Example*: `SELECT today.id FROM weather today JOIN weather yesterday ON today.recordDate = yesterday.recordDate + INTERVAL '1' DAY WHERE today.temp > yesterday.temp` — note `today.id` (qualified) and `+ INTERVAL '1' DAY` (yesterday's date plus one day equals today's date, not minus).
- **When dropping unmatched rows is correct vs. a bug** — an inner/self-join naturally excludes rows with no comparison data (e.g. the first day with no "yesterday"), which is *correct* here — contrast with the Session 4 `page_views` scenario, where dropping unmatched rows would have undercounted a true total.
  - *(no example beyond the two contrasted scenarios above)*

---

## Flagged for Recheck
[progress.md](../../../study-plans/SQL/progress.md)

- None flagged — all warm-up items closed cleanly, both main-work bugs self-corrected once flagged.
- **Week 1 complete.** Next: Week 2 — aggregation, subqueries & CTEs.
