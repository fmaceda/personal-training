# Session Notes: MongoDB — Session 8

**Date**: 2026-09-17

---

## 1. Concepts Reviewed

- **Atlas vs. self-hosted trade-off** — Atlas trades ops burden (backups, scaling, patching) for a pay-as-you-go cost model; good startup default (free tier), but predictable load + existing DevOps capacity/infra can tip the calculus back toward self-hosted
  - *Example*: mid-size, profitable company, predictable AWS-hosted traffic, existing DevOps team — elasticity buys less, and Atlas's ops-savings are now "paying for something we could staff ourselves"
- **Atlas managed backups/scaling** — automated continuous backups + point-in-time restore, and cluster/shard resizing via UI/API, vs. owning that tooling yourself self-hosted *(no example needed — operational fact)*
- **Mongoose schema casting/validation** — enforces field types and required fields at the application layer before a write reaches the driver, which raw MongoDB collections don't do natively
  - *Example*: inserting `{tpyo: "field", age: "twenty"}` succeeds silently via the native driver, but Mongoose would reject/cast it against a defined schema
- **`.aggregate()` bypasses the Mongoose schema layer** — automatic string→ObjectId casting and `pre`/`post` hooks only apply on schema-routed query-builder methods, not inside aggregation pipeline stages
  - *Example*: `$match: { userId: someStringId }` inside `.aggregate()` silently matches nothing unless manually cast as `new mongoose.Types.ObjectId(someStringId)`
- **`.populate()` vs. `$lookup`** — Mongoose's `.populate()` issues its own separate query round-trip(s) rather than compiling to a single `$lookup` stage, which can mean more round-trips than an equivalent raw aggregation
- **Database profiler (`db.setProfilingLevel`)** — level `0` off, `1` logs only slow ops (default >100ms) to the capped `system.profile` collection, `2` logs everything (high overhead, short debugging windows only)
- **Slow query log** — `mongod`'s own log also records slow ops above the same threshold, without needing profiling enabled
- **Atlas Performance Advisor** — passively watches slow-query-log query shapes and proactively suggests missing indexes

---

## 2. Warm-Up: Questions & Answers

- **Q**: Sharded on `{tenantId: 1}` with high overall cardinality, but one tenant is 40% of the collection — does high cardinality protect against a jumbo/unsplittable chunk here?
  **A**: No — chunk splitting works on the value range *within* a chunk, and a chunk that's essentially one tenant's value has no boundary to split on. Fix: compound key `{tenantId, otherField}`. *(nailed cold, no nudge — confirms Session 7's flagged item is genuinely resolved)*
- **Q**: Sharding `events` on `{createdAt: 1}` (current timestamp at insert) — why does this produce a hot chunk, and would more shards fix it?
  **A**: Every insert has the highest key value, so it always lands in the same (highest-range) chunk regardless of shard count — write traffic never distributes. Fix: a non-monotonic key, or hashing. *(nailed cold, no nudge — confirms Session 7's flagged item is genuinely resolved)*

---

## 3. Practical Exercise

- **Prompt**: Discussion-style — no formal coding exercise this session. Reasoning exercises: (1) when to lean self-hosted over Atlas given a mid-size/predictable-load/existing-DevOps scenario, (2) what Mongoose's schema concretely buys you over raw inserts, (3) a specific case where Mongoose's abstraction fights MongoDB's native behavior, (4) why profiling level 2 isn't run continuously in production.
- **Approach / Solution**: See [progress.md](../../../study-plans/mongodb/progress.md) Session 8 for full reasoning on each.
- **Complexity**: N/A (conceptual/judgment-call session, not algorithmic)

---

## Flagged for Recheck

- None newly flagged this session — both items carried over from Session 7 were retested cold and confirmed resolved.
- See [progress.md](../../../study-plans/mongodb/progress.md) Session 8 for full detail.
