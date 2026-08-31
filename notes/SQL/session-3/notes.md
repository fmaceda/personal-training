# Session Notes: SQL — Session 3

**Date**: 2026-08-21

---

## Topics Reviewed

- **`NOT IN`/`NULL` poisoning — confirmed retained** — correctly generalized unprompted on a spaced recheck (mechanism depends specifically on `NULL`s in the subquery's *returned* column).
  - *(see Session 2 notes for the mechanism)*
- **`HAVING` doesn't require its aggregate to appear in `SELECT`** — `HAVING COUNT(id) > 1` works standalone; a subquery + `WHERE` pattern is only needed when the aggregate must be reused, derived further, or joined against another table.
  - *Example*: `SELECT email FROM users GROUP BY email HAVING COUNT(id) > 1` — no subquery needed to find duplicate emails.
- **Self-join for row-to-row comparisons** — join a table to itself (typically aliased twice) to compare related rows, e.g. an employee to their manager.
  - *Example*: `SELECT e.name FROM employees e LEFT JOIN employees m ON e.manager_id = m.id WHERE e.salary > m.salary` — employees earning more than their manager.
- **Redundant `NULL` guards get filtered automatically** — `salary > NULL` already evaluates to `UNKNOWN` (filtered out by `WHERE`), so an explicit `IS NOT NULL` guard alongside it is often unnecessary — same `UNKNOWN`-propagation mechanism as the `NOT IN` case.
  - *Example*: `WHERE e.salary > m.salary` already excludes rows where `m.salary IS NULL`; adding `AND m.salary IS NOT NULL` is redundant.

---

## Flagged for Recheck
[progress.md](../../../study-plans/SQL/progress.md)

- `NOT IN`/`NULL` poisoning — resolved, no further action needed.
- "`HAVING` needs the aggregate in `SELECT`" misconception was corrected today but is fresh — worth an unprompted check next session to confirm retention.
