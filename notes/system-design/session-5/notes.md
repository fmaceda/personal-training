# Session Notes: system-design — Session 5

**Date**: 2026-08-14

---

## 1. Concepts Reviewed

- **SQL vs. NoSQL trade-off, applied to two scenarios** — bank transfers need SQL for ACID atomicity; IoT sensor ingestion suits NoSQL for flexible schema plus acceptable eventual consistency.
  - *Example*: a funds transfer needs a single atomic transaction across two account rows; a stream of sensor readings just needs fast, schema-flexible writes with no cross-record atomicity requirement.
- **Sharding: hot-shard problem and rebalancing cost** — range-based sharding on sequential IDs concentrates new writes/traffic on one shard; hash-based sharding avoids that but hurts range queries; naively changing the modulus (N→N+1) remaps nearly all keys — **consistent hashing** fixes this (only ~1/N of keys move).
  - *Example*: sharding by `user_id % N` and adding one more shard remaps almost every user to a new shard; consistent hashing on a hash ring only moves keys adjacent to the new shard's position.
- **Replication lag anomalies** — leader-follower lag causes **read-after-write (read-your-own-writes)** violations, fixed by routing reads-after-write to the leader or a caught-up replica; multi-leader replication causes **write-write conflicts** (no natural cross-node "first"), resolved via last-write-wins, version vectors/CRDTs, or app-level merge.
  - *Example*: a user updates their profile then immediately reloads and sees the old data because the read hit a lagging replica — route that read to the leader instead.
- **Cache strategies matched to workload** — write-heavy (e.g. GPS pings) suits NoSQL + write-behind (risk: unflushed data lost on crash); read-heavy (e.g. a news homepage) suits SQL + cache-aside/long TTL, backed by read replicas for horizontal read scaling.
  - *Example*: `write-behind` acknowledges the write immediately and flushes to the DB asynchronously — fast, but a crash before flush loses that write.
- **Caching strategy and concurrency control are orthogonal concerns** — no cache strategy prevents a race between two concurrent writes to the same record; that requires database-level mechanisms.
  - *Example*: two users booking the last seat simultaneously needs `SELECT ... FOR UPDATE` (row-level locking) or a unique constraint — not a caching pattern like cache-aside or write-through.
- **B-tree index write cost** — an index is a separate structure holding the indexed column plus a row pointer, maintained on every write (not a full copy of the row).
  - *(no example — structural definition)*

---

## 2. Warm-Up: Questions & Answers

- **Q**: Given a peak load of 9,000 QPS and 450 req/s per server, how many base servers are needed, and what else should be added on top?
  **A**: 20 base servers (9,000 ÷ 450), plus a +1/+2 redundancy buffer since autoscaling has spin-up delay and doesn't cover instantaneous failure. *(answered cold — correct base division and correct spin-up-delay reasoning)*
- **Q**: For a product catalog, what should be cached and what should stay in blob storage?
  **A**: Metadata/thumbnails are cached; full images stay in blob storage. *(answered cold)*

---

## 3. Practical Exercise

- **Prompt**: Three related drills — (1) choose SQL vs. NoSQL for bank transfers vs. IoT sensor ingestion; (2) work through the sharding hot-shard problem and rebalancing cost; (3) match a cache strategy to three workload scenarios (write-heavy GPS pings, read-heavy news homepage, strong-consistency seat booking).
- **Approach / Solution**:
  - (1) Correctly chose SQL for bank transfers (ACID atomicity for transfers) and NoSQL for IoT sensors (flexible schema, acceptable eventual consistency) — both correct with solid reasoning, no hints needed.
  - (2) Needed a nudge to move from "balancing" to the specific hot-shard mechanism (sequential IDs concentrating writes on one shard); the rebalancing-cost answer (naive modulus change remaps nearly all keys, consistent hashing fixes it) was correct unaided.
  - (3) GPS pings: correctly landed on NoSQL + write-behind after a nudge, with correct risk framing. News homepage: cache-aside/long TTL was right, but the DB justification needed redirecting from "rigid schema"/ACID to read replicas for read scaling. Seat booking: surfaced a genuine misconception — first suggested write-through, then cache-aside, before being corrected that caching strategy doesn't solve concurrency; the actual fix is DB-level locking/transactions (e.g. `SELECT ... FOR UPDATE`) or a unique constraint.

---

## Flagged for Recheck
[progress.md](../../../study-plans/system-design/progress.md)

- **Caching ≠ concurrency control** — took two attempts to correct (write-through, then cache-aside, before landing on DB-level locking); a common, costly interview mistake — worth a cold recall check next session.
- Leaderless replication (Dynamo-style, quorum reads/writes) only mentioned in passing — worth a dedicated pass if time allows.
- **Week 2 functionally complete** (SQL vs. NoSQL, sharding, replication, cache strategies, indexing all covered).
