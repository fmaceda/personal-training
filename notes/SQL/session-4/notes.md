# Session Notes: SQL — Session 4

**Date**: 2026-08-21

---

## 1. Concepts Reviewed

- **`HAVING`-without-aggregate-in-`SELECT` — confirmed retained** on a fresh scenario, no hints.
  - *(see Session 3 notes for the mechanism)*
- **`LEFT JOIN` fan-out: "no match" vs. "multiple matches"** — an unmatched row does **not** cause `COUNT(*)` overcounting (it still produces exactly one output row); real overcounting comes from the right-side join key **not being unique** (genuinely multiple matches).
  - *Example*: `page_views LEFT JOIN sessions ON ...` — a page view with no matching session still counts once; a page view matching 3 session rows counts 3 times. Fix: `COUNT(DISTINCT page_views.id)`.
- **`COUNT(DISTINCT ...)` as the direct fan-out fix** — applies cleanly to a fresh problem, not just the original scenario it was learned on.
  - *Example*: `SELECT COUNT(DISTINCT user_id) FROM sessions WHERE session_date >= CURRENT_DATE - INTERVAL '30' DAY` — active users in the last 30 days, one join, no nested `GROUP BY` needed.
- **Exact match vs. substring `LIKE`** — `LIKE '%text%'` is a substring match and can wrongly include/exclude rows an exact-match requirement wouldn't.
  - *Example*: `description NOT LIKE '%boring%'` would wrongly exclude a movie described as `"not boring"`; `description <> 'boring'` is the correct exact-match filter.

---

## 2. Warm-Up: Questions & Answers

- **Q**: (Unprompted recheck, "Reservations" scenario) Does `HAVING` require its aggregate to appear in `SELECT`?
  **A**: No — `HAVING` can filter on an aggregate that isn't projected in `SELECT`. Confirms the Session 3 item is genuinely retained, not just understood in the moment. *(Nailed cold, no hints.)*
- **Q**: A colleague claims that an unmatched `session_id` causes `COUNT(*)` to overcount after a `LEFT JOIN` — is that correct?
  **A**: No — unmatched rows don't cause overcounting (each `page_views` row still produces exactly one output row); real fan-out overcounting comes from the right-side join key **not being unique** (multiple matches), fixed with `COUNT(DISTINCT left_table.id)`. *(Initially agreed with the incorrect claim and proposed fixes — `INNER JOIN`, `COUNT(sessions.id)` — that would have undercounted by dropping legitimate unmatched rows; a genuine misdiagnosis of "no match" vs. "multiple matches," requiring direct correction. Left as an open gap at the user's request rather than drilled further; self-reported clarity by wind-down but not independently re-verified this session — see "Flagged for Recheck.")*

---

## 3. Practical Exercise

Two Week 1 Easy problems were worked through this session (not logged as separate full problem write-ups):

- **Prompt**: User Activity for the Past 30 Days I — count distinct active users over a rolling 30-day window.
  **Approach/Solution**: First pass solved correctly but via an unnecessarily complex double-`GROUP BY` subquery with a redundant `HAVING COUNT(session_id) > 0`; simplified, after a nudge, directly to `COUNT(DISTINCT user_id)` in a single query — applying the warm-up #2 fix (`COUNT(DISTINCT ...)`) to a brand-new problem within the same session.

- **Prompt**: Not Boring Movies — filter out movies described as "boring" using an exact-match requirement.
  **Approach/Solution**: Initial `description NOT LIKE '%boring%'` was too broad (substring match instead of exact equality; would have wrongly excluded a movie described as `"not boring"`); corrected to `description <> 'boring'` after being shown the concrete counterexample.

---

## Flagged for Recheck
[progress.md](../../../study-plans/SQL/progress.md)

- `LEFT JOIN` fan-out / "does an unmatched row overcount?" — self-assessed as clear by wind-down but not independently re-tested; flagged for an **unprompted** recheck next session (same pattern as `NOT IN`/`NULL`, which took two sessions to fully close).
- Week 1: 7 of 8–10 Easy problems done; still need to note a recurring join pitfall in `memory/patterns/`.
