# Session Notes: SQL — Session 2

**Date**: 2026-08-13

---

## Topics Reviewed

- **Fan-out pitfall generalizes to multi-join scenarios** — joining the same table off two different one-to-many relationships multiplies rows (a cross-product effect), fixed the same way: pre-aggregate each side before joining.
  - *Example*: `customers` joined to both `orders` and `reviews` — a customer with 5 orders and 3 reviews produces 15 joined rows, not 8; pre-aggregate each with `COALESCE(...)` before joining.
- **`NOT IN`/`NULL`-poisoning depends on the specific *returned* column, not any `NULL` in the table** — a `NULL` elsewhere in the table (in a column the subquery doesn't select) is irrelevant.
  - *Example*: `WHERE id NOT IN (SELECT project_id FROM assignments)` only breaks if `project_id` itself has a `NULL` row — a `NULL` in `assignments.employee_id` doesn't matter here.
- **`WHERE` vs. `HAVING`** — `HAVING` filters an aggregate computed *in this query*; `WHERE` filters any already-computed column, whether raw or pre-aggregated by a subquery.
  - *Example*: `SELECT dept, AVG(salary) FROM emp GROUP BY dept HAVING AVG(salary) > 50000` — `HAVING` needed because the aggregate is computed here; `WHERE avg_salary > 50000` would work against a subquery that already has that column.
- **Common query bug chain** — a stray semicolon can silently terminate a query before `HAVING`; a plain (non-aggregated) column in `SELECT` needs to be in `GROUP BY`; applying `AVG()` on top of an already-`SUM`'d subquery column silently computes the wrong number instead of erroring.
  - *(no example — debugging checklist, see build in `progress.md` for the concrete query)*

---

## Flagged for Recheck
[progress.md](../../../study-plans/SQL/progress.md)

- `NOT IN`/`NULL` mechanism took two passes this session — worth one more spaced check before calling it fully resolved.
- Week 1 open tasks: 8–10 Easy problems on filtering/joins (only 3 done across 2 sessions), further drill on `WHERE` vs. `HAVING` if it resurfaces as shaky.
