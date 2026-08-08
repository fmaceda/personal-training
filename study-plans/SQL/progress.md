# Progress Log: SQL

---

## Session Log

### [2026-08-07] Session 1
**Duration**: 2 hours

**Covered**:
- Fan-out (duplicate-row) pitfall in one-to-many joins — why pre-aggregating the many-side before joining avoids row inflation
- `NULL` behavior in joins/filters — `NULL = NULL` evaluates to `UNKNOWN`, not `TRUE`, and `WHERE`/`ON` treat `UNKNOWN` as `FALSE`
- `COUNT(*)` vs `COUNT(column)` on a `LEFT JOIN` placeholder row (`COUNT(*)` counts the placeholder row; `COUNT(column)` correctly excludes it via `NULL`)
- `NOT IN` vs `NOT EXISTS` for anti-joins — a single `NULL` in a `NOT IN` subquery silently poisons the *entire* result to empty; `NOT EXISTS` is NULL-safe by construction

**Problems solved**:
| Problem | Difficulty | Result | Notes |
|---|---|---|---|
| Customer order count (LEFT JOIN, keep zero-order customers) | Easy | ✅ | Solved via CTE pre-aggregation, and again via direct `LEFT JOIN` + `GROUP BY` + `COUNT(o.customer_id)` |
| Employees with no project assignments (`NOT IN` vs `NOT EXISTS`, NULL trap) | Easy/Med | ✅ (after 1 hint) | First `NOT IN` attempt returned an empty set due to a `NULL` in the subquery; fixed both via `IS NOT NULL` filter and via `NOT EXISTS` |

**Self-rating** (1–5): 5

**Key takeaway**: Learned the fan-out (duplicate-row) pitfall and how to handle it, plus NULL behavior in joins/anti-joins — specifically how a single NULL can silently make a query fail or return a wrong/empty result instead of erroring.

**To revisit**: Warm-up instincts were initially wrong on both counts (assumed LEFT JOIN row count is bounded by the left table; assumed `NULL = NULL` is `TRUE`) — corrected during the session, but worth a quick recall check next session to confirm it stuck.

---

## Milestone Tracker
| Milestone | Target Date | Done |
|---|---|---|
| Week 1 complete | | [ ] |
| Week 2 complete | | [ ] |

---

## Quiz Results
| Date | Score | Weak areas flagged |
|---|---|---|
| 2026-08-07 | 0/2 on warm-up (both corrected during session) | Fan-out row inflation in `LEFT JOIN`; `NULL` comparison semantics (`UNKNOWN` truth value) |
