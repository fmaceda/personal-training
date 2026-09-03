# Progress Log: MongoDB

---

## Session Log

### [2026-08-31] Session 1
**Duration**: ~1 session (Week 1: Document Modeling & Schema Design)
**Covered**:
- Warm-up/prereq bridge: normalization update anomalies and join cost at read time (databases plan Week 1/2 not yet formally started — covered just-in-time since MongoDB plan assumes it)
- MongoDB's default posture: embed-by-default vs. relational normalize-by-default, and why (atomic single-document reads, no native cross-collection JOIN, `$lookup` as an expensive escape hatch)
- Embed vs. reference trade-offs: 16MB document size limit, write-frequency/contention cost of rewriting a parent on every child change
- One-to-few / one-to-many (unbounded) / many-to-many patterns, with the bucket pattern for unbounded one-to-many (e.g., `{postId, bucketSeq}` keyed comment buckets) — and explicitly when *not* to reach for it (many-to-many like followers just needs an indexed junction collection, not bucketing)
- Extended reference pattern (denormalized display snapshot alongside a live reference, e.g., `authorId` + `authorName`) vs. immutable snapshot for correctness (order line items freezing `unitPrice`/`productName` at purchase time, `productId` kept as a live reference for comparison/navigation)
- Practice: modeled 3 schemas end-to-end (blog w/ comments, e-commerce order w/ line items, social app followers), each with justified embed/reference/bucket/junction-collection decisions
- Practice: wrote a working `$jsonSchema` validator for the order schema (required fields, `bsonType`, `enum` on `status`, nested `items` validation on the `lineItems` array) — plus `pattern` for regex-shaped fields and `validationAction: "warn"` for soft rollout
- Schema versioning: `schemaVersion` field + migrate-on-read, and its failure mode (unmigrated documents silently missed by DB-level queries/indexes that assume the new shape, not just "stale" data)

**Problems solved**:
| Problem | Difficulty | Result | Notes |
|---|---|---|---|
| Blog (post + comments) schema | Easy | ✅ | Correctly bucketed comments; needed a nudge on author (full embed → extended reference) |
| E-commerce order (+ line items) schema | Easy | ✅ | Initially over-applied bucketing to line items (bounded, not unbounded) before self-correcting; got the price-snapshot immutability requirement unprompted-ish after one nudge |
| Social app followers schema | Easy | ✅ | Identified unbounded-array problem correctly; mislabeled the fix as "bucket pattern" when it was actually a junction/reference collection — corrected on explanation |
| `$jsonSchema` validator for orders | Easy | ✅ | Clean syntax on first attempt (required, bsonType, enum, nested array `items`) |

**Self-rating** (1–5): 5
**Key takeaway**: Embed vs. reference isn't one rule — it's four distinct sub-decisions (unbounded growth → bucket or reference; display-performance duplication → extended reference; correctness/immutability → frozen snapshot; true many-to-many → junction collection with indexes), and the "fix" for one failure mode (e.g., bucketing) can silently reintroduce another (unbounded bucket-ID array) if applied without checking cardinality first.
**To revisit**: Terminology mix-up between "bucket pattern" and "junction/reference collection" for many-to-many (both avoid embedding an unbounded array, but they solve different access-pattern problems) — watch for this recurring in Week 2/3 if a similar shape comes up.

---

*(Copy the session block above for each new session)*

---

## Milestone Tracker
| Milestone | Target Date | Done |
|---|---|---|
| Week 1 complete | | [ ] (6.5/7 tasks done — "Review: Problem-Solving Framework" completed 2026-09-03 outside session; only the cold end-to-end checkpoint remains) |
| Week 2 complete | | [ ] |

---

## Quiz Results
| Date | Score | Weak areas flagged |
|---|---|---|
| | | |
