# Session Notes: SQL — Session 1

**Date**: 2026-08-07

---

## 1. Concepts Reviewed

- **Fan-out (duplicate-row) pitfall in one-to-many joins** — joining to a "many" side without pre-aggregating first inflates row counts.
  - *Example*: joining `customers` to `orders` directly and then `COUNT`ing gives a customer with 3 orders a count of 3 rows before any aggregation — pre-aggregate `orders` by `customer_id` first, or `GROUP BY` after the join.
- **`NULL` behavior in joins/filters** — `NULL = NULL` evaluates to `UNKNOWN`, not `TRUE`; `WHERE`/`ON` treat `UNKNOWN` as `FALSE`.
  - *Example*: `SELECT * FROM t WHERE some_col = NULL` never matches any row, even ones where `some_col IS NULL` — you need `WHERE some_col IS NULL`.
- **`COUNT(*)` vs. `COUNT(column)` on a `LEFT JOIN` placeholder row** — `COUNT(*)` counts the placeholder (all-`NULL`) row from an unmatched `LEFT JOIN`; `COUNT(column)` correctly excludes it because the column itself is `NULL`.
  - *Example*: `LEFT JOIN orders o ON ...` then `COUNT(*)` counts a customer with zero orders as 1; `COUNT(o.id)` correctly counts them as 0.
- **`NOT IN` vs. `NOT EXISTS` for anti-joins** — a single `NULL` in a `NOT IN` subquery's result silently poisons the *entire* outer query to an empty result; `NOT EXISTS` is `NULL`-safe by construction.
  - *Example*: `WHERE id NOT IN (SELECT manager_id FROM employees)` returns zero rows if even one `manager_id` is `NULL`; `WHERE NOT EXISTS (SELECT 1 FROM employees e WHERE e.manager_id = outer.id)` is safe.

---

## 2. Warm-Up: Questions & Answers

*(No warm-up — first session in this plan.)*

---

## 3. Practical Exercise

Two problems were solved this session, both logged as full problem write-ups:

- **Prompt**: Customer order count — return every customer's name with their total order count, keeping customers with zero orders (count `0`) instead of dropping them.
  **Approach/Solution**: See [../../../practice/problems/sql-customer-order-count.md](../../../practice/problems/sql-customer-order-count.md) for the full approach, both solutions (CTE pre-aggregation and direct `LEFT JOIN` + `GROUP BY`), and complexity analysis.

- **Prompt**: Employees with no project assignments — find all employees never assigned to any project, where the `assignments` table contains a row with a `NULL` `employee_id`.
  **Approach/Solution**: See [../../../practice/problems/sql-employees-no-assignments.md](../../../practice/problems/sql-employees-no-assignments.md) for the full approach (a failed `NOT IN` first attempt, then two working fixes: a `NULL`-filtered `NOT IN` and a `NOT EXISTS` rewrite) and complexity analysis.

---

## Flagged for Recheck
[progress.md](../../../study-plans/SQL/progress.md)

- Warm-up instincts were initially wrong on both fan-out row counts and `NULL = NULL` semantics — corrected during the session, worth a quick recall check next session.
