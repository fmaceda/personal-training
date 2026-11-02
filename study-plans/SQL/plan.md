# Study Plan: SQL

**Created**: 2026-08-07<br>
**Target completion**: 2026-09-04<br>
**Current level** (1–5): 1<br>
**Hours/week available**: 10<br>
**Target role/company**: Full Stack Engineer<br>

---

## Goals & Success Criteria
By the end of this plan, I will be able to:
- [ ] Write correct `SELECT`/`WHERE`/`GROUP BY`/`HAVING`/`ORDER BY` queries and pick the right join type (inner/left/right/full/self/cross) without hesitating, including catching fan-out/duplicate-row pitfalls
- [ ] Translate ambiguous business questions ("top 3 customers per region by revenue") into precise queries using subqueries, CTEs, and window functions
- [ ] Use window functions (`ROW_NUMBER`, `RANK`, `DENSE_RANK`, `LEAD`/`LAG`, running totals, partitioned aggregates) and set operations (`UNION`/`UNION ALL`/`INTERSECT`/`EXCEPT`) fluently
- [ ] Use `CASE` for conditional aggregation, `COALESCE`/`NULLIF`, date functions, and recursive CTEs, and solve gaps-and-islands problems
- [ ] Write `INSERT`, `UPDATE`, `DELETE`, and upsert statements safely, and explain what a transaction around them guarantees
- [ ] Reason about query performance (indexes, `EXPLAIN`/query plans, avoiding N+1-style patterns) and basic data modeling (normalization, keys, constraints) even without running against a live engine
- [ ] Explain a query step-by-step out loud, as in a live-coding/whiteboard interview

**Definition of "ready"**: I can solve Medium-level SQL problems (e.g., LeetCode Database Medium) within 15–20 minutes with a correct, clean query and can justify join choices, `NULL` handling, and complexity/performance trade-offs out loud.

---

## Prerequisite Concepts
Check `memory/index.md` — these should be understood before starting:
- [ ] [Problem-Solving Framework](../../memory/concepts/problem-solving-framework.md) — useful for structuring how you parse an ambiguous SQL prompt before writing the query
- [ ] [Complexity Analysis](../../memory/concepts/complexity-analysis.md) — not Big-O in the classic sense, but the same "reason about cost before running it" instinct applies to query plans/indexing
- [ ] [SQL Joins & Pitfalls](../../memory/patterns/sql-joins-pitfalls.md) — join types, fan-out traps, NULL behavior, EXISTS vs IN
- [ ] [SQL Aggregation Pitfalls](../../memory/patterns/sql-aggregation-pitfalls.md) — WHERE vs HAVING, the "HAVING needs SELECT" misconception, double-aggregating a pre-aggregated column, COUNT(*) vs COUNT(column)
- [ ] [SQL Window Functions](../../memory/patterns/sql-window-functions.md) — ranking, LAG/LEAD, running totals (review before Week 3)

---

## Resources
| Resource | Type | Priority |
|---|---|---|
| [LeetCode Database problems](https://leetcode.com/problemset/database/) | Problem set | High |
| [Mode Analytics SQL Tutorial](https://mode.com/sql-tutorial/) | Website/Course | High |
| *SQL for Data Analysis* — Cathy Tanimura (O'Reilly) | Book | Medium |
| [PostgreSQL official docs](https://www.postgresql.org/docs/current/) (window functions, EXPLAIN, indexes) | Docs | Medium |
| [StrataScratch](https://www.stratascratch.com/) — real interview SQL questions | Problem set | Medium |
| [Use The Index, Luke](https://use-the-index-luke.com/) | Website | Low |

---

## Week-by-Week Plan

**Cold recall every week**: open each week with 15 minutes of closed-book recall on earlier weeks, answered before looking anything up. Log a hint or miss in the tracker's "Active Weak Areas".

### Week 1: Core Querying & Joins
**Goal**: Be fluent with filtering/sorting and confidently pick the correct join type while catching duplicate-row/fan-out pitfalls.
**Tasks**:
- [x] Read: Mode Analytics tutorial — basic `SELECT`/`WHERE`/`ORDER BY`/`LIMIT` sections
- [x] Read/Review: Join types (inner, left/right/full outer, self, cross) and when each applies
- [x] Solve: 8–10 Easy LeetCode Database problems focused on filtering and joins
- [x] Drill: `NULL` handling in comparisons, joins, and `WHERE` vs `HAVING`
- [x] Note any recurring join pitfall as a candidate for `memory/patterns/`

**Checkpoint**: Given a two/three-table schema, can I write a join query and explain out loud why I chose that join type and whether duplicates are possible?

---

### Week 2: Aggregation, Subqueries & CTEs
**Goal**: Comfortably combine `GROUP BY`/aggregates with subqueries and CTEs, including correlated subqueries.
**Tasks**:
- [ ] Read: Mode Analytics — aggregate functions, `GROUP BY` with multiple keys, subqueries, `WITH` clauses
- [ ] Solve: 8–10 Medium LeetCode Database problems on aggregation + subqueries
- [ ] Drill: correlated vs. non-correlated subqueries — rewrite 3 correlated subqueries as CTEs (and vice versa)
- [ ] Drill: conditional aggregation with `CASE` (e.g., a count per status as separate columns), `COALESCE`/`NULLIF` on missing values and division by zero, and date functions (truncating to a month, intervals, differences). Note where date syntax varies by database
- [ ] Practice explaining query intent step-by-step before writing SQL (tie back to [Problem-Solving Framework](../../memory/concepts/problem-solving-framework.md))

**Checkpoint**: Can I answer "find customers with more than N orders in the last 30 days" using both a subquery and a CTE, and explain the trade-offs?

---

### Week 3: Window Functions & Set Operations
**Goal**: Solve "top-N per group" and running-total style problems fluently with window functions; know when to use each set operation.
**Tasks**:
- [ ] Read: window function docs (`ROW_NUMBER`, `RANK`, `DENSE_RANK`, `LEAD`/`LAG`) and `PARTITION BY`/`ORDER BY` semantics
- [ ] Solve: 8–10 Medium/Hard LeetCode Database problems tagged window functions
- [ ] Drill: `UNION` vs `UNION ALL` vs `INTERSECT` vs `EXCEPT` — when each applies and NULL/duplicate behavior
- [ ] Read: recursive CTEs, including the anchor and recursive members and what stops the recursion. Practice on an employee-manager hierarchy
- [ ] Practice: solve a gaps-and-islands problem (e.g., longest streak of consecutive login days), explaining why subtracting a `ROW_NUMBER` identifies each group
- [ ] Build a personal "window function cheat sheet" — candidate for `memory/patterns/sql-window-functions.md`

**Checkpoint**: Can I solve "top 3 highest-paid employees per department" and a running-total problem within 15 minutes each?

---

### Week 4: Data Modeling, Performance & Mock Interviews
**Goal**: Reason about schema design and query performance out loud, and simulate real interview conditions.
**Tasks**:
- [ ] Read: normalization (1NF–3NF), primary/foreign keys, constraints, ACID properties, isolation levels
- [ ] Read: how indexes affect query plans; practice reading `EXPLAIN` output; spot N+1-style patterns
- [ ] Practice: `INSERT`, `UPDATE`, `DELETE`, `UPDATE` with a join, and upsert (`ON CONFLICT` in Postgres, with other databases' syntax noted). Run a destructive statement inside a transaction first, and explain what rollback undoes
- [ ] Solve: 5 Hard LeetCode Database problems mixing all prior topics
- [ ] Do 1–2 timed mock interviews (see `practice/mock-interviews/`) narrating each query live
- [ ] Update `topics/SQL/README.md` "Related Memory" section with any new `memory/` links created

**Checkpoint**: Given a new schema and a vague business question cold, can I ask clarifying questions, write a correct query, and estimate its performance in under 20 minutes?

---

## Resources Used
*(Track what actually helped)*
