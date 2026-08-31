# Session Notes: MongoDB — Session 1

**Date**: 2026-08-31

---

## Topics Reviewed

- **Normalization update anomalies (bridge from databases plan)** — duplicating data across rows risks inconsistency if only some copies get updated; normalization avoids this by keeping each fact in one place, at the cost of needing a JOIN to reassemble related data at read time.
  - *Example*: post title duplicated into 50 comment rows — edit the title, some rows don't get updated → inconsistent data.
- **MongoDB's embed-by-default posture** — opposite default from relational DBs: embedding avoids a JOIN (no native cross-collection join; `$lookup` is an expensive escape hatch) and gives atomic single-document reads/writes.
- **Embed vs. reference trade-offs** — embedding costs: 16MB document size cap, and rewriting the whole parent doc on every child change if the child updates independently/often.
- **One-to-few** — small, bounded, always read with parent → embed.
  - *Example*: a user's 2-3 shipping addresses.
- **One-to-many (unbounded)** — could exceed 16MB or grow forever → reference, or bucket.
  - *Example*: comments on a post, sensor readings.
- **Bucket pattern** — group children into fixed-capacity (or time-windowed) documents to get mostly-single-document reads without unbounded growth.
  - *Example*: `comment_bucket` docs keyed `{postId, bucketSeq}`, capped at 100 comments each; track `commentCount`/`lastBucketSeq` on the parent instead of an array of bucket IDs (an array of bucket IDs just reintroduces unbounded growth one level up).
- **Many-to-many → junction/reference collection, not bucketing** — one document per relationship, queried via indexes; no grouping needed since each relationship doc is already tiny.
  - *Example*: `Follows` collection `{followerId, followeeId, createdAt}`, indexed on both `{followeeId}` and `{followerId}` for paginated "who follows X" / "who does X follow" queries.
- **Extended reference pattern** — keep a live reference (ID) plus a small denormalized display snapshot, to avoid a join on every list/feed render; accept staleness until re-synced.
  - *Example*: a post stores `{authorId, authorName, authorAvatarUrl}` instead of just `authorId`, so a post feed doesn't need a `$lookup` per row.
- **Immutable snapshot for correctness** (different motivation than extended reference — correctness, not just performance) — freeze fields that must never change retroactively.
  - *Example*: order line item stores `{productId, productName, sku, unitPrice, quantity}` — `unitPrice`/`productName` are frozen at purchase time; `productId` stays as a live reference for navigation/comparison only, never re-derives the order's total.
- **Recognizing when a pattern does *not* apply** — line items on an order are naturally bounded (a handful to low hundreds), so bucketing them would be over-engineering even though line items are technically "one-to-many."
- **`$jsonSchema` validation** — `db.createCollection(name, { validator: { $jsonSchema: {...} } })`, using `bsonType` (not plain JSON Schema `type`), `required`, `enum`, and nested `properties`/`items` for subdocuments/array elements.
  - *Example*:
    ```js
    status: { enum: ["pending", "paid", "shipped", "delivered", "cancelled"] }
    ```
- **Validation refinements** — `pattern` for regex-shaped string fields (e.g., a SKU format); `validationAction: "warn"` to log-not-reject during a soft rollout against existing non-conforming data.
- **Schema versioning** — `schemaVersion` field + migrate-on-read (transform old-shape docs in the app layer on read, optionally write back).
  - *Example failure mode*: a DB-level query/index built assuming the new shape will silently **not match** unmigrated documents — migrate-on-read only fixes what the app sees after fetching, not what a raw query matches on disk. Argues for pairing it with a background batch migration for long-lived data.

---

## Flagged for Recheck
*(Carried over from progress.md's "To revisit" section)*

- Terminology mix-up between "bucket pattern" and "junction/reference collection" for many-to-many — both avoid an unbounded embedded array, but solve different access-pattern problems (grouped combined reads vs. independently-queried relationships). See [progress.md](../../../study-plans/MongoDB/progress.md).
