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

### Week 1: Core Querying & Joins
**Goal**: Be fluent with filtering/sorting and confidently pick the correct join type while catching duplicate-row/fan-out pitfalls.
**Tasks**:
- [ ] Read: Mode Analytics tutorial — basic `SELECT`/`WHERE`/`ORDER BY`/`LIMIT` sections
- [ ] Read/Review: Join types (inner, left/right/full outer, self, cross) and when each applies
- [ ] Solve: 8–10 Easy LeetCode Database problems focused on filtering and joins
- [ ] Drill: `NULL` handling in comparisons, joins, and `WHERE` vs `HAVING`
- [ ] Note any recurring join pitfall as a candidate for `memory/patterns/`

**Checkpoint**: Given a two/three-table schema, can I write a join query and explain out loud why I chose that join type and whether duplicates are possible?

---

### Week 2: Aggregation, Subqueries & CTEs
**Goal**: Comfortably combine `GROUP BY`/aggregates with subqueries and CTEs, including correlated subqueries.
**Tasks**:
- [ ] Read: Mode Analytics — aggregate functions, `GROUP BY` with multiple keys, subqueries, `WITH` clauses
- [ ] Solve: 8–10 Medium LeetCode Database problems on aggregation + subqueries
- [ ] Drill: correlated vs. non-correlated subqueries — rewrite 3 correlated subqueries as CTEs (and vice versa)
- [ ] Practice explaining query intent step-by-step before writing SQL (tie back to [Problem-Solving Framework](../../memory/concepts/problem-solving-framework.md))

**Checkpoint**: Can I answer "find customers with more than N orders in the last 30 days" using both a subquery and a CTE, and explain the trade-offs?

---

### Week 3: Window Functions & Set Operations
**Goal**: Solve "top-N per group" and running-total style problems fluently with window functions; know when to use each set operation.
**Tasks**:
- [ ] Read: window function docs (`ROW_NUMBER`, `RANK`, `DENSE_RANK`, `LEAD`/`LAG`) and `PARTITION BY`/`ORDER BY` semantics
- [ ] Solve: 8–10 Medium/Hard LeetCode Database problems tagged window functions
- [ ] Drill: `UNION` vs `UNION ALL` vs `INTERSECT` vs `EXCEPT` — when each applies and NULL/duplicate behavior
- [ ] Build a personal "window function cheat sheet" — candidate for `memory/patterns/sql-window-functions.md`

**Checkpoint**: Can I solve "top 3 highest-paid employees per department" and a running-total problem within 15 minutes each?

---

### Week 4 (Optional buffer): Data Modeling, Performance & Mock Interviews
**Goal**: Reason about schema design and query performance out loud, and simulate real interview conditions.
**Tasks**:
- [ ] Read: normalization (1NF–3NF), primary/foreign keys, constraints, ACID properties, isolation levels
- [ ] Read: how indexes affect query plans; practice reading `EXPLAIN` output; spot N+1-style patterns
- [ ] Solve: 5 Hard LeetCode Database problems mixing all prior topics
- [ ] Do 1–2 timed mock interviews (see `practice/mock-interviews/`) narrating each query live
- [ ] Update `topics/SQL/README.md` "Related Memory" section with any new `memory/` links created

**Checkpoint**: Given a new schema and a vague business question cold, can I ask clarifying questions, write a correct query, and estimate its performance in under 20 minutes?

---

## Weak Areas Log
*(Updated during sessions — things to revisit)*

| Date | Concept/Problem | Why it was hard | Next action |
|---|---|---|---|
| 2026-08-07 | Fan-out/duplicate rows from one-to-many `LEFT JOIN` | Assumed the joined result is bounded by the left table's row count; didn't anticipate per-match row duplication | ✅ Resolved 2026-08-13 — generalized correctly to a double-join (orders + reviews) scenario unprompted. No further action needed. |
| 2026-08-07 | `NULL` comparison semantics (`NULL = NULL`, `NOT IN` poisoning) | Assumed `NULL = NULL` is `TRUE`; didn't know `UNKNOWN` is treated as `FALSE`, or that one `NULL` in a `NOT IN` subquery breaks the whole query | ✅ Resolved 2026-08-21 — reproduced the mechanism unprompted (poisoning ties to `NULL`s in the specific column the subquery *returns*) and independently applied the same `UNKNOWN`-propagation logic to a `LEFT JOIN` self-join scenario. No further action needed. |
| 2026-08-21 | `HAVING` assumed to require its aggregate to appear in `SELECT` | Wrote a subquery+`WHERE` workaround for "Duplicate Emails" instead of a direct `HAVING COUNT(id) > 1`, reasoning that since only `email` was requested, `HAVING` on `COUNT` "wouldn't achieve that goal" | ✅ Resolved 2026-08-21 (Session 4) — retained unprompted on a fresh "Reservations" scenario with no hints. No further action needed. |
| 2026-08-21 (Session 4) | `LEFT JOIN` fan-out — believed an *unmatched* row (no match on the right side) causes `COUNT(*)` to overcount, and proposed `INNER JOIN`/`COUNT(right_table.id)` as a "fix" | Confused "no match" with "multiple matches" — those fixes would actually *undercount* by dropping legitimate unmatched rows (e.g. page views with no session). Real fan-out overcounting comes from a non-unique join key producing multiple matches per left row; the fix is `COUNT(DISTINCT left_table.id)`, not excluding unmatched rows | Required direct correction; user asked to defer further drilling mid-session and self-reported clarity by wind-down, but that wasn't independently re-tested. **Open** — do an unprompted recheck next session before closing out. |

---

## Resources Used
*(Track what actually helped)*
