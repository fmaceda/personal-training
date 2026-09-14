# Session Notes: SQL — Session 5

**Date**: 2026-08-21

---

## 1. Concepts Reviewed

- **`LEFT JOIN` fan-out — confirmed retained** on a new products/categories scenario: "0 or 1 category → 1 row, no overcount" vs. "3 categories → 3 rows, the real overcount driver."
  - *(see Session 4 notes for the mechanism)*
- **Exact match vs. `LIKE` — confirmed retained** on a new tickets/status scenario, no hints.
  - *(see Session 4 notes for the mechanism)*
- **Self-join + date arithmetic for day-over-day comparisons** — join a table to itself on a date offset; two common bugs: an ambiguous unqualified column when both aliases share a name, and getting the `INTERVAL` arithmetic direction backwards.
  - *Example*: `SELECT today.id FROM weather today JOIN weather yesterday ON today.recordDate = yesterday.recordDate + INTERVAL '1' DAY WHERE today.temp > yesterday.temp` — note `today.id` (qualified) and `+ INTERVAL '1' DAY` (yesterday's date plus one day equals today's date, not minus).
- **When dropping unmatched rows is correct vs. a bug** — an inner/self-join naturally excludes rows with no comparison data (e.g. the first day with no "yesterday"), which is *correct* here — contrast with the Session 4 `page_views` scenario, where dropping unmatched rows would have undercounted a true total.
  - *(no example beyond the two contrasted scenarios above)*

---

## 2. Warm-Up: Questions & Answers

- **Q**: (Unprompted recheck, products/categories scenario) Does an unmatched row cause overcounting after a `LEFT JOIN`? What about a product matching 3 categories?
  **A**: A product with 0 or 1 matching category produces 1 row (no overcount); a product matching 3 categories produces 3 rows — that's the actual overcount driver, not the unmatched case. *(Correct and precise, no hints — both Session 4 gaps now genuinely closed out, independently re-verified.)*
- **Q**: (Unprompted recheck, tickets/status scenario) Is `LIKE '%text%'` the right filter for an exact-match status requirement (e.g. excluding `'Resolved'`)?
  **A**: No — use exact equality/inequality (`status <> 'Resolved'`), not a substring `LIKE`. *(Correct on the first pass, no hints.)*

---

## 3. Practical Exercise

- **Prompt**: Rising Temperature (final Week 1 Easy problem) — self-join + date arithmetic to find days with a higher temperature than the previous day.
- **Approach/Solution**: Asked a strong clarifying question upfront about dates with no prior-day row, correctly reasoning those should be excluded (tying it back to the warm-up's `LEFT` vs. `INNER` join distinction: here, dropping unmatched rows is the *correct* behavior, unlike the earlier `page_views` total-count scenario). Initial query had two bugs, both self-corrected after guided questions: an ambiguous unqualified `id` column (two aliased copies of the same table both have `id`) fixed to `today.id`; and a reversed date-arithmetic direction (`today.recordDate = yesterday.recordDate - INTERVAL '1' DAY` actually placed "yesterday" a day *after* "today") fixed to `+ INTERVAL '1' DAY`.

---

## Flagged for Recheck
[progress.md](../../../study-plans/SQL/progress.md)

- None flagged — all warm-up items closed cleanly, both main-work bugs self-corrected once flagged.
- **Week 1 complete.** Next: Week 2 — aggregation, subqueries & CTEs.
