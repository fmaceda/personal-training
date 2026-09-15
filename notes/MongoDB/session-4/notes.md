# Session Notes: MongoDB — Session 4

**Date**: 2026-09-15

---

## 1. Concepts Reviewed

- **Multikey index** — indexing an array field creates one index entry *per array element*, each entry pointing back to its owning document like any ordinary (non-unique) key.
  - *Example*: `db.products.createIndex({tags: 1})` on `{tags: ["outdoor", "travel", "durable"]}` → 3 index entries (`"outdoor"`, `"travel"`, `"durable"`), all pointing to the same document.
- **Compound index on two array fields — disallowed** — indexing two array fields together would require one entry per *combination* of elements (a cartesian product per document), so MongoDB refuses to build it outright ("cannot index parallel arrays") rather than allow the blow-up.
  - *Example*: `db.products.createIndex({tags: 1, sizes: 1})` where both `tags` and `sizes` are arrays → error at index-creation time.
- **Text index** — a special index type supporting `$text` search (tokenizes strings, strips stop words, ranks by relevance via `$meta: "textScore"`). One text index per collection (can span multiple fields).
  - *Example*: `db.articles.createIndex({title: "text", body: "text"})`, then `db.articles.find({$text: {$search: "mongodb indexing"}}, {score: {$meta: "textScore"}}).sort({score: {$meta: "textScore"}})`.
- **Geospatial (`2dsphere`) index** — a B-tree can only preserve *one linear sort dimension*, but "close in 2D space" isn't captured by sorting on `lat` or `lng` alone. `2dsphere` uses a hierarchical grid encoding (S2 geometry) so spatially-close points are also close in the encoded sort order, restoring a "one seekable slice" query for proximity/shape queries.
  - *Example*: `db.restaurants.createIndex({location: "2dsphere"})`, then `db.restaurants.find({location: {$near: {$geometry: {type: "Point", coordinates: [-73.99, 40.73]}, $maxDistance: 2000}}})` (within 2km).
- **Leading-anchored vs. unanchored `$regex` and index usage** — an anchored regex (`/^john/`) behaves like a prefix range scan, since all matching strings sort contiguously; an unanchored regex (`/john/`) could match anywhere in the string, so matches are scattered through the sort order and the index can't seek directly to them. Same "one contiguous seekable slice" principle as `$ne`/`$nin`, applied to a different operator.
  - *Example*: index on `{email: 1}` — `find({email: /^john/})` can seek a prefix range; `find({email: /john/})` generally can't.
- **Low-selectivity fields and index usage** — an index scan followed by a document fetch is random I/O per match; a collection scan is sequential I/O. When a field's value is heavily skewed (e.g., 99% `"active"`), scanning the index for the common value plus fetching each document can cost more than just scanning the collection directly — the optimizer may prefer `COLLSCAN` even with a matching index available.
  - *Example*: index on `{status: 1}` where 99% of documents are `"active"` — `find({status: "active"})` may not benefit from the index the way `find({status: "rare_value"})` would.
- **Covered query** — a query fully answered from the index alone (filter *and* projection fields all present in the index), so MongoDB never touches the actual documents. Shows as `totalDocsExamined: 0` in `explain()`.
  - *Example*: index `{status: 1, _id: 1}`, query `find({status: "active"}, {_id: 1})`.
- **`explain()` — `nReturned` vs. `totalDocsExamined`** — equal values mean every document examined was a genuine match (an efficient seek); a large gap (e.g., `nReturned: 5`, `totalDocsExamined: 5000`) means the plan examined far more documents than it needed to, a sign of low selectivity or a poorly-ordered compound index.
  - *Example*: `db.orders.find({customerId: "C1", status: "shipped"}).explain("executionStats")` with index `{customerId: 1, status: 1}` — `nReturned: 5, totalDocsExamined: 5` = efficient. See additional worked example below.
- **Aggregation pipeline stages** — a sequence of transformations, each stage's output feeding the next.
  - `$match` — filters documents (like `find()`'s query); put early so it can use an index.
    - *Example*: `{ $match: { status: "open" } }`
  - `$group` — buckets documents by a key (`_id`) and computes one or more accumulator fields (`$sum`, `$avg`, `$push`, `$max`, `$min`) **in the same pass**, per bucket. Key gotcha this session: a `$group` stage collapses documents down to just `_id` + its accumulator fields — a second `$group` afterward has nothing left of the original per-document data to work with, so multiple accumulators belong in *one* `$group` stage, not several in sequence.
    - *Example*: `{ $group: { _id: "$tags", questionCount: { $sum: 1 }, avgVotes: { $avg: "$voteCount" } } }`
  - `$project` — reshapes the output document (include/exclude/compute fields).
    - *Example*: `{ $project: { title: 1, tagCount: { $size: "$tags" } } }`
  - `$sort` — orders results by one or more fields.
    - *Example*: `{ $sort: { questionCount: -1 } }`
  - `$lookup` — a left-outer-join equivalent against another collection. `localField` is the field on the *current* (in-pipeline) document; `foreignField` is the field on the *joined* collection that holds the matching value — the foreign key lives wherever it's actually defined in the schema, not necessarily on the "local" side. Key gotcha this session: initially reversed which side was local vs. foreign.
    - *Example*: `{ $lookup: { from: "answers", localField: "_id", foreignField: "questionId", as: "answers" } }` (joining `questions` → `answers`, where the FK `questionId` lives on `answers`).
  - `$unwind` — flattens an array field into one document per element; typically used before a `$group` that needs to treat each array element as its own group key.
    - *Example*: `{ $unwind: "$tags" }` turns one question with 3 tags into 3 documents, one per tag.
  - `$addFields` — adds/overwrites fields without dropping the rest of the document (unlike `$project`, which requires listing everything you want to keep). Used instead of `$group`/`$unwind` when you just need a derived value like an array's length.
    - *Example*: `{ $addFields: { answerCount: { $size: "$answers" } } }`

---

## 2. Warm-Up: Questions & Answers

- **Q**: For `db.shipments.find({carrier: "FedEx", weightKg: {$gt: 5, $lt: 50}}).sort({shippedAt: 1})`, which compound index — `{carrier: 1, shippedAt: 1, weightKg: 1}` or `{carrier: 1, weightKg: 1, shippedAt: 1}` — satisfies the sort without an in-memory sort stage, and why at the B-tree level?
  **A**: The first (ESR order). After the `carrier` equality match narrows to one sub-tree, that sub-tree is already ordered by `shippedAt`, so the cursor can walk it directly. The second index orders by `weightKg` first, so within the matching weight range, `shippedAt` values are scattered — forcing an in-memory sort. *(Answered fully correctly and unprompted, with the most precise version of this explanation yet — including exactly why the wrong order breaks the sorted-stream property.)*
- **Q**: With an index on `{warehouseId: 1, status: 1}`, why can't `find({warehouseId: "W12", status: {$nin: [...]}})` use the index on `status` as a single seek?
  **A**: A B-tree index answers one contiguous seekable slice; negation describes disjoint slices, which generally can't be served as one seek — MongoDB ends up scanning most/all of the relevant entries. *(Correct, cold, stated in own words rather than repeating prior session's exact phrasing.)*

---

## 3. Practical Exercise

- **Prompt 1**: Write an aggregation pipeline against `questions` (Q&A platform schema) returning, per tag, the question count and average vote count, sorted by count descending.
  **Approach / Solution**: `$unwind: "$tags"` → `$group: {_id: "$tags", questionCount: {$sum: 1}, avgVotes: {$avg: "$voteCount"}}` → `$sort: {questionCount: -1}`. Initially proposed two sequential `$group` stages (one per accumulator); corrected to a single `$group` with both accumulator fields once shown that `$group` discards non-accumulator fields.
  **Complexity**: One pass over the unwound documents; no formal Big-O treatment given (conceptual pipeline design, not algorithmic).
- **Prompt 2**: Write a pipeline against `questions` that attaches each question's answers via `$lookup` and computes `answerCount`.
  **Approach / Solution**: `$match` → `$lookup: {from: "answers", localField: "_id", foreignField: "questionId", as: "answers"}` → `$addFields: {answerCount: {$size: "$answers"}}` → `$sort: {answerCount: -1}`. Initially reversed `localField`/`foreignField`; self-corrected after being asked where the FK field actually lives. Correctly chose `$addFields`+`$size` over `$group`/`$unwind` unprompted.
  **Complexity**: `$lookup` cost scales with the size of the foreign collection per matched document (not formally covered this session — flagged as a pending Week 2 topic).

---

## Additional Example: `explain()` walkthrough (requested for this session's notes)

Given index `{warehouseId: 1, status: 1}` on `inventory`, and:
```js
db.inventory.find({ warehouseId: "W12", status: "active" }).explain("executionStats")
```
Key fields to read in `executionStats`:
- `executionStages.stage`: `"IXSCAN"` (used the index) vs. `"COLLSCAN"` (full collection scan).
- `nReturned`: documents actually returned (matches).
- `totalKeysExamined`: index entries examined.
- `totalDocsExamined`: documents fetched from the collection after the index scan.

If `nReturned: 12`, `totalKeysExamined: 12`, `totalDocsExamined: 12` → every index entry examined was a real match, and every match required one document fetch — an efficient, fully-selective compound-index seek (no covered query here since the filter fields are output implicitly but no projection was tested).

Contrast with `status: {$nin: ["discontinued", "recalled"]}` on the same index: expect `totalKeysExamined` to be much larger than `nReturned` (most `status` values within the `warehouseId: "W12"` sub-tree get examined and then filtered out) — the visible fingerprint of the negation problem from Session 3, now traceable in a real `explain()` plan rather than just reasoned about abstractly.

---

## Flagged for Recheck

- `$group`-output-shape (multiple accumulators belong in one stage, not sequential `$group`s) and `$lookup` local/foreign direction — both corrected same-session; watch for recurrence on a fresh aggregation scenario before considering resolved.
- Still pending from Week 2's task list: sorts in a direction not covered by the index, pipeline-performance rules (`$lookup` cost, avoiding unnecessary `$unwind` before `$group`), and 3+ more practice aggregation pipelines. See [progress.md](../../../study-plans/MongoDB/progress.md) Session 4.
