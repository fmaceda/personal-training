# Progress Log: SQL

---

## Session Log

### [2026-08-07] Session 1
**Duration**: 2 hours

**Covered**:
- Fan-out (duplicate-row) pitfall in one-to-many joins — why pre-aggregating the many-side before joining avoids row inflation
- `NULL` behavior in joins/filters — `NULL = NULL` evaluates to `UNKNOWN`, not `TRUE`, and `WHERE`/`ON` treat `UNKNOWN` as `FALSE`
- `COUNT(*)` vs `COUNT(column)` on a `LEFT JOIN` placeholder row (`COUNT(*)` counts the placeholder row; `COUNT(column)` correctly excludes it via `NULL`)
- `NOT IN` vs `NOT EXISTS` for anti-joins — a single `NULL` in a `NOT IN` subquery silently poisons the *entire* result to empty; `NOT EXISTS` is NULL-safe by construction

**Problems solved**:
| Problem | Difficulty | Result | Notes |
|---|---|---|---|
| Customer order count (LEFT JOIN, keep zero-order customers) | Easy | ✅ | Solved via CTE pre-aggregation, and again via direct `LEFT JOIN` + `GROUP BY` + `COUNT(o.customer_id)` |
| Employees with no project assignments (`NOT IN` vs `NOT EXISTS`, NULL trap) | Easy/Med | ✅ (after 1 hint) | First `NOT IN` attempt returned an empty set due to a `NULL` in the subquery; fixed both via `IS NOT NULL` filter and via `NOT EXISTS` |

**Self-rating** (1–5): 5

**Key takeaway**: Learned the fan-out (duplicate-row) pitfall and how to handle it, plus NULL behavior in joins/anti-joins — specifically how a single NULL can silently make a query fail or return a wrong/empty result instead of erroring.

**To revisit**: Warm-up instincts were initially wrong on both counts (assumed LEFT JOIN row count is bounded by the left table; assumed `NULL = NULL` is `TRUE`) — corrected during the session, but worth a quick recall check next session to confirm it stuck.

### [2026-08-13] Session 2
**Duration**: ~35 min

**Covered**:
- Warm-up recall (1 week later, applied scenarios not rote recall): fan-out pitfall generalized to a *double* join (orders + reviews off the same customer) — strong, unprompted identification of the 15-row cross-product and a correct pre-aggregation fix with `COALESCE`. `NOT IN`/`NULL` poisoning — took two guided passes: initially misread which column held the `NULL` (assumed `employee_id` when the scenario's `NULL` was in `project_id`, a column not even returned by the subquery) and proposed a fix that would've silently changed query semantics (excluding a genuinely-assigned employee); ultimately self-corrected to the precise mechanism — poisoning only depends on `NULL`s in the specific column the subquery *returns*, not any `NULL` in the table
- Main work (Week 1 checkpoint drill): department average-salary query — correct `LEFT JOIN` choice/reasoning to retain zero-employee departments; caught and fixed a 3-part bug chain live (stray semicolon terminating the query before `HAVING`; missing `GROUP BY` alongside a plain column + aggregate; `AVG()` applied on top of an already-`SUM`'d subquery column, which silently computes the wrong number instead of erroring); landed on the precise `WHERE` vs `HAVING` rule (`HAVING` filters an aggregate computed *in this query*; `WHERE` filters any already-computed column, raw or pre-aggregated)

**Problems solved**:
| Problem | Difficulty | Result | Notes |
|---|---|---|---|
| Double-join fan-out warm-up (orders + reviews) | Med | ✅ | Correct on first pass, no hints needed |
| `NOT IN` / `NULL`-poisoning warm-up (which column matters) | Med | ⚠️ (after 2 hints) | Initially conflated "table has a NULL somewhere" with "the selected column has a NULL"; also proposed a fix that would've introduced a new correctness bug by filtering out a valid assignment row — corrected after direct questioning |
| Department avg-salary query (join choice + `WHERE`/`HAVING` + bug chain) | Med | ✅ (after 3 guided fixes) | Reasoning on join type was right immediately; needed guidance to find each of the 3 syntax/semantic bugs, but explained the final fix correctly unprompted |

**Self-rating** (1–5): 5

**Key takeaway**: `NOT IN` poisoning depends specifically on `NULL`s in the column the subquery *returns*, not any `NULL` in the table — and "defensively" filtering out unrelated `NULL`s can silently break query semantics instead of fixing anything. Also locked in the `WHERE` vs `HAVING` rule: `HAVING` filters an aggregate computed in this query; `WHERE` filters any already-computed column.

**To revisit**: The `NOT IN`/`NULL` mechanism took two passes this session (vs. the fan-out concept, which is now solid) — worth one more spaced check next session before calling it resolved. Week 1 still has open tasks: solve 8–10 Easy LeetCode Database problems on filtering/joins (only 3 in-session problems done across 2 sessions), and formally drill `WHERE` vs `HAVING` a bit further if it resurfaces as shaky.

---

### [2026-08-21] Session 3
**Duration**: ~40 min

**Covered**:
- Warm-up recall (spaced recheck): `NOT IN`/`NULL` poisoning — correctly generalized unprompted this time (no hints), confirming the mechanism depends specifically on `NULL`s in the subquery's *returned* column, not any `NULL` elsewhere in the table. `WHERE` vs `HAVING` — correctly diagnosed a query with `WHERE` referencing an aggregate alias positioned after `GROUP BY`, and precisely articulated the "`WHERE` on an already-precomputed value (via subquery) vs `HAVING` on an aggregate computed in this query" distinction.
- Main work (Week 1 Easy problems): **Duplicate Emails** — correct `GROUP BY` + filter-on-count logic; initial subquery was missing a required alias (fixed once flagged); surfaced and corrected a misconception that `HAVING` requires its aggregate to appear in `SELECT` — realized `HAVING COUNT(id) > 1` alone (no subquery needed) is sufficient and more idiomatic here. **Employees Earning More Than Their Managers** — correct self-join with `LEFT JOIN`; on questioning, identified an `IS NOT NULL` guard as redundant since `salary > NULL` evaluates to `UNKNOWN` and gets filtered by `WHERE` regardless — tied it back to the same `UNKNOWN`-propagation mechanism as the `NOT IN` warm-up.

**Problems solved**:
| Problem | Difficulty | Result | Notes |
|---|---|---|---|
| Duplicate Emails (`GROUP BY`+`HAVING` vs subquery+`WHERE`) | Easy | ✅ (after 1 guided correction) | Missing subquery alias fixed; corrected the "`HAVING` needs the aggregate in `SELECT`" misconception through questioning |
| Employees Earning More Than Their Managers (self-join) | Easy | ✅ (1 follow-up question) | Correct on first pass; self-identified a redundant `IS NOT NULL` filter when prompted to reconsider `NULL`-comparison behavior |

**Self-rating** (1–5): 5

**Key takeaway**: The `NOT IN`/`NULL` poisoning mechanism is now solid — reproduced unprompted and correctly generalized, closing out the item flagged in Session 2. New insight locked in: `HAVING` filters on an aggregate computed during grouping regardless of whether that aggregate is projected in `SELECT` — a subquery+`WHERE` pattern is only needed when the aggregate must be reused, further derived, or joined against another table, not just to filter on it.

**To revisit**: `NOT IN`/`NULL` poisoning — resolved, no further action. New item: the "`HAVING` needs the aggregate in `SELECT`" misconception was corrected today but is fresh — worth an unprompted check next session to confirm it's retained rather than just understood in the moment.

---

## Milestone Tracker
| Milestone | Target Date | Done |
|---|---|---|
| Week 1 complete | | [ ] |
| Week 2 complete | | [ ] |

---

## Quiz Results
| Date | Score | Weak areas flagged |
|---|---|---|
| 2026-08-07 | 0/2 on warm-up (both corrected during session) | Fan-out row inflation in `LEFT JOIN`; `NULL` comparison semantics (`UNKNOWN` truth value) |
| 2026-08-13 | 1/2 strong, 1/2 needed 2 hints | Fan-out: resolved, generalizes well to multi-join scenarios. `NOT IN`/`NULL` poisoning: mechanism now correct, but took guided correction — flag for one more recheck |
| 2026-08-21 | 2/2 warm-up, no hints | `NOT IN`/`NULL` poisoning: resolved — reproduced and generalized unprompted. `WHERE` vs `HAVING`: precise, unprompted. New (non-warm-up) misconception surfaced during problem-solving: assumed `HAVING`'s aggregate must appear in `SELECT` — corrected same session |
