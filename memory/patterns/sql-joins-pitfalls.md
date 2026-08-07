# SQL Joins & Pitfalls

**Type**: Pattern  
**Referenced by**: SQL

---

## Join Type Reference

| Join | Returns |
|---|---|
| `INNER JOIN` | Only rows with a match in **both** tables |
| `LEFT JOIN` | All rows from left + matched rows from right (NULL if no match) |
| `RIGHT JOIN` | All rows from right + matched rows from left (NULL if no match) |
| `FULL OUTER JOIN` | All rows from both tables (NULL where no match on either side) |
| `CROSS JOIN` | Cartesian product — every row from left × every row from right |
| Self Join | A table joined to itself (use aliases) |

**Rule of thumb**: Default to `LEFT JOIN` when you want to keep all records from the primary table and surface missing relationships as NULLs.

---

## Fan-Out (Duplicate Row) Pitfall

**The problem**: joining a one-to-many relationship without aggregating inflates row counts.

```sql
-- orders has multiple rows per customer_id
-- This SUM will be wrong if a customer has 3 orders:
-- the customer row is duplicated 3x before summing
SELECT c.name, SUM(o.amount) AS total
FROM customers c
JOIN orders o ON c.id = o.customer_id  -- fan-out here
JOIN payments p ON o.id = p.order_id   -- fan-out compounds
GROUP BY c.name;
```

**Fixes**:
1. Aggregate the many-side **before** joining:
```sql
WITH order_totals AS (
    SELECT customer_id, SUM(amount) AS total
    FROM orders
    GROUP BY customer_id
)
SELECT c.name, ot.total
FROM customers c
LEFT JOIN order_totals ot ON c.id = ot.customer_id;
```
2. Use `COUNT(DISTINCT id)` if you need counts and can't pre-aggregate

**Detection**: if your aggregate result is suspiciously large, check for multi-table joins without pre-aggregation.

---

## NULL Behavior in Joins

- `NULL = NULL` is **FALSE** in SQL — NULLs never match in join conditions
- A `LEFT JOIN` where the right side has no match returns `NULL` for all right-side columns
- Filtering `WHERE right_table.col = 'value'` after a `LEFT JOIN` silently converts it to an `INNER JOIN` (NULLs are excluded)

```sql
-- Correct: keep customers with no orders
SELECT c.name
FROM customers c
LEFT JOIN orders o ON c.id = o.customer_id
WHERE o.id IS NULL;  -- customers who have never ordered
```

---

## Self Join Pattern
Used for hierarchical data, comparing rows within the same table, or finding pairs.

```sql
-- Employees and their managers (same table)
SELECT e.name AS employee, m.name AS manager
FROM employees e
LEFT JOIN employees m ON e.manager_id = m.id;
```

---

## `USING` vs `ON`
```sql
-- Equivalent, but USING deduplicates the join column in SELECT *
JOIN orders USING (customer_id)
JOIN orders ON customers.customer_id = orders.customer_id
```
Use `ON` when join columns have different names or when joining on multiple columns with different names.

---

## Join vs Subquery vs CTE — When to Use What

| Approach | Best for |
|---|---|
| `JOIN` | Combining columns from multiple tables, filtering by existence |
| Subquery in `WHERE` | Simple existence/exclusion checks (`IN`, `NOT IN`, `EXISTS`) |
| Correlated subquery | Row-by-row lookups (use sparingly — can be slow) |
| CTE (`WITH`) | Readability, reusing intermediate results, multi-step logic |
| Window function | Aggregating without collapsing rows |

---

## `EXISTS` vs `IN` vs `JOIN` for Filtering

```sql
-- EXISTS: stops at first match — efficient for large subqueries
WHERE EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.id)

-- IN: materializes the full subquery result — fine for small sets
WHERE customer_id IN (SELECT customer_id FROM orders)

-- NOT IN with NULLs: dangerous — if subquery returns any NULL, result is empty!
-- Prefer NOT EXISTS for anti-joins
WHERE customer_id NOT IN (SELECT customer_id FROM orders WHERE customer_id IS NOT NULL)
```

---

## Common Mistakes
- Using `INNER JOIN` when you need all rows from the primary table (should be `LEFT JOIN`)
- Forgetting that `WHERE` on a nullable column filters out NULLs
- `NOT IN (subquery)` returning no rows when subquery contains a NULL
- Joining on non-unique keys without aggregating first → fan-out
- Cross join by accident: omitting the `ON` clause in older SQL syntax
