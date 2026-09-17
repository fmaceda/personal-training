# Session Notes: MongoDB — Session 7

**Date**: 2026-09-17

---

## 1. Concepts Reviewed

- **Oplog (`local.oplog.rs`)** — capped collection on the primary recording every write as an idempotent, replayable operation; secondaries asynchronously tail and apply it
  - *Example*: a write `db.accounts.updateOne({_id: 1}, {$set: {balance: 100}})` is logged as "set balance to 100," not "run this update again" — safe to replay twice
- **Replication lag** — secondaries apply oplog entries asynchronously, so reads from a secondary can be stale; also gives up read-your-writes consistency
- **Failure detection & elections** — heartbeats every ~2s; `electionTimeoutMillis` (default 10s) before primary is presumed down; a candidate can't win a vote from a node whose oplog is *more* up-to-date than the candidate's; node `priority` biases elections; Raft-like term model avoids split-brain
- **Read preferences** — `primary` (default, strongest consistency), `primaryPreferred`, `secondary` (stale but offloads reads), `secondaryPreferred`, `nearest` (latency-optimized)
- **Write concern durability trade-off** — `w: 1` (primary-only ack, risks full write loss/rollback if primary crashes before replicating) vs. `w: "majority"` (ack from a majority of voting nodes, survives failover, costs latency)
  - *Example*: 5-node set, write acked by 3 nodes (majority) — any future election winner must have an oplog at least as fresh as a majority, so by pigeonhole it overlaps with that group of 3 and can't be missing the write
- **CAP trade-off of read pref / write concern combos** — `readPreference: "secondary"` + `w: 1` leans availability; two distinct risks: ordinary lag-staleness (any time) vs. `w: 1` rollback-on-failover (full data loss, not just stale)
- **Shard key failure mode: monotonic key → hot chunk** — every insert has the highest key value, so it always lands in the same (highest-range) chunk/shard regardless of shard count — write traffic never distributes
- **Shard key failure mode: low cardinality → jumbo chunk** — too few distinct values means chunk ranges can't be split finely enough to balance
- **"Hot tenant" nuance** — even a high-cardinality field can have one skewed value; a chunk covering a single identical value has no internal boundary to split on, so that value alone becomes an unsplittable jumbo chunk
  - *Example*: `tenantId` shard key, 10,000 tenants (high cardinality overall) but one enterprise tenant = 40% of all data — fix: compound key `{tenantId, subfield}` keeps `tenantId` as a query-targeting prefix while allowing that tenant's own chunks to split
- **Good shard key criteria** — high cardinality, even value distribution, non-monotonic (or hashed if it must be)
- **Compound shard keys for query targeting + splittability** — `{deviceId, timestamp}` for a time-series log: equality on `deviceId` targets one shard, `timestamp` keeps local ordering without being the leading (monotonic) field
- **Hashed shard keys for point lookups** — hashing a user ID preserves equality-lookup targeting (hash routes to the correct shard) while eliminating `ObjectId`-style quasi-monotonicity

---

## 2. Warm-Up: Questions & Answers

- **Q**: Two transactions concurrently read Accounts X and Y (combined-balance invariant), one writes to X, the other writes to Y. Write-write conflict or write skew, and does MongoDB catch it?
  **A**: Write skew — different documents, shared invariant, not caught, no retry. *(nailed cold — confirms the Session 6 teach-back regression was a one-off, not a real gap)*
- **Q**: What's the actual difference in guarantee between `w: 1` and `w: "majority"` on a 3-node replica set, and what's the trade-off?
  **A**: `w: 1` = primary-local ack only, risks the write being lost if the primary fails before replicating; `w: "majority"` = ack from a majority of nodes, survives failover, costs write latency. *(core answer correct unprompted; needed one nudge to generalize the durability guarantee from "one secondary" to the quorum-intersection/election-oplog-freshness mechanism)*

---

## 3. Practical Exercise

- **Prompt**: Choose and justify a shard key for three access patterns: (1) a multi-tenant SaaS app with tenant-scoped queries, (2) a time-series IoT log queried by device + time range, (3) a user-profile lookup service queried by exact user ID.
- **Approach / Solution**:
  1. Multi-tenant SaaS: proposed plain `tenantId`; refined after a nudge to a compound key `{tenantId, subfield}` to avoid the "hot tenant" jumbo-chunk problem while keeping `tenantId` as a query-targeting prefix
  2. Time-series IoT: compound key `{deviceId, timestamp}` — unprompted, correct
  3. User-profile lookup: hashed shard key on user ID — unprompted, correct
- **Complexity**: N/A (design exercise, not algorithmic)

---

## Flagged for Recheck

- "Hot tenant"/jumbo-chunk-despite-high-field-cardinality distinction — retest cold on a fresh skewed-single-value scenario next session
- Monotonic-key → hot-chunk mechanism (write-distribution cause, not read-popularity) — light re-check recommended after the first-pass miss
- See [progress.md](../../../study-plans/mongodb/progress.md) Session 7 for full detail
