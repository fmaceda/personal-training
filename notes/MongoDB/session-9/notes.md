# Session Notes: MongoDB — Session 9

**Date**: 2026-09-21

---

## 1. Concepts Reviewed

- **Bucket pattern rollover pointer** — track a `currentBucketSeq` field on the parent document so appends go directly to the known-current bucket, with no scan needed to find the non-full one.
  - *Example*: `tripInfo.currentBucketSeq = 3` → new ping appends to `GPSPings.findOneAndUpdate({tripId, bucketSeq: 3}, {$push: {pings: newPing}})`; once that bucket hits 100 pings, increment to 4 and create a new bucket doc.
- **Dropping redundant back-references** — when a child collection already holds the parent's ID (e.g. `tripId` on each `GPSPings` bucket), don't also keep an array of child references on the parent — it recreates the exact unbounded-growth problem the bucket pattern was introduced to avoid.
- **GeoJSON `Point` shape for `2dsphere`** — a `2dsphere` index requires `{type: "Point", coordinates: [longitude, latitude]}`, not plain `lat`/`lng` number fields — and coordinate order is longitude first.
  - *Example*: `{ location: { type: "Point", coordinates: [-122.42, 37.77] } }`
- **Index direction must match the query's actual need, not the last similar index** — a "most recent first" pattern (descending) doesn't generalize to every sequential-data case; a chronological-reconstruction query (like a dispute GPS trail) needs ascending order instead.
- **Read preference only routes reads — it never offloads writes** — writes always go to the primary regardless of read preference; "secondary reduces primary write load" is a category error. The real case for `secondary` is read-only, staleness-tolerant, historical/immutable data (it offloads primary *read* load).
- **Write concern should match the value/frequency of the specific write, not the collection** — a high-frequency, low-value-per-write case (GPS pings every few seconds) can accept `w:1`; a low-frequency, high-value write on the same domain (finalizing a trip's fare) is worth paying `w:"majority"` for durability.
- **Shard key choice trades off between competing access patterns** — sharding `tripInfo` on `driverId` targets the earnings-by-driver query but turns the rider-history-by-`riderId` query into a scatter-gather across every shard; picking one over the other is a defensible judgment call based on which access pattern is higher-frequency, not a "correct" answer.
- **Monotonic shard key on a derived `ObjectId`** — a `tripId` that's itself (or derives from) a MongoDB `ObjectId` is quasi-monotonic, so sharding directly on it concentrates all *currently active* trips' writes on one shard/chunk; hashing the key fixes the hot-chunk risk while still keeping one trip's own documents co-located (deterministic hash per value).

---

## 2. Warm-Up: Questions & Answers

- **Q**: Mongoose `Order` schema with `customerId: ObjectId`, a `pre('save')` hook recalculating `totalWithTax`, and a `post('save')` audit-log hook. Running `Order.aggregate([{$match: {customerId: req.query.customerId}}, ...])` where `req.query.customerId` is a plain string — will the match work correctly, and will the hooks fire?
  **A**: No auto-cast to `ObjectId` (needs `new mongoose.Types.ObjectId(...)` manually), and no, hooks don't fire — `.aggregate()` bypasses Mongoose's schema/middleware layer entirely. *(nailed cold, both parts unprompted)*
- **Q**: Logistics company, nightly predictable batch load (2–5am), otherwise idle, already has a DevOps/Kubernetes team — Atlas or self-hosted?
  **A**: Self-hosted — predictable load reduces the value of Atlas's elasticity, and the existing DevOps team lowers the marginal cost of self-managing. *(predictability named cold; the DevOps-team half of the reasoning needed one nudge)*

---

## 3. Practical Exercise

- **Prompt**: Timed (~30–45 min) capstone — design the data layer for a ride-sharing app's trip history and driver location tracking: rider trip history, driver earnings by day/week, nearby-drivers dispatch, and support pulling a trip's full GPS breadcrumb trail for disputes. Cover schema, indexes, one aggregation pipeline, and replication/sharding posture end-to-end.
- **Approach / Solution**:
  - **Schema**: `driver {_id, name, tripsCount, ratingAvg, location: {type: "Point", coordinates: [lng, lat]}}`; `tripInfo {_id, startLocation, endLocation, driverId, riderId, fare, rating, tripDate, currentBucketSeq}`; `GPSPings {_id, tripId, bucketSeq, pings: [...]}` (bucket pattern, ~100 pings/bucket, rollover via `tripInfo.currentBucketSeq`).
  - **Indexes**: `tripInfo {riderId, tripDate: -1}` (rider history), `tripInfo {driverId, tripDate: -1}` (driver earnings), `driver` 2dsphere on the GeoJSON `location` field (nearby-drivers), `GPSPings {tripId, bucketSeq: 1}` (ascending — chronological dispute reconstruction, not "recent first").
  - **Aggregation** (dispute GPS trail): `db.gpsPings.aggregate([{$match: {tripId}}, {$sort: {bucketSeq: 1}}, {$unwind: "$pings"}])` — `$match`+`$sort` both served by the `{tripId, bucketSeq: 1}` index (ESR: equality then sort), `$unwind` preserves each bucket's own chronological ping order.
  - **Replication/sharding**: `primary`/`primaryPreferred` reads for nearby-drivers dispatch (needs fresh data); `secondary` reads for the dispute GPS trail (historical/immutable, staleness irrelevant). `w:1` for GPS ping writes (frequent, low value per write); `w:"majority"` for fare finalization (rare, high value, durability matters). Shard `tripInfo` on `driverId` (judgment call: optimizes the assumed-higher-frequency earnings query, accepts a broadcast cost on rider history). Shard `GPSPings` on a **hashed** `tripId` (plain `tripId` is `ObjectId`-derived and quasi-monotonic → hot-chunks against concurrently active trips; hashing fixes that while keeping each trip's own buckets co-located).
- **Complexity**: N/A (schema/systems design exercise, not an algorithmic complexity question).

---

## Flagged for Recheck

- Read-preference vs. write-load conflation (secondary reads never offload primary writes) — needed a direct explanation this session, not self-corrected; retest cold on a fresh scenario next session. See [progress.md](../../../study-plans/mongodb/progress.md) Session 9.
- Sort-direction and write-concern choices both initially defaulted to "whatever the nearest similar case used" (descending index order, uniform `w:1`) before being asked to re-derive from the specific query/value — mild pattern-matching variant of the plan's recurring directionally-correct-but-imprecise theme, not newly tracked on its own yet.
