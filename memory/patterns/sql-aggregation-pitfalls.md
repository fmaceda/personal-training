# SQL Aggregation Pitfalls

**Type**: Pattern
**Referenced by**: SQL

---

## `WHERE` vs `HAVING`

- `WHERE` filters rows **before** grouping/aggregation happens — it can only reference raw columns or values already computed prior to this query (e.g. a column from a pre-aggregated subquery/CTE).
- `HAVING` filters groups **after** aggregation — it can reference an aggregate computed in this query (`COUNT`, `SUM`, `AVG`, ...).
- Clause order is fixed: `WHERE` comes **before** `GROUP BY`; `HAVING` comes **after** it. `SELECT ... FROM ... GROUP BY ... WHERE ...` is a syntax error regardless of what you're filtering on.

```sql
-- WRONG: WHERE can't reference an aggregate, and it's in the wrong position
SELECT region, SUM(amount) AS total
FROM sales
GROUP BY region
WHERE total > 10000;

-- RIGHT: HAVING filters the aggregate, after grouping
SELECT region, SUM(amount) AS total
FROM sales
GROUP BY region
HAVING SUM(amount) > 10000;
```

**Rule of thumb**: if the filter needs a value that only exists *because* this query grouped/aggregated, it's `HAVING`. If the filter is on an already-existing column — raw, or already computed by an inner subquery/CTE — it's `WHERE`.

---

## Misconception: "`HAVING` needs its aggregate in `SELECT`"

`HAVING` filters on an aggregate **computed during grouping**, independent of what's actually projected in the `SELECT` list. The aggregate does not need to appear as an output column.

```sql
-- Returns ONLY `email` — no COUNT column needed in SELECT, and no subquery required
SELECT email
FROM Person
GROUP BY email
HAVING COUNT(id) > 1;
```

A common overcorrection is reaching for a subquery + `WHERE` instead:
```sql
-- Unnecessarily complex for this case
SELECT sub.email
FROM (SELECT email, COUNT(id) AS cnt FROM Person GROUP BY email) AS sub
WHERE sub.cnt > 1;
```
This isn't *wrong*, just more machinery than needed. The subquery+`WHERE` pattern earns its keep when:
- The aggregate needs to be **reused** multiple times (in `SELECT` and the filter) without recomputing it
- The filter needs something **derived from** the aggregate (e.g. a window-function ratio)
- The aggregated result needs to be **joined** against another table before filtering further

If none of those apply, prefer plain `HAVING` — it's simpler and more idiomatic.

---

## Double-Aggregating a Pre-Aggregated Column

Applying an aggregate function on top of a subquery column that's *already* the result of an aggregate silently computes the wrong number — it doesn't error, it just averages/sums the wrong thing.

```sql
-- BUG: order_totals.total is already a SUM per customer;
-- AVG() here averages those per-customer sums, not per-order amounts
SELECT AVG(total)
FROM (
    SELECT customer_id, SUM(amount) AS total
    FROM orders
    GROUP BY customer_id
) order_totals;
```
Always check what a subquery/CTE column already represents before wrapping another aggregate around it — "average of sums" and "average of raw values" are different numbers and SQL won't warn you.

---

## `COUNT(*)` vs `COUNT(column)`

- `COUNT(*)` counts rows, including a `LEFT JOIN`'s placeholder (all-`NULL`) row when there's no match.
- `COUNT(column)` counts non-`NULL` values in that column — correctly excludes the placeholder row.

```sql
-- Overcounts if some customers have zero orders (LEFT JOIN placeholder row is counted)
SELECT c.name, COUNT(*) AS order_count
FROM customers c
LEFT JOIN orders o ON c.id = o.customer_id
GROUP BY c.name;

-- Correct: NULL o.id from unmatched rows isn't counted
SELECT c.name, COUNT(o.id) AS order_count
FROM customers c
LEFT JOIN orders o ON c.id = o.customer_id
GROUP BY c.name;
```

---

## Common Mistakes
- Trying to filter an aggregate with `WHERE` instead of `HAVING`
- Assuming `HAVING` requires its aggregate to be in the `SELECT` list (it doesn't)
- Reaching for a subquery+`WHERE` when plain `HAVING` would do
- Applying an aggregate on top of an already-aggregated subquery/CTE column without checking what it represents
- Using `COUNT(*)` when a `LEFT JOIN` placeholder row would inflate the count
- A stray semicolon or misplaced clause silently truncating a query before `HAVING`/`ORDER BY` is even reached
