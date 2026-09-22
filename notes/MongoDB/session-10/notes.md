# Session Notes: MongoDB — Session 10

**Date**: 2026-09-22

---

## 1. Concepts Reviewed

- **Read preference is unrelated to write mechanics, but resource contention is a real indirect effect** — `secondary` read preference never changes where writes go or how write concern acknowledgment works; the legitimate (indirect) benefit is that offloading reads frees CPU/IO/network capacity the primary would otherwise split between reads and writes.
  - *Example*: `w: "majority"` write + `secondary` reads on a comments service — the write path is 100% unaffected by the read preference setting; only contention for shared resources changes.
- **Time-window buckets don't need a rollover pointer** — unlike a sequential-counter bucket (e.g. `currentBucketSeq`), a time-anchored bucket (e.g. hourly) can be derived directly from the new item's own timestamp, with no stored "current bucket" field to read or increment.
  - *Example*: a sensor reading at `14:37` belongs to the `14:00–15:00` bucket purely by truncating its timestamp — no query or pointer needed.
- **Bucket pattern still needs to earn its keep over a plain reference** — "queried from one side only" isn't enough justification for bucketing; a plain one-to-many reference with a `{parentId, seq: -1}` index answers a "give me the last N" query just as well unless write volume/frequency specifically calls for reducing per-document overhead.
- **Junction collection vs. embed+multikey-index still hinges on two triggers** — unbounded growth of the array, *or* the relationship itself carrying its own data (e.g. votes have a value). Neither being present (like plain tags on a note) means embed + multikey index is enough; no junction collection needed.
- **A compound index can carry "covering-only" fields** — a field with no role in `$match`/`$sort` (like `totalAmount` in a range-only `$match` on `orderDate`) can still be added to a compound index purely so a later `$group`/`$project` can read it straight from the index entry instead of forcing a `FETCH`.
  - *Example*: `{orderDate: -1, customerId: 1, totalAmount: 1}` for `$match(orderDate range)` → `$group(customerId, sum totalAmount)`.
- **Delay `$lookup` past `$limit`, not just past `$match`** — the "filter before join" rule generalizes further: reduce to the fewest possible documents at *any* stage (including `$limit`) before paying a per-document `$lookup` cost, not only by filtering with `$match` first.
- **Correlated sub-pipeline `$lookup` for top-1-per-group** — `$lookup` with `let` + a sub-pipeline (`$match` on `$expr`/`$eq`, `$sort`, `$limit(1)`) is the right pattern for "each group's single most-recent/most-relevant related document," and can reuse an index designed for that same equality+sort shape.
  - *Example*: `{ from: "orders", let: {cid: "$customerId"}, pipeline: [{$match:{$expr:{$eq:["$customerId","$$cid"]}}}, {$sort:{orderDate:-1}}, {$limit:1}] }`.
- **Covering vs. index-usability are different failure modes** — `$ne`/`$nin` prevent the index from being *used at all* (falls back to `COLLSCAN`); a `FETCH` after a successful `IXSCAN` happens for a completely different reason: needing a field that simply isn't stored in the index.
- **Write-write conflict vs. write skew, re-derived on a new domain** — two transactions gifting credits to each other (A→B and B→A) both mutate the *same* two documents, so it's a write-write conflict (MongoDB aborts and retries the loser) — not write skew, which requires *different* documents sharing an invariant neither write touches directly.
- **Read preference and write concern don't both apply to every operation** — a pure write (like an `$inc` on `viewCount`) has no read preference to set; a pure read (like an aggregation dashboard) has no write concern of its own. Only assign the one that's actually relevant to what the operation does.
- **MongoDB hashed sharding: only one field can be hashed** — a compound shard key can mix a hashed leading field with plain range fields (e.g. `{videoId: "hashed", timestamp: 1}`), but you cannot hash multiple fields together as a combined hash.
- **Shard-key targeting requires an equality match on a *prefix*** — `mongos` can route to a specific shard/chunk only when the query supplies an equality match on a leading prefix of the compound shard key (field A, or A+B, or all three) — a query that only filters on a later field (like `userId` in `{videoId, timestamp}`) still broadcasts to every shard, full stop.
- **A per-shard secondary index makes an unavoidable broadcast cheaper** — when a query pattern can't be targeted by the shard key at all, adding a local secondary index (e.g. `{userId: 1, timestamp: -1}`) means every shard still answers its portion of the scatter-gather efficiently instead of falling back to a collection scan on each one.
- **Viral-value hot chunk is the "hot tenant" pattern under a new name** — a single very popular shard-key value (one viral video) creates the same risk as a single whale tenant: a compound key with a varying suffix field (like `timestamp`) keeps that value's chunk range splittable, so it stays a temporarily busy chunk rather than an unsplittable jumbo one.

---

## 2. Warm-Up: Questions & Answers

- **Q**: Article-comments service on a replica set, `w: "majority"` writes, `secondary` reads on the fetch endpoint. Does `secondary` read preference reduce load/latency on the primary's *write* handling?
  **A**: No — the write mechanism (primary receives write, waits for majority ack) is completely unaffected by read preference. There is a real but *indirect* benefit: offloading reads to secondaries frees primary CPU/IO/network capacity that would otherwise be split between reads and writes. *(first pass re-asserted the direct-benefit framing from Session 9; needed one guiding question to cleanly separate the two claims — now resolved with more precision than before)*
- **Q**: Hourly IoT sensor-reading bucket pattern (one bucket document per device per hour) — how does the app know which bucket to append a new reading to, without querying or maintaining a "current bucket" pointer?
  **A**: The reading's own timestamp determines its bucket directly (truncate to the hour) — no stored pointer or increment logic needed, unlike a sequential-counter bucket. *(needed one nudge away from reflexively reapplying Session 9's `currentBucketSeq` pointer mechanism; unprompted follow-up correctly proposed keeping a `bucketSeq` field only as an overflow escape valve)*

---

## 3. Practical Exercise

- **Prompt**: Full mock interview, 4 scenarios spanning schema design, indexing/aggregation, transactions, and replication/sharding. Full write-up: [`practice/mock-interviews/mongodb-design-mock.md`](../../../practice/mock-interviews/mongodb-design-mock.md).
- **Approach / Solution** (summary — see the mock-interview file and [progress.md](../../../study-plans/MongoDB/progress.md) Session 10 for full detail):
  - **Schema** (notes app): revisions → plain one-to-many reference by default, escalate to bucket pattern only if write volume justifies it; tags → embed array + multikey index (bounded, no relationship metadata), junction collection reserved for unbounded growth or relationship-specific data.
  - **Indexing + Aggregation** (top-20 customers dashboard): covering compound index `{orderDate: -1, customerId: 1, totalAmount: 1}`; pipeline `$match → $group → $sort → $limit(20) → $lookup(customers) → $unwind → $project`, `$lookup` deliberately delayed past `$limit`. Second index `{customerId: 1, orderDate: -1}` + correlated sub-pipeline `$lookup` for each customer's most recent order.
  - **Transactions** (credit gifting): multi-document transaction required (compensating-write risk otherwise); simultaneous opposite-direction gifts are a write-write conflict (same two documents), not write skew — MongoDB aborts/retries the loser.
  - **Replication + Sharding** (video streaming): `videos` metadata gets `w: "majority"` + `secondary` reads; `viewCount` increments get `w: 1` only (pure write, no read preference applies); trending dashboard gets `secondaryPreferred` only (pure read, no write concern applies). `watchEvents` shard key: `{videoId: "hashed", timestamp: 1}` — targets per-video queries on the hashed prefix, keeps a viral video's chunk splittable via the `timestamp` suffix, accepts `userId`-query broadcast as a deliberate trade-off mitigated by a per-shard `{userId: 1, timestamp: -1}` secondary index.
- **Complexity**: N/A (schema/systems design exercise).

---

## Flagged for Recheck

- Shard-key prefix-targeting rule (equality match on a compound key's *prefix* required for `mongos` to route to a specific shard) and the single-hashed-field-per-compound-key constraint — both newly taught this session, retest cold on a fresh scenario next session. See [progress.md](../../../study-plans/MongoDB/progress.md) Session 10.
- Read-preference-vs-write-concern operation-type conflation (assigning both to every operation regardless of whether it actually reads, writes, or both) — new variant of the plan's recurring directionally-correct-but-imprecise pattern; watch for recurrence.
- Defaulting to whichever pattern (bucket pattern, junction collection) was most recently exercised instead of re-deriving from the current access pattern — recurred twice this session, once even overriding a relationship (tags) already correctly resolved in Week 1 Session 2.
