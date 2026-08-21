# SQL

## What This Topic Covers
SQL (Structured Query Language) is the standard language for querying and manipulating
relational databases. Interview coverage typically spans:

- **Core querying**: `SELECT`, `WHERE`, `GROUP BY`, `HAVING`, `ORDER BY`, `LIMIT`
- **Joins**: inner, left/right/full outer, self-joins, cross joins — and when each applies
- **Aggregation**: `COUNT`, `SUM`, `AVG`, `MIN`/`MAX`, `GROUP BY` with multiple keys
- **Subqueries & CTEs**: correlated vs. non-correlated subqueries, `WITH` clauses, recursive CTEs
- **Window functions**: `ROW_NUMBER`, `RANK`, `DENSE_RANK`, `LEAD`/`LAG`, running totals, partitioned aggregates
- **Set operations**: `UNION`, `UNION ALL`, `INTERSECT`, `EXCEPT`
- **Data modeling basics**: normalization (1NF–3NF), primary/foreign keys, indexes
- **Query performance**: how indexes affect query plans, `EXPLAIN`, avoiding N+1-style query patterns
- **Transactions & integrity**: ACID properties, isolation levels, constraints

## What Interviews Test
- **Correctness under ambiguity**: turning a vague business question ("find the top 3 customers
  per region by revenue") into a precise query, usually via window functions or nested aggregation.
- **Join reasoning**: picking the right join type and catching duplicate-row pitfalls from
  fan-out joins.
- **Efficiency awareness**: recognizing when a query will scan too much data, and how indexing
  or query restructuring fixes it — even without running it against a real engine.
- **Edge cases**: `NULL` handling in joins/aggregates/comparisons, empty result sets, duplicate
  rows, off-by-one errors in date ranges.
- **Communication**: explaining the query step-by-step (a whiteboard/live-coding skill, not just
  a "does it run" skill).

## Related Memory
- [SQL Joins & Pitfalls](../../memory/patterns/sql-joins-pitfalls.md) — join type reference, fan-out/duplicate-row traps, NULL behavior, EXISTS vs IN
- [SQL Aggregation Pitfalls](../../memory/patterns/sql-aggregation-pitfalls.md) — WHERE vs HAVING, the "HAVING needs SELECT" misconception, double-aggregating a pre-aggregated column, COUNT(*) vs COUNT(column)
- [SQL Window Functions](../../memory/patterns/sql-window-functions.md) — ranking, LAG/LEAD, running totals, frame clauses
- As more patterns emerge, add them to `memory/concepts/` or `memory/patterns/` and link them here — see `memory/index.md`.
