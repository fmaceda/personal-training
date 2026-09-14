# Session Notes: SQL — Session 3

**Date**: 2026-08-21

---

## 1. Concepts Reviewed

- **`NOT IN`/`NULL` poisoning — confirmed retained** — correctly generalized unprompted on a spaced recheck (mechanism depends specifically on `NULL`s in the subquery's *returned* column).
  - *(see Session 2 notes for the mechanism)*
- **`HAVING` doesn't require its aggregate to appear in `SELECT`** — `HAVING COUNT(id) > 1` works standalone; a subquery + `WHERE` pattern is only needed when the aggregate must be reused, derived further, or joined against another table.
  - *Example*: `SELECT email FROM users GROUP BY email HAVING COUNT(id) > 1` — no subquery needed to find duplicate emails.
- **Self-join for row-to-row comparisons** — join a table to itself (typically aliased twice) to compare related rows, e.g. an employee to their manager.
  - *Example*: `SELECT e.name FROM employees e LEFT JOIN employees m ON e.manager_id = m.id WHERE e.salary > m.salary` — employees earning more than their manager.
- **Redundant `NULL` guards get filtered automatically** — `salary > NULL` already evaluates to `UNKNOWN` (filtered out by `WHERE`), so an explicit `IS NOT NULL` guard alongside it is often unnecessary — same `UNKNOWN`-propagation mechanism as the `NOT IN` case.
  - *Example*: `WHERE e.salary > m.salary` already excludes rows where `m.salary IS NULL`; adding `AND m.salary IS NOT NULL` is redundant.

---

## 2. Warm-Up: Questions & Answers

- **Q**: (Spaced recheck) Does `NOT IN`/`NULL` poisoning depend on a `NULL` anywhere in the table, or specifically on a `NULL` in the subquery's returned column?
  **A**: Specifically the subquery's returned column — correctly generalized unprompted this time, confirming the mechanism from Session 2. *(Nailed cold, no hints.)*
- **Q**: Given a query with `WHERE` referencing an aggregate alias positioned after `GROUP BY`, what's wrong with it, and how does `WHERE` vs. `HAVING` apply here?
  **A**: Correctly diagnosed the issue and precisely articulated the distinction — `WHERE` filters an already-precomputed value (e.g. via a subquery), while `HAVING` filters an aggregate computed in this query. *(Nailed cold, no hints.)*

---

## 3. Practical Exercise

Two Week 1 Easy problems were worked through this session (not logged as separate full problem write-ups):

- **Prompt**: Duplicate Emails — find emails that appear more than once.
  **Approach/Solution**: Correct `GROUP BY` + filter-on-count logic. The initial subquery was missing a required alias (fixed once flagged). Surfaced and corrected a misconception that `HAVING` requires its aggregate to appear in `SELECT` — realized `HAVING COUNT(id) > 1` alone (no subquery needed) is sufficient and more idiomatic here.

- **Prompt**: Employees Earning More Than Their Managers — find employees whose salary exceeds their manager's.
  **Approach/Solution**: Correct self-join using `LEFT JOIN`. On questioning, identified an `IS NOT NULL` guard as redundant since `salary > NULL` evaluates to `UNKNOWN` and gets filtered by `WHERE` regardless — tied the reasoning back to the same `UNKNOWN`-propagation mechanism as the `NOT IN` warm-up.

---

## Flagged for Recheck
[progress.md](../../../study-plans/SQL/progress.md)

- `NOT IN`/`NULL` poisoning — resolved, no further action needed.
- "`HAVING` needs the aggregate in `SELECT`" misconception was corrected today but is fresh — worth an unprompted check next session to confirm retention.
