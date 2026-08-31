# Session Notes: SQL — Session 4

**Date**: 2026-08-21

---

## Topics Reviewed

- **`HAVING`-without-aggregate-in-`SELECT` — confirmed retained** on a fresh scenario, no hints.
  - *(see Session 3 notes for the mechanism)*
- **`LEFT JOIN` fan-out: "no match" vs. "multiple matches"** — an unmatched row does **not** cause `COUNT(*)` overcounting (it still produces exactly one output row); real overcounting comes from the right-side join key **not being unique** (genuinely multiple matches).
  - *Example*: `page_views LEFT JOIN sessions ON ...` — a page view with no matching session still counts once; a page view matching 3 session rows counts 3 times. Fix: `COUNT(DISTINCT page_views.id)`.
- **`COUNT(DISTINCT ...)` as the direct fan-out fix** — applies cleanly to a fresh problem, not just the original scenario it was learned on.
  - *Example*: `SELECT COUNT(DISTINCT user_id) FROM sessions WHERE session_date >= CURRENT_DATE - INTERVAL '30' DAY` — active users in the last 30 days, one join, no nested `GROUP BY` needed.
- **Exact match vs. substring `LIKE`** — `LIKE '%text%'` is a substring match and can wrongly include/exclude rows an exact-match requirement wouldn't.
  - *Example*: `description NOT LIKE '%boring%'` would wrongly exclude a movie described as `"not boring"`; `description <> 'boring'` is the correct exact-match filter.

---

## Flagged for Recheck
[progress.md](../../../study-plans/SQL/progress.md)

- `LEFT JOIN` fan-out / "does an unmatched row overcount?" — self-assessed as clear by wind-down but not independently re-tested; flagged for an **unprompted** recheck next session (same pattern as `NOT IN`/`NULL`, which took two sessions to fully close).
- Week 1: 7 of 8–10 Easy problems done; still need to note a recurring join pitfall in `memory/patterns/`.
