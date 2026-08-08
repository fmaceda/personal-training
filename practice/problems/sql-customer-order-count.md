# Problem: Customer Order Count (including zero-order customers)

**Source**: Custom practice problem (quiz-master, SQL Session 1) — no external link<br>
**Difficulty**: Easy<br>
**Topic(s)**: SQL, joins, LEFT JOIN, GROUP BY, aggregation, NULL handling<br>
**Date solved**: 2026-08-07<br>
**Attempt**: 1st<br>

---

## Problem Statement
Given `Customers(customer_id, customer_name, signup_date)` and `Orders(order_id, customer_id, order_date, amount)`, write a query to return every customer's name along with the total number of orders they've placed. Customers who have never placed an order must still appear, with a count of `0` — not be dropped from the output.

**Constraints**:
- Some customers have zero matching rows in `Orders` (e.g. `David`)
- Some customers have multiple orders (e.g. `Alice` has 2)

---

## My Approach

### Initial Thought Process
Needed to keep every row from `Customers` (the "primary" table), so a `LEFT JOIN` was required rather than an `INNER JOIN`, which would silently drop zero-order customers. The main risk flagged before writing the query: joining a one-to-many relationship (`customers` → `orders`) and aggregating carelessly can cause the fan-out/duplicate-row pitfall, especially if more tables get joined in later.

### Algorithm
1. Pre-aggregate `Orders` by `customer_id` in a CTE, so each customer maps to exactly one row before any join happens.
2. `LEFT JOIN` `Customers` to that pre-aggregated CTE, so all customers are preserved.
3. `COALESCE` the count to `0` for customers with no matching CTE row.

**Patterns used**: [SQL Joins & Pitfalls — fan-out](../../memory/patterns/sql-joins-pitfalls.md), specifically "aggregate the many-side before joining."

---

## Solution

```sql
WITH order_totals AS (
  SELECT customer_id, COUNT(customer_id) as order_count
  FROM orders
  GROUP BY customer_id
)
SELECT c.customer_name, COALESCE(ot.order_count, 0) as order_count
FROM customers c
LEFT JOIN order_totals ot ON c.customer_id = ot.customer_id
```

**Alternate solution** (also correct, no fan-out risk since only one join level is involved):
```sql
SELECT c.customer_name, COALESCE(COUNT(o.customer_id), 0) as order_count
FROM customers c
LEFT JOIN orders o ON c.customer_id = o.customer_id
GROUP BY c.customer_id
```

---

## Complexity Analysis
- **Time**: O(n + m), *assuming the planner picks hash-based aggregation and a hash join* — one pass to aggregate `orders` (m rows) by `customer_id`, one pass to hash-join against `customers` (n rows). This is a plan-dependent bound, not a guarantee: without a useful index/statistics (or on a very large table that spills to disk), the optimizer could pick sort-based aggregation or a sort-merge join instead, adding a `log` factor. The honest interview answer is "I'd confirm the actual plan via `EXPLAIN`/`EXPLAIN ANALYZE` rather than assume the hash path" — reasoning about *which access path the planner is likely to choose* is the real skill being tested, not asserting one Big-O from the query text alone.
- **Space**: O(min(n, m)) — the CTE materializes at most one row per distinct `customer_id` present in `orders`, which can't exceed either the number of customers or the number of order rows.

**Reviewer verdict (solution-reviewer)**: ✅ Strong — both solutions correct; complexity reasoning directionally right but was originally stated with more certainty than a query plan guarantees (see above).

---

## Test Cases
| Input | Expected | My Output | Pass? |
|---|---|---|---|
| Alice (2 orders), Bob (1), Carol (1), David (0) | Alice:2, Bob:1, Carol:1, David:0 | Alice:2, Bob:1, Carol:1, David:0 | ✅ |

---

## What I Got Wrong / Struggled With
Nothing wrong in the final solution, but the *warm-up* right before this problem revealed a real gap: initially assumed a `LEFT JOIN`'s result could never exceed the left table's row count, not realizing a one-to-many match duplicates the left row per match (fan-out). This problem's CTE-based pre-aggregation is the direct fix for that misconception, and the alternate `GROUP BY` solution works too specifically because it's only a single join level (no compounding fan-out risk).

**Minor style note**: `COUNT(customer_id)` inside the CTE works but is slightly confusing since `customer_id` is also the `GROUP BY` key — `COUNT(order_id)` or `COUNT(*)` would read more clearly as "count the orders," though functionally identical here since `customer_id` is never NULL in `orders`.

**Interview communication note (solution-reviewer)**: When presenting the alternate (single-join) solution, say out loud *why* it's safe here — "no fan-out risk because there's only one join level" — rather than leaving that reasoning implicit. That's the detail that signals you understand the general fan-out rule, not just this specific query. Also flag the engine-dependent assumption in the alternate solution: `GROUP BY c.customer_id` while selecting the ungrouped `c.customer_name` relies on the engine recognizing `customer_id` as a functional-dependency key (works in Postgres/MySQL 5.7+/SQL Server, may be rejected by stricter engines) — have an answer ready if asked "does this run everywhere?"

**Suggested follow-ups to practice (solution-reviewer)**:
1. Extend to three tables (`customers` → `orders` → `order_items`) and total quantity per customer — forces the fan-out fix to compound correctly.
2. "What if `orders` has duplicate rows for the same `order_id`?" — tests `COUNT(DISTINCT order_id)` vs `COUNT(order_id)`.
3. Practice reading `EXPLAIN` output for this exact query — identify hash vs. nested-loop join, and what index would change the plan.
4. Rewrite using `COUNT(*) OVER (PARTITION BY customer_id)` without collapsing rows, and discuss when that's preferable to `GROUP BY`.

---

## Lessons Learned
Pre-aggregating the "many" side of a one-to-many relationship before joining is the reliable fix for fan-out — it keeps the join 1:1 regardless of how many matching rows exist on the many side, and scales safely if more tables get added later (unlike joining raw rows and hoping `GROUP BY` sorts it out).

**Suggested memory update**: No — this exact pattern ("aggregate the many-side before joining") is already documented in [memory/patterns/sql-joins-pitfalls.md](../../memory/patterns/sql-joins-pitfalls.md).
