# MongoDB Shard Key Selection Heuristics

## The principle
A good shard key must satisfy three properties simultaneously — **high cardinality**, **even distribution**, and **non-monotonic** insert pattern — *and* still let `mongos` target the dominant query pattern. Optimizing for even write distribution alone can produce a key that broadcasts every read to every shard; optimizing for read targeting alone can produce a hot chunk. Check both.

## The two classic failure modes
- **Monotonically increasing key → hot chunk on writes**: if the key (or its leading field) always increases with each insert (`createdAt`, an `ObjectId`-derived field, an auto-increment ID), every new document lands in the single highest-range chunk. 100% of write traffic funnels through one shard regardless of shard count. Fix: a non-monotonic key, or hash the field.
- **Low-cardinality (or per-value-skewed) key → unsplittable jumbo chunk**: a chunk range is split by value range; if one value (or a small set of values) accounts for a large share of the collection, its chunk(s) can't be split further no matter how many total distinct values exist elsewhere. This is a **per-value skew** problem, not an aggregate-cardinality problem — a field can have thousands of distinct values overall and still jumbo-chunk on one "whale" value (e.g., one enterprise tenant in a multi-tenant `tenantId` key). Fix: a compound key (`{skewedField, subfield}`) so that one value's own data can still be split across sub-ranges.

## Targeting rules (the part that's easy to get backwards)
- `mongos` can only route a query directly to a specific shard/chunk when the query supplies an **equality match on a leading prefix** of the shard key (the leading field, or leading fields in order). A field that exists *anywhere else* in the compound key — but isn't part of that leading prefix, or isn't filtered with equality — does **not** help targeting at all. A query missing the leading field(s) broadcasts (scatter-gather) to every shard.
- A shard key can contain **only one hashed field**. Hashing spreads writes evenly (defeats monotonicity) but destroys range-query locality on that field — you can't hash two fields to "double-spread" a key.
- A hashed leading field still supports equality targeting (the query supplies the pre-hash value, `mongos` hashes it the same way), so `{fieldA: "hashed", fieldB: 1}` still targets cleanly on an equality match against `fieldA` alone.

## Worked shape
For an access pattern with one dominant equality-lookup field (e.g., `videoId`, `deviceId`, `tenantId`) plus a secondary field the workload also queries on (e.g., `userId`) that *isn't* part of the key:
1. Hash the dominant field if its natural values are monotonic/sequential (e.g., `ObjectId`-derived) — this fixes the hot-chunk risk while preserving equality-targeting and same-parent locality (a deterministic hash keeps one entity's own records co-located).
2. Accept that queries filtering only on the secondary field will broadcast — that's an unavoidable trade-off of not including it in the shard key.
3. Mitigate the broadcast's cost (not its existence) with a **per-shard secondary index** on the secondary field, so each shard's local lookup for its share of the scatter-gather stays index-backed and cheap.

## Where this came from
Distilled from the [MongoDB plan](../../study-plans/mongodb/plan.md) Week 3 (Session 7 — monotonic/low-cardinality failure modes, "hot tenant" jumbo-chunk nuance) and Week 4's mock interview (Session 10 — a video-streaming `watchEvents` shard-key design that required two genuinely new facts taught directly: the single-hashed-field constraint and the prefix-targeting rule, after an initial `{videoId, timestamp}` design named no specific hashed field and missed the `userId`-broadcast trade-off entirely). Final design: `{videoId: "hashed", timestamp: 1}` plus a per-shard `{userId: 1, timestamp: -1}` secondary index to keep the accepted `userId`-broadcast cheap.

## Where this generalizes
Any horizontally-partitioned/sharded data store (MongoDB, Cassandra, DynamoDB partition keys, Vitess/CockroachDB range keys) — the cardinality/distribution/monotonicity criteria and the "only a leading prefix helps routing" rule are general partitioning concerns, not MongoDB-specific implementation trivia.
