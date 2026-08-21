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

### [2026-08-21] Session 4
**Duration**: ~35 min

**Covered**:
- Warm-up recall #1 (unprompted recheck of Session 3's fresh misconception): `HAVING` without the aggregate in `SELECT`, applied to a new "Reservations" scenario — correct on the first pass, no hints. Confirms the Session 3 item is genuinely retained, not just understood in the moment.
- Warm-up recall #2 (`COUNT(*)` vs `COUNT(column)` / `LEFT JOIN` fan-out): given a colleague's claim that an unmatched `session_id` causes `COUNT(*)` to overcount after a `LEFT JOIN`, initially agreed with the (incorrect) claim and proposed fixes (`INNER JOIN`, `COUNT(sessions.id)`) that would have *undercounted* by dropping legitimate unmatched rows — a genuine misdiagnosis of "no match" vs. "multiple matches." Required direct correction: unmatched rows don't cause overcounting (each `page_views` row still produces exactly one output row); real fan-out overcounting comes from the right-side join key **not being unique** (multiple matches), fixed with `COUNT(DISTINCT left_table.id)`. User asked to leave this as an open gap rather than drill further today; self-reported clarity by wind-down, but not independently re-verified this session — see "To revisit."
- Main work (Week 1 Easy problems): **User Activity for the Past 30 Days I** — first pass solved correctly but via an unnecessarily complex double-`GROUP BY` subquery with a redundant `HAVING COUNT(session_id) > 0`; simplified, after a nudge, directly to `COUNT(DISTINCT user_id)` in a single query — applying the warm-up #2 fix to a brand-new problem within the same session. **Not Boring Movies** — initial `description NOT LIKE '%boring%'` was too broad (substring match instead of exact equality; would have wrongly excluded a movie described as `"not boring"`); corrected to `description <> 'boring'` after being shown the concrete counterexample.

**Problems solved**:
| Problem | Difficulty | Result | Notes |
|---|---|---|---|
| User Activity for the Past 30 Days I (`COUNT(DISTINCT)`) | Easy | ✅ (self-simplified after a nudge) | First pass correct but overcomplicated (double `GROUP BY` + redundant `HAVING`); simplified to a single `COUNT(DISTINCT user_id)` query |
| Not Boring Movies (exact match vs. substring `LIKE`) | Easy | ✅ (after 1 guided correction) | `NOT LIKE '%boring%'` was too broad; fixed to `description <> 'boring'` once shown the `"not boring"` counterexample |

**Self-rating** (1–5): 5

**Key takeaway**: `COUNT(DISTINCT ...)` is the direct fix for join fan-out, and applies just as well to a fresh problem as to the original join-overcounting scenario. Also: `LIKE '%text%'` and exact equality (`<>`/`=`) are not interchangeable — a substring match can silently exclude (or include) rows an exact-match requirement wouldn't.

**To revisit**: The `LEFT JOIN` fan-out / "does an unmatched row overcount?" question — user asked to leave this as an open gap mid-session rather than drill it further; self-assessed as clear by wind-down, but that wasn't re-tested independently. Flag for an **unprompted** recheck next session before calling it resolved (same pattern as the `NOT IN`/`NULL` item, which took two sessions to fully close out). Week 1: 7 of 8-10 Easy problems now done; still need the "note a recurring join pitfall for `memory/patterns/`" task (partially addressed — see `memory/patterns/sql-aggregation-pitfalls.md` update).

---

### [2026-08-21] Session 5
**Duration**: ~30 min

**Covered**:
- Warm-up recall (unprompted rechecks of both Session 4 open items): `LEFT JOIN` fan-out (no-match vs. multiple-matches), applied to a new products/categories scenario — correct and precise, no hints: correctly separated "0 or 1 category → 1 row, no overcount" from "3 categories → 3 rows, the actual overcount driver." Exact match vs. substring `LIKE`, applied to a new tickets/status scenario — correct on the first pass (`status <> 'Resolved'`), no hints. Both Session 4 gaps now genuinely closed out, independently re-verified.
- Main work (Week 1, final Easy problem): **Rising Temperature** (self-join + date arithmetic) — asked a strong clarifying question upfront about dates with no prior-day row, correctly reasoning that those should be excluded (tying it back to the warm-up's LEFT vs. INNER JOIN distinction: here, dropping unmatched rows is the *correct* behavior, unlike the earlier `page_views` total-count scenario). Initial query had two bugs, both self-corrected after guided questions: an ambiguous unqualified `id` column (two aliased copies of the same table both have `id`) fixed to `today.id`; and a reversed date-arithmetic direction (`today.recordDate = yesterday.recordDate - INTERVAL '1' DAY` actually placed "yesterday" a day *after* "today") fixed to `+ INTERVAL '1' DAY`.
- Confirmed outstanding Week 1 reading tasks are done outside these sessions: Mode Analytics tutorial (Basic/Intermediate/Advanced SQL) and a join-types review (`LEFT`/`RIGHT`/`FULL`/`INNER`/`CROSS JOIN`) via the same course.

**Problems solved**:
| Problem | Difficulty | Result | Notes |
|---|---|---|---|
| Rising Temperature (self-join + `INTERVAL` date arithmetic) | Easy | ✅ (after 2 guided corrections) | Fixed an ambiguous `id` column reference and a reversed date-comparison direction; good upfront clarifying question about missing-data handling |

**Self-rating** (1–5): 5

**Key takeaway**: Both Session 4 gaps (`LEFT JOIN` fan-out, exact-match vs. `LIKE`) are now confirmed retained under independent, unprompted testing. New: self-join + `INTERVAL` arithmetic for day-over-day comparisons, and a sharper sense of *when* dropping unmatched rows is correct (no comparison data available) vs. a bug (undercounting a true total).

**To revisit**: None flagged — all warm-up items closed cleanly, and both main-work bugs were self-corrected once flagged rather than requiring direct correction. **Week 1 is now complete**: reading + join-type review confirmed done, 8 of 8-10 Easy problems solved, `NULL`/`WHERE`-`HAVING` drilled thoroughly across sessions, and join pitfalls captured in `memory/patterns/`. Next session moves to Week 2: aggregation, subqueries & CTEs.

---

## Milestone Tracker
| Milestone | Target Date | Done |
|---|---|---|
| Week 1 complete | 2026-08-21 | [x] |
| Week 2 complete | | [ ] |

---

## Quiz Results
| Date | Score | Weak areas flagged |
|---|---|---|
| 2026-08-07 | 0/2 on warm-up (both corrected during session) | Fan-out row inflation in `LEFT JOIN`; `NULL` comparison semantics (`UNKNOWN` truth value) |
| 2026-08-13 | 1/2 strong, 1/2 needed 2 hints | Fan-out: resolved, generalizes well to multi-join scenarios. `NOT IN`/`NULL` poisoning: mechanism now correct, but took guided correction — flag for one more recheck |
| 2026-08-21 | 2/2 warm-up, no hints | `NOT IN`/`NULL` poisoning: resolved — reproduced and generalized unprompted. `WHERE` vs `HAVING`: precise, unprompted. New (non-warm-up) misconception surfaced during problem-solving: assumed `HAVING`'s aggregate must appear in `SELECT` — corrected same session |
| 2026-08-21 (Session 4) | 1/2 strong, 1/2 needed direct correction | `HAVING` w/o aggregate in `SELECT`: resolved — retained unprompted on a fresh scenario. `LEFT JOIN` fan-out / unmatched-row overcount claim: genuine misdiagnosis, required direct correction — flagged as an open gap for next session's recheck |
| 2026-08-21 (Session 5) | 2/2 warm-up, no hints | `LEFT JOIN` fan-out: resolved — independently re-verified on a new scenario, precise reasoning. Exact match vs. `LIKE`: resolved — correct on a new scenario, no hints |
