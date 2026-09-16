# Session Notes: MongoDB — Session 5

**Date**: 2026-09-15

---

## 1. Concepts Reviewed

- **Sort direction vs. compound index order — single remaining sort field** — after an equality prefix fixes the leading field(s), if only one sort field remains, MongoDB can walk that index range *backward* to satisfy the opposite sort direction for free (no in-memory sort).
  - *Example*: index `{status: 1, createdAt: -1}`, query filters `status` (equality) and sorts `{createdAt: 1}` (ascending) — the index stores that sub-range sorted `createdAt` descending, but a reverse scan gives ascending order directly.
- **Sort direction vs. compound index order — multi-field forward/reverse/mixed** — reversing index traversal flips *every* remaining sort field's direction simultaneously, not selectively. A sort can be satisfied without an in-memory sort only if it exactly matches the index's stored order, or its exact full opposite — any mixed-direction combination matches neither and forces an in-memory sort.
  - *Example*: index order (after equality prefix) `createdAt: -1, priority: -1` → forward gives `(desc, desc)`, reverse gives `(asc, asc)`. A sort of `{createdAt: 1, priority: 1}` matches the reverse case (index-only). A sort of `{createdAt: 1, priority: -1}` (mixed) matches neither — forces an in-memory sort.
- **Aggregation pipeline performance — filter before join** — placing `$match` before `$lookup` (rather than after) does two things: lets MongoDB use an index on the match fields instead of a collection scan, and avoids paying `$lookup`'s cost — effectively one query against the foreign collection *per input document* — on documents that would just be discarded anyway.
  - *Example*: `{$match: {status: "shipped"}} → {$lookup: ...} → {$sort: ...}` instead of `$lookup` first.
- **Live `explain("executionStats")` verification** — reading a real before/after index comparison rather than just predicting from theory: `COLLSCAN` (`totalDocsExamined` = full collection) → create the predicted compound index → `FETCH` over `IXSCAN` (`totalDocsExamined` drops to match `nReturned`), with no `SORT` stage once the index order satisfies the requested sort. `FETCH` is still needed even with a good index whenever the query isn't fully covered (index doesn't store every field the query returns).
  - *Example*: `db.movies.find({year: 2015}).sort({"imdb.rating": -1})` — before index: `COLLSCAN`, `totalDocsExamined: 21349`, `nReturned: 480`. After `createIndex({year: 1, "imdb.rating": -1})`: `FETCH`→`IXSCAN`, `totalDocsExamined: 480`, no `SORT` stage.
- **Efficient pipeline stage ordering in practice** — filter with a single `$match` covering all filterable conditions (equality, range, type-safety checks) as early as possible; avoid unwinding an array just to match on it when MongoDB can match directly against the array field; put `$sort`+`$limit` before a reshaping `$project` so reshaping work is only done on the winning documents.
  - *Example*: top-5 highest-rated Comedy movies since 2000 — `{$match: {year: {$gte: 2000}, genres: "Comedy", "imdb.rating": {$type: "number"}}} → {$sort: {"imdb.rating": -1}} → {$limit: 5} → {$project: {title: 1, year: 1, "imdb.rating": 1}}` (no `$unwind` needed at all, since `$match` can test an array field directly).

---

## 2. Warm-Up: Questions & Answers

- **Q**: For `orders`, write a pipeline giving each customer's total order count and total amount spent — how many `$group` stages, and what does it look like?
  **A**: One `$group` stage: `{$group: {_id: "$customerId", totalOrders: {$sum: 1}, totalAmountSpend: {$sum: "$amount"}}}`. *(Correct, fully unprompted — confirms Session 4's `$group`-shape mistake is genuinely resolved.)*
- **Q**: For a `$lookup` from `customers` to `orders` (each order has `customerId` referencing the customer's `_id`), which field is `localField` and which is `foreignField`?
  **A**: `localField: "_id"` (on `customers`), `foreignField: "customerId"` (on `orders`). *(Correct, fully unprompted — confirms Session 4's `$lookup`-direction mistake is genuinely resolved.)*

---

## 3. Practical Exercise

- **Prompt 1**: Predict + verify: for `sample_mflix.movies`, `find({year: 2015}).sort({"imdb.rating": -1})` — what compound index applies, and confirm live with `explain("executionStats")` before and after creating it.
  **Approach / Solution**: Predicted `{year: 1, "imdb.rating": -1}` (equality then sort — ESR). Verified live: before index, `COLLSCAN`, `totalDocsExamined: 21349`, `nReturned: 480`; after `createIndex`, `FETCH`→`IXSCAN`, `totalDocsExamined: 480`, no `SORT` stage. Fully correct and unprompted throughout, including explaining why `FETCH` is still present (not a covered query).
- **Prompt 2**: Average `runtime` per genre, sorted highest to lowest.
  **Approach / Solution**: `{$unwind: "$genres"} → {$group: {_id: "$genres", avgRuntime: {$avg: "$runtime"}}} → {$sort: {avgRuntime: -1}}`. Initially omitted the `$sort` stage; added correctly once prompted.
- **Prompt 3**: Attach each movie's comments (`comments.movie_id` → `movies._id`) and add a `commentCount` field.
  **Approach / Solution**: `{$lookup: {from: "comments", localField: "_id", foreignField: "movie_id", as: "comments"}} → {$addFields: {commentCount: {$size: "$comments"}}}`. Fully correct and unprompted, including join direction.
- **Prompt 4**: Top-5 highest-rated Comedy movies since 2000, returning only `title`, `year`, `imdb.rating`.
  **Approach / Solution**: First attempt omitted the `year >= 2000` filter and unwound `genres` before matching (inefficient — matching an array field directly doesn't need `$unwind`). Final: `{$match: {year: {$gte: 2000}, genres: "Comedy", "imdb.rating": {$type: "number"}}} → {$sort: {"imdb.rating": -1}} → {$limit: 5} → {$project: {title: 1, year: 1, "imdb.rating": 1}}`. Self-noticed the `imdb.rating` type inconsistency (some values are empty strings) as a real data-quality catch.

---

## Flagged for Recheck

- Applying the "filter early / match before lookup or unwind" performance rule **automatically** during pipeline construction, not just when asked about it directly — Exercise 4 (Prompt 4 above) caught this rule not yet being applied under construction pressure minutes after it was taught. Watch for recurrence on a fresh pipeline-design exercise next session.
- Light re-check: the corrected sort-direction reversal mental model (reversal flips every index field's direction at once) on one more fresh compound-index example, to confirm full internalization.
- Week 2 is now complete — Week 3 (transactions, replication, sharding) starts next session. See [progress.md](../../../study-plans/MongoDB/progress.md) Session 5.
