# SQL Window Functions

**Type**: Pattern  
**Referenced by**: SQL

---

## When to Use
- "Top N per group" (top 3 salaries per department)
- Running totals / cumulative sums
- Ranking rows with ties
- Comparing a row to the previous/next row
- Percentile / distribution analysis

**Signal words**: "rank", "top N per", "running total", "previous/next row", "within each group"

---

## Syntax Structure
```sql
function_name() OVER (
    [PARTITION BY column(s)]   -- resets the window per group
    [ORDER BY column(s)]       -- defines row ordering within the window
    [ROWS/RANGE frame]         -- optional: controls which rows are "in the window"
)
```
No `GROUP BY` needed — window functions keep all rows (unlike aggregation which collapses them).

---

## Ranking Functions

| Function | Behavior on ties | Gaps in sequence? |
|---|---|---|
| `ROW_NUMBER()` | Arbitrarily assigns unique ranks | N/A |
| `RANK()` | Same rank for ties | Yes — skips after a tie (1, 1, 3) |
| `DENSE_RANK()` | Same rank for ties | No — never skips (1, 1, 2) |

```sql
-- Top 3 highest-paid employees per department
SELECT *
FROM (
    SELECT
        name, department, salary,
        DENSE_RANK() OVER (PARTITION BY department ORDER BY salary DESC) AS rnk
    FROM employees
) ranked
WHERE rnk <= 3;
```

---

## Lead / Lag (Row-to-Row Comparisons)
```sql
LAG(column, offset, default)  OVER (PARTITION BY ... ORDER BY ...)
LEAD(column, offset, default) OVER (PARTITION BY ... ORDER BY ...)
```
- `LAG` → previous row's value; `LEAD` → next row's value
- `offset` defaults to 1; `default` is returned when there's no prior/next row

```sql
-- Month-over-month revenue change
SELECT
    month,
    revenue,
    LAG(revenue) OVER (ORDER BY month) AS prev_revenue,
    revenue - LAG(revenue) OVER (ORDER BY month) AS change
FROM monthly_revenue;
```

---

## Aggregate Window Functions (Running Totals / Moving Averages)
```sql
-- Cumulative sum
SUM(amount) OVER (ORDER BY date)

-- Running sum that resets per user
SUM(amount) OVER (PARTITION BY user_id ORDER BY date)

-- Moving 7-day average
AVG(amount) OVER (
    ORDER BY date
    ROWS BETWEEN 6 PRECEDING AND CURRENT ROW
)
```

### Frame Clauses
| Clause | Meaning |
|---|---|
| `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` | From the first row to current (default for ordered aggregates) |
| `ROWS BETWEEN 1 PRECEDING AND 1 FOLLOWING` | 3-row sliding window |
| `ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING` | Entire partition |

---

## `NTILE(n)` — Bucket Rows into N Groups
```sql
-- Divide customers into 4 quartiles by spend
NTILE(4) OVER (ORDER BY total_spend DESC) AS quartile
```

---

## Common Mistakes
- Using `WHERE` to filter on a window function result → wrap in a subquery or CTE first
- Forgetting `PARTITION BY` when you want per-group rankings (gives global rank instead)
- Mixing up `RANK` vs `DENSE_RANK` — if you want "top 3 unique ranks", use `DENSE_RANK`
- `ROW_NUMBER` is non-deterministic on ties — add a tiebreaker column to `ORDER BY`
