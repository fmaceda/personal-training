# Problem: Employees With No Project Assignments

**Source**: Custom practice problem (quiz-master, SQL Session 1) — no external link<br>
**Difficulty**: Easy/Medium<br>
**Topic(s)**: SQL, anti-join, NOT IN, NOT EXISTS, NULL handling<br>
**Date solved**: 2026-08-07<br>
**Attempt**: 2nd (1st attempt used `NOT IN` without filtering NULLs — returned an empty set)<br>

---

## Problem Statement
Given `employees(employee_id, name)` and `assignments(assignment_id, employee_id, project_id)`, find all employees who have never been assigned to any project.

**Constraints**:
- `assignments` contains one row with `employee_id = NULL` (a project logged before anyone was assigned to it) — a real-world data-entry gap, not hypothetical.

---

## My Approach

### Initial Thought Process
This is an anti-join ("find X that never appear in Y"), which usually means `NOT IN`, `NOT EXISTS`, or a `LEFT JOIN ... WHERE right.col IS NULL`. First attempt reached for the most obvious option, `NOT IN (subquery)`.

### Algorithm — Attempt 1 (failed)
```sql
SELECT e.employee_id, e.name
FROM employees e
WHERE e.employee_id NOT IN (
  SELECT employee_id
  FROM assignments
)
```
This returned **zero rows** instead of the expected 3. Root cause: `assignments` has one row where `employee_id IS NULL`. `NOT IN` expands to a chain of `<>` comparisons ANDed together; comparing anything to `NULL` yields `UNKNOWN` (three-valued logic), and `UNKNOWN AND anything` is `UNKNOWN`. Since `WHERE` treats `UNKNOWN` the same as `FALSE`, **every** employee row got filtered out — not just the ones actually assigned.

### Algorithm — Attempt 2 (fixed, two ways)
1. Filter the `NULL` out of the `NOT IN` subquery before it can poison the comparison, **or**
2. Rewrite as `NOT EXISTS`, which is NULL-safe by construction — a correlated subquery that checks row-existence rather than doing value comparison, so a `NULL` row in `assignments` simply never produces a match (for anyone), and doesn't corrupt the rest of the query.

**Patterns used**: [SQL Joins & Pitfalls — EXISTS vs IN vs NOT IN with NULLs](../../memory/patterns/sql-joins-pitfalls.md).

---

## Solution

```sql
-- Fix 1: NOT IN with explicit NULL filter
SELECT e.employee_id, e.name
FROM employees e
WHERE e.employee_id NOT IN (
  SELECT a.employee_id
  FROM assignments a
  WHERE a.employee_id IS NOT NULL
)

-- Fix 2: NOT EXISTS (NULL-safe without any extra filtering)
SELECT e.employee_id, e.name
FROM employees e
WHERE NOT EXISTS (
  SELECT 1
  FROM assignments a
  WHERE a.employee_id = e.employee_id
)
```

---

## Complexity Analysis
- **Time**: O(n·m) worst case for a correlated existence check without any index or hashing (n employees × m assignment rows scanned per employee). With optimization, this drops to one of two *distinct* faster bounds depending on the strategy — these don't combine into a single number:
  - **Hash-anti-join**: build a hash set of `assignments.employee_id` once (O(m)), then probe it once per employee at O(1) → **O(n + m)** total. This is what most planners do when there's no index but the table fits in memory.
  - **Indexed nested-loop**: if `assignments.employee_id` has a B-tree index, each of the n probes costs O(log m) → **O(n log m)** total, not O(n + m).
  The planner picks whichever the statistics favor — SQL complexity here is really "which of several plans will the optimizer choose," not one fixed Big-O; confirm via `EXPLAIN` rather than asserting from the query text.
- **Space**: O(m) — for the materialized/hashed set of (non-null) `employee_id` values from `assignments`.

**Reviewer verdict (solution-reviewer)**: ✅ Strong — both fixes correct by construction; original complexity write-up conflated the O(n+m) hash bound with an O(log m)-per-lookup indexed bound in the same sentence, corrected above.

---

## Test Cases
| Input | Expected | My Output | Pass? |
|---|---|---|---|
| Alice(101)→501,504; Bob(102)→502; NULL→503; Carol(103), David(104), Eve(105) unassigned | Carol, David, Eve | Carol, David, Eve | ✅ (attempt 2) |
| Same, using the unfiltered `NOT IN` from attempt 1 | Carol, David, Eve | *(empty set)* | ❌ (attempt 1) |

---

## What I Got Wrong / Struggled With
Reached for `NOT IN` first without checking whether the subquery's column could contain `NULL`. The failure mode was the scary kind — no error, just a silently wrong (empty) result, which is exactly the kind of bug that's easy to miss in a live interview if you don't test against data that includes a `NULL` in the "wrong" column.

**Interview communication note (solution-reviewer)**: The narrative here (wrong-first-instinct → observed symptom → root-cause mechanism → two independent fixes) is exactly what an interviewer wants to hear out loud. The one addition that would make it airtight: state the NULL-nullability check *before* writing any SQL — "let me confirm whether `assignments.employee_id` can be NULL before I pick `NOT IN` vs `NOT EXISTS`" — catching this from the schema up front is stronger than catching it after a failed run.

**Suggested follow-ups to practice (solution-reviewer)**:
1. Third variant: `LEFT JOIN assignments a ON a.employee_id = e.employee_id WHERE a.employee_id IS NULL` — often the fastest anti-join form on engines with weaker correlated-subquery optimization.
2. Would adding an index on `assignments.employee_id` change the plan? How?
3. Scale variant: `assignments` has billions of rows, `employees` has thousands — does the anti-join strategy change, and how would you verify via `EXPLAIN`?
4. Aggregate variant: find employees with *fewer than N* assignments (forces `LEFT JOIN` + `GROUP BY`/`HAVING` instead of a pure existence check) — tests whether the existence-vs-count distinction actually landed.

## Lessons Learned
- `NOT IN (subquery)` is unsafe whenever the subquery's column can contain `NULL` — one `NULL` anywhere in that column poisons the entire result to empty.
- `NOT EXISTS` (or a `LEFT JOIN ... WHERE right.col IS NULL`) doesn't have this failure mode and should be the default choice for anti-joins unless the column is provably `NOT NULL`.

**Suggested memory update**: No — this exact `NOT IN` vs `NOT EXISTS` NULL-poisoning trap is already documented in [memory/patterns/sql-joins-pitfalls.md](../../memory/patterns/sql-joins-pitfalls.md) under "EXISTS vs IN vs JOIN for Filtering."
