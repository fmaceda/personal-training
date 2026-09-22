# Session Notes: MongoDB — Session 11

**Date**: 2026-09-22

---

## 1. Concepts Reviewed

- **`explain()` verbosity modes** — `"queryPlanner"` (winning plan only, no execution — safe in prod), `"executionStats"` (runs the query, adds real counters), `"allPlansExecution"` (also partially runs rejected candidate plans, to see why the optimizer didn't pick them)
- **`totalKeysExamined` vs. `totalDocsExamined`** — keys examined = B-tree index entries scanned (`IXSCAN`); docs examined = actual documents fetched off disk (`FETCH`). A covered query has `totalDocsExamined: 0`.
  - *Example*: `totalKeysExamined: 50000, totalDocsExamined: 50000, nReturned: 3` — the index narrows candidates but doesn't include a filter field the query needs, so `FETCH` has to pull all 50,000 to apply that missing condition, keeping only 3.
- **`executionStages` tree** — nested bottom-up; each stage feeds its parent (e.g. `IXSCAN` → `FETCH` → `SORT` → `LIMIT`). Read from the innermost stage outward.
- **`$indexStats` aggregation stage** — returns per-index `accesses.ops` counts on a collection; the way to find unused indexes (which still cost write overhead/storage even if never read from) *(no example — procedural/read-level content)*
- **MongoDB embed-vs-reference decision checklist** (new shared memory pattern) — in priority order: independent identity needed? → many-to-many or relationship-carries-data? → junction collection; unbounded + combined-read access pattern? → bucket pattern; independent identity but single parent? → plain reference; otherwise → embed (+ multikey index if queried from the other side too)
  - *Example*: a notes app's tags (bounded per-note, no relationship metadata) → embed + multikey index, **not** a junction collection
- **MongoDB shard-key selection heuristics** (new shared memory pattern) — cardinality + distribution + non-monotonic, *and* a leading-prefix equality match for the dominant query; only one field in a compound shard key can be hashed
  - *Example*: `{videoId: "hashed", timestamp: 1}` targets cleanly on `videoId` equality; a `userId`-only query broadcasts since `userId` isn't a prefix field — mitigated with a per-shard secondary index `{userId: 1, timestamp: -1}`

---

## 2. Warm-Up: Questions & Answers

- **Q**: Hospital `vitalsReadings`, proposed shard key `{deviceId: "hashed", patientId: "hashed", recordedAt: 1}`. (a) Valid? (b) With the corrected key `{deviceId: "hashed", recordedAt: 1}`, can `mongos` target a shard for a query filtering only on `patientId` + a `recordedAt` range?
  **A**: (a) Invalid — only one hashed field allowed per shard key. (b) No — targeting requires an equality match on a leading prefix field; `deviceId` is the only prefix field and the query doesn't filter on it, so it broadcasts to every shard. *(nailed cold on (a); (b)'s conclusion was right immediately but the precise "equality match on a leading prefix" rule needed one nudge — initial phrasing was vague ("it'll never give it a look"))*
- **Q**: Warehouse inventory — an `$inc` stock decrement (pure write) and a nightly reorder-threshold aggregation (pure read). Which applies to each: read preference, write concern, both, or neither?
  **A**: Write concern only for the decrement; read preference only for the aggregation. *(nailed cold, fully unprompted — confirms Session 10's read-pref/write-concern conflation is resolved)*

---

## 3. Practical Exercise

- **Prompt**: Given `explain("executionStats")` output showing `totalKeysExamined: 50000`, `totalDocsExamined: 50000`, `nReturned: 3`, stages `IXSCAN → FETCH` — is the index helping, and what's the fix?
- **Approach / Solution**: Diagnosed unprompted that the index isn't helping much (50,000 examined to return 3). After one guiding question, correctly identified the precise mechanism: the index doesn't include another filter field the query needs, so `IXSCAN` can only narrow using the fields it has, and the rest of the filtering happens post-`FETCH` against real documents, discarding 49,997 of them. Fix (tutor-confirmed): extend the compound index to include the missing filter field (per the ESR rule) so `IXSCAN` itself narrows to ~3 and `totalDocsExamined` drops to match `nReturned`.
- **Complexity**: N/A (conceptual index-design exercise, not a coding problem)

---

## Flagged for Recheck

- None. Both items carried over from Session 10 (shard-key prefix targeting/single-hashed-field constraint; read-preference vs. write-concern conflation) were retested cold this session and confirmed resolved — see [progress.md](../../../study-plans/mongodb/progress.md) Session 11. No MongoDB-specific weak areas remain open; the plan is complete.
