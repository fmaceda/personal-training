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

### [2026-09-14] Session 2
**Duration**: ~1 session (Week 1 checkpoint)
**Covered**:
- Warm-up: 2 cold recall questions re-testing Session 1 content
  - Bucket vs. junction/reference collection for a followers many-to-many — named junction collection correctly and immediately this time (unlike Session 1); the precise *why-not-bucket* mechanism (bucket groups children for a fixed combined read; a follows-relationship needs independent bidirectional point lookups) needed one guided nudge before being stated fully
  - Extended reference vs. immutable snapshot for an order line item — answered correctly and precisely, fully unprompted
- Bookkeeping: reconciled `plan.md`'s "Review: Problem-Solving Framework" checkbox, which was already completed 2026-09-03 outside a formal session but left unchecked
- Main work: Week 1 checkpoint — cold, one-paragraph Q&A-platform scenario (questions/answers/comments, votes, tags, asker), full schema design across all 5 relationships:
  - Answers ↔ comments: embed (one-to-few) — correct, unprompted
  - Question ↔ asker: extended reference — correct, unprompted
  - Users ↔ votes: junction collection (`{userId, resourceType, resourceId}`) + denormalized vote-count on the target document — correct design and solid production instinct; one wording slip (`resourceType` listed as `answer, comment` when the scenario only has votes on questions and answers, never comments)
  - Questions ↔ tags: initially hedged between junction collection and embedding; after a guiding question (does the relationship carry its own data? which side is bounded?) landed correctly, unprompted, on embedding the tag array on the bounded side (question) plus a multikey index for the reverse lookup — a clean preview of Week 2 content
  - Questions ↔ answers: took **two wrong pattern names** before landing correctly. First called it bucket pattern (needed a full direct explanation: bucket groups children for combined reads, but an answer needs independent per-document identity for its own vote count/accepted-flag/being a comment-parent). Second attempt, after correctly restating *why* independent identity is needed, mislabeled the fix as junction pattern (needed a second full direct explanation: junction is specifically for many-to-many with two foreign keys; questions↔answers is one-to-many with a single `questionId` FK — the correct name is just the plain one-to-many reference pattern). Landed correctly, unprompted, on the third attempt
- Wind-down: first teach-back attempt was too thin ("learned about using different patterns") and was sent back; second attempt covered the cardinality → embed/reference reasoning and named the specific patterns generally, but still didn't reference today's two specific corrections even when asked to

**Problems solved**:
| Problem | Difficulty | Result | Notes |
|---|---|---|---|
| Q&A platform schema (questions, answers, comments, votes, tags) — Week 1 checkpoint | Medium | ✅ | 3 of 5 relationships correct unprompted or with one nudge; the questions↔answers relationship needed two full direct explanations before the correct pattern name (one-to-many reference, not bucket, not junction) landed |

**Self-rating** (1–5): 4
**Key takeaway**: The underlying diagnostic reasoning (cardinality, whether a child needs independent write/identity, whether a relationship carries its own data, which side of an asymmetric many-to-many is bounded) was consistently sound and often unprompted — but *naming* the correct pattern from that diagnosis is still shaky specifically around "this child needs its own document" cases, which get pulled toward bucket or junction instead of the much simpler plain one-to-many reference. Junction collection is for many-to-many (two FKs); bucket is for grouped/combined reads; independent-identity-but-single-parent is just a reference.
**To revisit**: The new reference-vs-bucket/junction naming confusion (see tracker Active Weak Areas) — watch for recurrence on a fresh one-to-many-with-independent-children scenario before considering it resolved. Also keep an eye on precision when listing enumerated field values (the vote `resourceType` slip) — likely just a one-off, not tracking formally yet.

---

### [2026-09-14] Session 3
**Duration**: ~1 session (Week 2 start: Indexing)
**Covered**:
- Warm-up: 2 cold recall questions on Session 2 content
  - Re-tested the flagged reference-vs-bucket/junction naming gap with a fresh scenario (project → tasks, each task with independent status/assignee/subtasks) — correctly named the plain one-to-many reference pattern on the first try, no correction needed
  - Why a junction collection is paired with a denormalized counter — first answer ("avoids scanning the junction collection") was directionally right but generic; after one nudge toward read/write frequency, correctly reasoned that reads (displaying a count) vastly outnumber writes (casting a vote), so the cost should be paid at write time (`$inc`) rather than repeatedly at read time
- Main work: Week 2, indexing fundamentals
  - Single-field/compound index basics and the **ESR rule** (Equality, Sort, Range field order) — worked through the actual B-tree mechanism rather than just the mnemonic: for `{status: 1, createdAt: -1}`, fixing an equality field lets the sub-tree for that value already be sorted by the next field, satisfying a `sort()` from the index directly with no in-memory sort
  - Extended to a 3-field case (equality + sort + range) — correctly reasoned, after one guided walkthough, that a range field must come *after* the sort field because a range spans many field values and each is only *locally* sorted by the next index field, so sort-across-the-whole-range isn't satisfied for free if range comes first
  - When a query can't use an index despite one existing: `$ne`/`$nin` (negation) — correctly guessed "probably the operator" but didn't know the mechanism; explained directly: a B-tree index efficiently answers *one contiguous seekable slice* (a point or a range), while negation describes two disjoint slices ("everything before X" + "everything after X"), which generally can't be served as a single index seek
- Wind-down: teach-back was solid this time — named the index-efficiency reasoning and the negation-defeats-indexes point (one minor imprecision: described it as needing to "join two disjoint slices" rather than "can't be expressed as one seekable slice," but the core idea landed)

**Problems solved**:
| Problem | Difficulty | Result | Notes |
|---|---|---|---|
| Compound index field order for equality+sort query | Easy | ✅ | Correct field first-try; full B-tree mechanism needed one nudge |
| Compound index field order for equality+sort+range query (ESR rule) | Medium | ✅ | Needed a full guided walkthrough to reach the range-must-be-last reasoning, but restated it correctly and unprompted once shown |
| Predicting index usability under `$ne` | Easy | ✅ | Correctly suspected the operator was the cause; the seekable-contiguous-range mechanism was new content, explained directly |

**Self-rating** (1–5): 4
**Key takeaway**: The ESR rule isn't arbitrary — it falls directly out of how a compound index's B-tree is physically ordered (nested sort by field, left to right), and the same "can this be expressed as one seekable slice of that ordering?" question also explains why negation operators can't use an index efficiently even when one exists.
**To revisit**: None new — the one prior flagged item (reference-vs-bucket/junction naming) was retested cold today and resolved (see tracker). Keep an eye on the ESR range-ordering reasoning on a fresh example next session to confirm it's generalized, not session-local.

---

### [2026-09-15] Session 4
**Duration**: ~1 session (Week 2 continued: index types, index-usability edge cases, `explain()`, aggregation pipeline intro)
**Covered**:
- Warm-up: 2 cold recall questions re-testing Session 3 content
  - ESR field ordering on a fresh scenario (`shipments`, equality on `carrier`, sort on `shippedAt`, range on `weightKg`) — answered fully correctly, unprompted, with the complete B-tree mechanism for *both* the correct index and precisely why the wrong field order forces an in-memory sort (most precise version of this explanation yet)
  - Why `$nin` defeats index usage — answered correctly, cold, in own words (not just echoing prior session's phrasing)
- Main work: Week 2, remaining index types and index-usability edge cases
  - Multikey indexes: initially unsure whether an array field produces one composite entry or one entry per element; self-corrected to the right answer (one entry per array element, each pointing to its own document) after one nudge about how index entries reference documents
  - Compound indexes on two array fields: correctly reasoned unprompted that it would require a cartesian product of entries per document, and correctly guessed (new content) that MongoDB refuses to build such an index outright ("cannot index parallel arrays") rather than allowing it
  - Text and geospatial (`2dsphere`) indexes covered briefly (read-level, not deep mechanism) — correctly reasoned, after one guided nudge, why a regular B-tree can't serve a proximity/radius query (a B-tree preserves one linear sort dimension; 2D closeness isn't captured by sorting on `lat` or `lng` alone)
  - Leading-anchored vs. unanchored `$regex`: correctly and precisely explained unprompted, self-generalizing the "one seekable slice" reasoning from `$ne`/`$nin` to a completely different operator without being told to
  - Low-selectivity fields: correctly reasoned that a 99%/1% split field wouldn't benefit from an index, and — after a follow-up mechanism check — confirmed why (index-scan-then-fetch is random I/O per match vs. sequential collection scan)
  - Covered queries introduced (index alone satisfies the query, `totalDocsExamined: 0`)
  - `explain()` reading: correctly interpreted `nReturned` vs. `totalDocsExamined` (equal = efficient seek; large gap = examining far more than needed) unprompted
- Main work: aggregation pipeline introduction and practice (new content, taught directly rather than quizzed cold)
  - Stages covered: `$match`, `$group`, `$project`, `$sort`, `$lookup`, `$unwind`, `$addFields`
  - Exercise 1 (tag rollup — `$unwind` + `$group` with `$sum`/`$avg` accumulators, `$sort`): correct stage selection, but initially proposed **two sequential `$group` stages** (one for count, one for average) instead of one `$group` with two accumulator fields — corrected after being shown that a `$group` stage collapses documents down to just its `_id` + accumulator fields, so a second `$group` has nothing left to average. Landed the single-stage multi-accumulator shape immediately once explained
  - Exercise 2 (`$lookup` join — attach answers to questions + `answerCount`): initially reversed `localField`/`foreignField` (put the FK on the wrong side) — self-corrected after one guided question about where the foreign key field actually lives; correctly completed `as`, then correctly and unprompted proposed `$addFields` + `$size` for `answerCount` instead of `$group`/`$unwind`
- Wind-down: teach-back covered index type/usage, ESR field-ordering care, a brief `explain()` mention, and both aggregation exercises — reasonably specific, though still summary-level rather than naming the two specific corrections (the `$group`-shape mistake, the `$lookup` direction reversal) unprompted

**Problems solved**:
| Problem | Difficulty | Result | Notes |
|---|---|---|---|
| Multikey index behavior + two-array-field compound index restriction | Easy | ✅ | One nudge on multikey entry granularity; correctly guessed the "cannot index parallel arrays" restriction from first principles |
| `2dsphere` vs. B-tree for proximity queries | Medium | ✅ | Directionally right immediately ("requires calculation"); precise B-tree-is-one-linear-dimension mechanism needed one nudge |
| Regex anchoring and index usage | Easy | ✅ | Correct and precise, fully unprompted — self-generalized from `$ne`/`$nin` reasoning |
| Low-selectivity field index usage | Easy | ✅ | Correct conclusion unprompted; random-I/O-vs-sequential-scan mechanism confirmed on follow-up |
| `explain()` — `nReturned` vs. `totalDocsExamined` | Easy | ✅ | Correct and precise, fully unprompted |
| Aggregation: per-tag question count + average vote count | Medium | ✅ | Right stages chosen; needed one correction on `$group` output shape (single multi-accumulator stage vs. two sequential `$group`s) |
| Aggregation: `$lookup` questions→answers + `answerCount` | Medium | ✅ | Needed one correction on `localField`/`foreignField` direction; completed `as` and `$addFields`+`$size` correctly unprompted |

**Self-rating** (1–5): 4
**Key takeaway**: The "one seekable contiguous slice" mental model from Session 3 now generalizes reliably across contexts (regex, selectivity, and implicitly geospatial) without being retaught — that's the strongest signal yet that the underlying B-tree reasoning is solid, not memorized per-example. The two genuinely new mistakes today were both about pipeline/index *shape mechanics* rather than conceptual gaps: not yet having an intuition for what a `$group` stage collapses away (so a second `$group` can't recover lost per-document fields), and defaulting to the wrong side of a `$lookup` join (which collection's field is "local" vs. "foreign"). Both resolved in one correction with no repeat.
**To revisit**: `$group`-output-shape (multi-accumulator-in-one-stage) and `$lookup` local/foreign direction — watch for recurrence on a fresh aggregation scenario before considering resolved. Also: "unindexed sort direction" and `$lookup` cost/performance considerations (when it becomes expensive, avoiding `$unwind` before `$group` where unnecessary) from the plan's Week 2 tasks were not covered today — still pending.

---

### [2026-09-15] Session 5
**Duration**: ~1 session (Week 2 completion: unindexed sort direction, pipeline performance rules, live `explain()` verification, 3 more aggregation pipelines)
**Covered**:
- Warm-up: 2 cold recall questions re-testing Session 4's two flagged "to revisit" items, both on fresh scenarios
  - `$group` multi-accumulator shape (orders → per-customer `totalOrders`+`totalAmountSpend`) — correct single-stage, two-accumulator pipeline, fully unprompted
  - `$lookup` local/foreign direction (customers → orders) — correct `localField: "_id"` / `foreignField: "customerId"`, fully unprompted
  - Both flagged items now confirmed genuinely resolved (see tracker Active Weak Areas)
- Main work: last remaining index-usability edge case — sort direction vs. index order
  - Single remaining sort field after an equality prefix — correctly reasoned unprompted that reversing traversal direction satisfies the opposite sort order for free
  - Multi-field sort with an index like `{createdAt: -1, priority: -1}`: initial misconception that reversing the index only flips *some* directions, giving a wrong "no" answer for a same-direction sort (`{createdAt: 1, priority: 1}`) that is actually satisfiable via full-reverse traversal — corrected by walking through forward vs. reverse traversal explicitly (reversal flips *every* field's direction simultaneously)
  - Immediately re-applied the corrected mental model unprompted to the true negative case (mixed directions, `{createdAt: 1, priority: -1}`), correctly identifying it matches neither the forward nor fully-reversed order
- Main work: aggregation pipeline performance rules
  - Correctly placed `$match` before `$lookup` in a filter→join→sort pipeline and identified the index-usage benefit unprompted
  - Initial explanation of the `$lookup`-cost benefit was generic ("joins filtered documents"); after a nudge toward what `$lookup` does per-document, correctly articulated that `$lookup` effectively runs one query against the foreign collection per input document, so filtering first avoids paying that cost for documents that would be discarded anyway
- Main work: live `explain("executionStats")` verification against `sample_mflix.movies` (real data, not just reasoning)
  - Correctly predicted the compound index `{year: 1, "imdb.rating": -1}` for `find({year: 2015}).sort({"imdb.rating": -1})` — clean ESR (equality, sort) application
  - Ran baseline without the index: confirmed `COLLSCAN`, `totalDocsExamined: 21349` vs. `nReturned: 480`
  - Created the index, re-ran: confirmed `totalDocsExamined` dropped to 480 (matching `nReturned`), winning stage `FETCH` over `IXSCAN`, no `SORT` stage — and correctly explained unprompted why `FETCH` is still needed (index doesn't store every returned field, so it's not a covered query) and confirmed the sort was fully satisfied by index order
- Main work: 3 more aggregation pipelines against `sample_mflix` (bringing the running total to 5+)
  - Exercise 3 (avg `runtime` per genre): correct `$unwind`+`$group`+`$sort` shape; initially omitted the `$sort` stage entirely (task required highest-to-lowest ordering) — added correctly once prompted, with correct reasoning that `$sort` must follow `$group` since it depends on the computed `avgRuntime` field
  - Exercise 4 (`$lookup` movies→comments + `commentCount`): correct `$lookup`+`$addFields`+`$size` shape, fully unprompted and with correct join direction — confirms Session 4's `$lookup`-direction mistake is genuinely resolved, not just for warm-up-style recall but under fresh pipeline construction too
  - Exercise 5 (top-5 highest-rated Comedy movies since 2000, `title`/`year`/`imdb.rating` only): first attempt omitted the `year >= 2000` filter entirely, and used an inefficient stage order (`$unwind` on `genres` before matching, rather than matching `{genres: "Comedy"}` directly against the array field) — both corrected in one pass after guiding questions; final pipeline was a single `$match` (year range + genre + `imdb.rating` type-safety, a self-noticed real data-quality issue) → `$sort` → `$limit` → `$project`, correctly reasoning `$project` last minimizes reshaping work to only the 5 winning documents
- Wind-down: teach-back covered the sort/index reversal nuance (a bit loosely worded, e.g. "sorting can be asc and query desc," but the underlying multi-field-mismatch idea is present), the pipeline stage-ordering performance rule, and correctly counted 3 more pipelines solved

**Problems solved**:
| Problem | Difficulty | Result | Notes |
|---|---|---|---|
| Sort direction vs. compound index order (single remaining field, and multi-field forward/reverse/mixed cases) | Medium | ✅ | Single-field reversal case correct unprompted; multi-field same-direction case initially wrong (assumed partial reversal), corrected after walking through forward-vs-reverse traversal explicitly; immediately generalized to the true mixed-direction negative case unprompted |
| Aggregation pipeline performance: `$match` placement relative to `$lookup` | Easy | ✅ | Correct placement and index-usage reasoning unprompted; the per-document `$lookup`-cost mechanism needed one nudge |
| Live `explain("executionStats")` verification on `sample_mflix.movies` (before/after compound index) | Medium | ✅ | Correct index prediction, correct interpretation of `COLLSCAN`→`IXSCAN`/`FETCH` transition, `totalDocsExamined` drop, and absence of a `SORT` stage — all fully unprompted |
| Aggregation: average `runtime` per genre | Easy | ✅ | Correct `$unwind`/`$group` shape; missing `$sort` stage added after one prompt |
| Aggregation: `$lookup` movies→comments + `commentCount` | Easy | ✅ | Fully correct and unprompted, including join direction |
| Aggregation: top-5 highest-rated Comedy movies since 2000 | Medium | ✅ | Missing `year` filter and inefficient `$unwind`-before-`$match` ordering, both corrected in one pass; final pipeline efficient and correctly ordered |

**Self-rating** (1–5): 4
**Key takeaway**: Both items flagged from Session 4 (`$group` multi-accumulator shape, `$lookup` direction) retested cold and confirmed genuinely resolved — including under fresh pipeline-writing, not just recall questions. The sort-direction mental model needed one real correction (reversal flips *every* index field's direction at once, not selectively), but generalized immediately afterward to the true mixed-direction case. The `$lookup`-before-`$match` ordering mistake in Exercise 5 is a direct, concrete instance of the performance rule just taught minutes earlier not yet being applied automatically under pipeline-construction pressure — worth re-testing cold on a fresh multi-stage pipeline next session before considering it fully internalized.
**To revisit**: Applying the "filter early / match before lookup or unwind" performance rule automatically during pipeline construction (not just when asked about it directly) — watch for recurrence on a fresh pipeline-design exercise. Also worth a light re-check: the corrected sort-direction reversal mental model on one more fresh compound-index example.

---

### [2026-09-16] Session 6
**Duration**: ~1 session (Week 3 start: multi-document transactions)
**Covered**:
- Warm-up: 2 cold recall questions re-testing Session 5's flagged items
  - Sort direction vs. compound index on a fresh scenario (`{region: 1, priority: 1, updatedAt: -1}`, query sorting `{priority: -1, updatedAt: 1}`) — correctly answered yes via full-reversal traversal, unprompted; confirms the Session 5 correction (reversal flips *every* field at once) generalizes cleanly
  - Fresh aggregation pipeline (`reviews` → `$lookup` products → filter `category: "electronics"` → project `reviewText`/`rating`/`product.name`) — first draft used the naive `$lookup → $unwind → $match → $project` order; self-corrected to move `$match` before `$unwind` unprompted (an improvement over Session 5's Exercise 4, where the same rule wasn't applied without being asked). Two follow-up corrections needed: a field-name mismatch (`$project` referenced `product.name` instead of `products.name`, matching the `$lookup`'s `as` alias) fixed immediately once pointed out, and the mechanism for why `$match` on an array field works pre-`$unwind` (implicit "does any element match" semantics) was explained correctly and precisely unprompted
- Main work: Week 3, multi-document transactions (new topic, mostly taught directly with Socratic checks)
  - Design motivation: bank-transfer scenario (debit A, credit B) — correctly identified the atomicity failure (money lost in transit) after being walked through the write sequence; a first pass at "what breaks without a transaction, using manual compensating writes" was vague ("not secured, no way to handle it") and needed one guided nudge (tracing exactly what happens if the app crashes between the failed credit and the compensating refund) before landing precisely: the debit already committed, so the money is already gone from A and never reached B, with no durable record anywhere that a refund is owed
  - Concurrent-read anomaly (reading account B's balance mid-transfer) — answered correctly and precisely, unprompted
  - Transaction API taught directly: `session.startTransaction()`/`commitTransaction()`/`abortTransaction()`, the `{session}` option requirement on every op, replica-set/sharded-cluster requirement (no standalone `mongod`), and `session.withTransaction()` as the recommended retry-wrapping pattern
  - Snapshot isolation taught directly, then cross-referenced to the databases-plan ACID vocabulary: prevents dirty reads and non-repeatable reads (fixed snapshot at transaction start, writes invisible to others until commit); does **not** prevent write skew (classic on-call-doctors example given directly, since this was new content)
  - Applied write skew to the bank domain: first attempt (two concurrent transactions both debiting account A) was actually a **write-write conflict**, not write skew — correctly predicted (after a guiding question) that MongoDB would abort/retry the second transaction, since both writes hit the *same* document. Correctly reasoned this distinguishes it from genuine write skew. Self-generated a valid write-skew example on the next try, unprompted-ish (after being pointed at the shared-invariant framing): a joint account with a combined-balance floor, where two transactions each independently validate the combined balance and each write to a *different* account document, so no write-write conflict is ever detected
  - Read concern (`"snapshot"` vs. default `"local"`) and write concern (`w: "majority"` vs. `w: 1`) for transactions, and the associated replication-latency performance cost — taught directly, not yet quizzed cold
  - Practice: 2 document-atomicity-sufficient scenarios (chat message insert — text/author/tags in one document; evaluation document — questions/types/sections in one document) vs. 2 multi-document-transaction-needed scenarios. The first attempt at an e-commerce example (order + line items) was corrected via recall of the plan's own Week 1 decision (line items are *embedded* in the order, since they're bounded) — so "order + line items" is actually a single-document write, not a transaction case; corrected to order + inventory/stock decrement (or transportation scheduling) as the genuine multi-document case. Food-delivery example (order + driver + store documents) was correct as given
- Wind-down: teach-back's first pass was accurate but generic (multi- vs. single-document, "if any step fails there's inconsistency"); asked to sharpen with one named concept — described write skew but **regressed**, saying it happens when "two transactions handl[e] the same document" (the opposite of what was just established in the exercise minutes earlier, where same-document was the case that gets *caught*). Corrected immediately once the contradiction was pointed out, restating write skew correctly as different documents sharing a validated invariant

**Problems solved**:
| Problem | Difficulty | Result | Notes |
|---|---|---|---|
| Sort direction vs. compound index (fresh 3-field scenario) | Medium | ✅ | Correct and unprompted, full-reversal model applied cleanly |
| Aggregation: `reviews`→`products` `$lookup` with category filter | Medium | ✅ | Self-corrected match-before-unwind ordering unprompted; needed one fix on `$project` field-name/alias consistency; correct unprompted explanation of array-field implicit matching |
| Bank-transfer transaction motivation (atomicity failure, manual-compensation risk, concurrent-read anomaly) | Medium | ✅ | Manual-compensation risk needed one guided nudge to reach precision; concurrent-read anomaly correct unprompted |
| Write skew vs. write-write conflict (bank domain) | Medium | ✅ | First attempt was actually a write-write conflict (same document, correctly predicted as caught/retried); self-generated a genuine write-skew example (joint account, different documents) after one reframe |
| Document-atomicity-sufficient vs. transaction-needed scenarios (2 + 2) | Medium | ✅ | Atomicity examples fine once made concrete; e-commerce transaction example initially conflicted with the plan's own Week 1 schema decision (line items embedded) — self-corrected to order+inventory once that was pointed out; food-delivery example correct as given |

**Self-rating** (1–5): 4
**Key takeaway**: The core distinction between a write-write conflict (same document, MongoDB catches and retries automatically) and write skew (different documents, shared invariant, never conflicts at the write level) landed correctly *during* the exercise, including a self-generated example — but the same distinction was garbled minutes later in the teach-back, showing the "directionally-correct-but-imprecise" pattern isn't just about first-pass answers on new material, it can also affect restating something just gotten right if not deliberately reinforced. Manual-compensation-logic risk (silent, unrecoverable data loss with no durable record) is the practical reason transactions exist, not just "atomicity" as an abstract word. Also a good live example of Week 1 schema decisions constraining Week 3 reasoning: line items being embedded (not referenced) meant the "obvious" e-commerce transaction example was actually wrong.
**To revisit**: Write skew (different documents, shared invariant) vs. write-write conflict (same document, auto-retried) — retest cold on a fresh scenario next session before considering this resolved, given the teach-back regression. Read concern (`snapshot` vs. `local`) / write concern (`majority` vs. `w:1`) trade-offs were only taught directly, not yet recall-tested — warm-up candidate for next session. Replication (replica sets, elections, oplog, read preferences) and sharding are still untouched — remaining Week 3 tasks.

---

### [2026-09-17] Session 7
**Duration**: ~1 session (Week 3 continued: replica sets, read preferences/write concerns, sharding)
**Covered**:
- Warm-up: 2 cold recall questions re-testing Session 6's flagged items
  - Write skew vs. write-write conflict retest (fresh scenario: two transactions concurrently reading a combined-balance invariant across Accounts X and Y, each writing to a *different* one) — answered correctly and cleanly on the first try: write skew, different documents, shared invariant, not caught, no retry. Confirms the Session 6 teach-back regression was a one-off, not a stable gap
  - `w: 1` vs. `w: "majority"` write concern trade-off (new recall test, not previously quizzed cold) — correctly explained the local-vs-replicated guarantee and the failover data-loss risk with `w: 1`, plus the majority write concern's replication-latency cost. One imprecision: described majority's durability guarantee as "replicated to at least one secondary" (true only for the 3-node case asked) rather than the general quorum rule; a follow-up nudge toward *why* majority-ack survives failover correctly reached the quorum-intersection reasoning — any two majority subsets of a set must overlap by at least one node, and a node won't vote for an election candidate whose oplog is behind its own, so the elected primary can never lack a majority-acknowledged write
- Main work: Week 3, replica sets (new topic, taught directly with checks)
  - Oplog mechanics: primary writes are appended to `local.oplog.rs` as idempotent, replayable operations; secondaries asynchronously tail and apply them — this is the source of replication lag
  - Failure detection and elections: heartbeats every ~2s, `electionTimeoutMillis` (default 10s) before a primary is presumed down; a candidate needs an oplog at least as up-to-date as the voting node to get its vote (correctly reasoned unprompted once asked directly), plus node `priority` and a Raft-like term/consensus model to avoid split-brain
  - Correctly and precisely reasoned, unprompted, that reading from a secondary risks stale data and gives up read-your-writes consistency
- Main work: read preferences (`primary`/`primaryPreferred`/`secondary`/`secondaryPreferred`/`nearest`) taught directly; cross-referenced to the databases plan's CAP framing
  - `readPreference: "secondary"` + `w: 1` correctly identified as leaning toward availability over consistency, with "stale reads on failover" named as the risk — refined to distinguish two separate failure modes: ordinary replication-lag staleness (happens anytime, no failure needed) vs. `w: 1` rollback-on-failover (a write can be fully lost, not just stale, if the primary crashes before a secondary replicates it)
- Main work: sharding (new topic)
  - Monotonically-increasing shard key → hot chunk: initial answer attributed the imbalance to *read* popularity of recent data rather than the actual write-distribution mechanism; corrected via a nudge toward what happens to insert traffic specifically — landed correctly and precisely (every insert lands in the highest-range chunk, so 100% of write traffic funnels through one shard regardless of shard count)
  - Low-cardinality shard key → unsplittable jumbo chunk, taught directly
  - Correctly and completely stated the good-shard-key criteria unprompted: high cardinality, even distribution, non-monotonic
  - Practice: shard key design for 3 access patterns
    - Multi-tenant SaaS (tenant-scoped queries) → proposed plain `tenantId`; correctly reasoned through the "hot tenant" nuance after a nudge (a single skewed value creates a jumbo chunk even when the field's overall cardinality is high — a chunk range covering one identical value has no boundary left to split on) and was taught the compound-key mitigation (`{tenantId, subfield}`, keeping `tenantId` as a query-targeting prefix while allowing the whale tenant's own data to be split across shards)
    - Time-series IoT log (device + time-range queries) → correctly and unprompted proposed a **compound** shard key `{deviceId, timestamp}`, reasoning through both query-targeting (equality on device) and avoiding pure-timestamp monotonicity
    - User-profile lookup (point lookups by user ID) → correctly and unprompted proposed a **hashed** shard key on user ID, reasoning that hashing preserves equality-lookup targeting while eliminating `ObjectId`'s quasi-monotonicity
- Wind-down: teach-back covered replica sets, read-preference/write-concern configuration risk, and the shard-key design criteria/failure modes accurately, at an appropriate summary level

**Problems solved**:
| Problem | Difficulty | Result | Notes |
|---|---|---|---|
| Write skew vs. write-write conflict (fresh account-invariant scenario) | Medium | ✅ | Correct and clean on first try, no correction needed — confirms Session 6's teach-back regression was a one-off |
| `w: 1` vs. `w: "majority"` write concern trade-off | Medium | ✅ | Core guarantee and trade-off correct; one nudge needed to reach the general quorum-intersection reasoning (vs. a 3-node-specific instance of it) |
| Stale reads from secondary + read-your-writes consistency | Easy | ✅ | Correct and precise, fully unprompted |
| CAP trade-off of `secondary` read preference + `w: 1` | Medium | ✅ | Correctly identified availability-leaning; needed one refinement distinguishing ordinary lag-staleness from `w: 1` rollback-on-failover data loss |
| Monotonic shard key → hot chunk mechanism | Easy | ✅ | First attempt named a read-popularity cause instead of the write-distribution mechanism; corrected in one nudge to the correct mechanism |
| Good shard key criteria | Easy | ✅ | Correct and complete, fully unprompted |
| Shard key design: multi-tenant SaaS | Medium | ✅ | Plain `tenantId` proposed; "hot tenant"/jumbo-chunk nuance and compound-key mitigation needed one guided nudge + direct teaching (new content) |
| Shard key design: time-series IoT log | Medium | ✅ | Correct compound key `{deviceId, timestamp}`, fully unprompted |
| Shard key design: user-profile lookup | Easy | ✅ | Correct hashed shard key on user ID, fully unprompted |

**Self-rating** (1–5): 5
**Key takeaway**: Both Session 6 flagged items are now confirmed resolved — write skew survived a fresh cold retest cleanly, and majority write concern reasoning went a level deeper (quorum-intersection / election-oplog-freshness mechanism) than the surface-level answer given initially. Replica set mechanics (oplog, elections, failure detection) landed with strong first-pass reasoning throughout (secondary-vote-freshness rule, read-your-writes trade-off both reached unprompted or after one direct question). Sharding showed the clearest independent design instinct yet in this plan: two of three shard-key exercises (compound key for device+time, hashed key for point lookups) were solved correctly with zero hints, applying the just-taught criteria to genuinely new scenarios rather than needing them re-derived. The one real gap — the "hot tenant" jumbo-chunk case despite high field-wide cardinality — is a legitimately subtle distinction (field cardinality vs. per-value skew) worth flagging for a cold retest, not a concerning miss.
**To revisit**: "Hot tenant"/jumbo-chunk-despite-high-cardinality distinction (a single skewed value can still be unsplittable even when the shard key field overall has high cardinality) — retest cold on a fresh skewed-single-value scenario next session. Monotonic-key hot-chunk mechanism (write-distribution cause, not read-popularity) — light re-check recommended given the first-pass miss, though it resolved cleanly in one nudge. Week 3 remaining: none — all tasks complete. Week 4 (operational basics, driver/ODM comparison, capstone timed scenario, mock interview) not yet started.

---

### [2026-09-17] Session 8
**Duration**: ~1 session (Week 4 start: Atlas vs. self-hosted, driver vs. ODM, monitoring/diagnostics)
**Covered**:
- Warm-up: 2 cold recall questions re-testing Session 7's two flagged shard-key items, both on fresh scenarios
  - "Hot tenant" jumbo chunk despite high field-wide cardinality (fresh scenario: `tenantId` shard key, thousands of distinct tenants, one enterprise tenant = 40% of the collection) — correctly explained that overall cardinality doesn't protect against this, since chunk splitting operates on the value range *within* a chunk, and proposed the compound-key mitigation (`{tenantId, otherField}`) unprompted. Confirms the Session 7 nudge is now genuinely resolved
  - Monotonic shard key hot-chunk mechanism (fresh scenario: `{createdAt: 1}` on an `events` collection) — correctly and precisely explained the write-distribution mechanism (every insert lands in the highest-range chunk regardless of shard count) and named both valid fixes (non-monotonic key, or hashing), fully cold and unprompted. Confirms genuine resolution
- Main work: Week 4, Atlas (managed) vs. self-hosted MongoDB
  - Correctly reasoned unprompted: Atlas trades an ops-maintenance burden for a pay-as-you-go cost model, and is the sane default for a startup (helped by the free tier)
  - Follow-up scenario (mid-size, profitable, predictable traffic, existing AWS infra with a DevOps team) — correctly reconsidered toward self-hosted, reasoning that elasticity has less value once load is already predictable, and that "DevOps team already exists" changes Atlas's ops-savings math from free to "paying for something we could do ourselves." A legitimate, well-argued judgment call, not a right/wrong item — countered with the standard real-world counterpoint (DevOps time has opportunity cost elsewhere) for balance
- Main work: native MongoDB driver vs. Mongoose (ODM)
  - First-pass answer was directionally correct but generic (dev velocity/guardrails vs. performance overhead/rigidity) — another instance of the cross-plan "directionally-correct-but-imprecise" pattern
  - Sharpened via two follow-ups: (1) correctly and precisely named Mongoose's schema-based app-level type casting/validation as the concrete gap it fills over raw schemaless inserts; (2) initial answer (ObjectId-as-string) was in the right neighborhood but not the actual mechanism — corrected by explaining that `.aggregate()` bypasses the Mongoose schema layer entirely, so automatic string→ObjectId casting and `pre`/`post` hooks don't apply inside aggregation pipeline stages (e.g. `$match`) and must be handled manually. Also connected `.populate()`'s extra query round-trip(s) vs. a single `$lookup` stage back to Week 2's pipeline-performance content
- Main work: monitoring & diagnostics (new topic, taught directly)
  - `db.setProfilingLevel()` (0 = off, 1 = slow ops only, 2 = everything) writing to the capped `system.profile` collection; the `mongod` slow query log as a profiling-free alternative; Atlas's Performance Advisor as a passive, suggestion-generating layer on top of the slow-query log
  - Follow-up check (why not run level 2 continuously in production) — answered correctly and precisely, unprompted, citing both per-operation overhead and unbounded storage growth for data that's only useful in a short debugging window
- Wind-down: teach-back covered all three topics (Atlas/self-hosted, driver/ODM, monitoring) accurately and at an appropriate summary level

**Problems solved**:
| Problem | Difficulty | Result | Notes |
|---|---|---|---|
| "Hot tenant" jumbo chunk retest (fresh skewed-single-value scenario) | Medium | ✅ | Correct and clean, fully cold — confirms genuine resolution |
| Monotonic shard key hot-chunk retest (fresh `{createdAt: 1}` scenario) | Easy | ✅ | Correct and precise, fully cold, both fixes named — confirms genuine resolution |
| Atlas vs. self-hosted: default reasoning + reconsideration scenario | Medium | ✅ | Correct default-to-Atlas reasoning unprompted; predictable-load/existing-DevOps reconsideration was a well-argued judgment call |
| Native driver vs. Mongoose ODM trade-offs | Medium | ✅ | Generic first pass, directionally correct; sharpened via 2 follow-ups into precise mechanisms (schema casting/validation, `.aggregate()` bypassing the schema layer, `.populate()` vs. `$lookup` round-trips) |
| Monitoring/diagnostics: profiler levels, slow query log, Atlas Performance Advisor | Easy | ✅ | New content, taught directly; follow-up check (why not level 2 in prod) answered correctly and precisely unprompted |

**Self-rating** (1–5): 4
**Key takeaway**: Both Session 7 flagged shard-key items are now confirmed genuinely resolved on fresh, cold scenarios. Week 4's "read" tasks are qualitatively different from prior weeks' mechanism-heavy material — closer to Node.js's framework-comparison sessions in being operational/comparative judgment calls — and elicited the same familiar directionally-correct-first-pass pattern rather than a new kind of gap. The concrete `.aggregate()`-bypasses-the-schema-layer gotcha is a genuinely useful, specific fact to carry into an interview, distinct from generic "ODMs add overhead" hand-waving.
**To revisit**: None newly flagged — the ODM answer was sharpened fully within this session. Week 4 remaining: timed (~30-45 min) end-to-end capstone scenario, mock interview, weak-areas consolidation review, seeding `memory/concepts/` or `memory/patterns/` with MongoDB-specific heuristics, and updating `topics/MongoDB/README.md`.

---

### [2026-09-21] Session 9
**Duration**: ~1 session (Week 4: timed end-to-end capstone scenario)
**Covered**:
- Warm-up: 2 cold recall questions re-testing Session 8's flagged items, both on fresh scenarios
  - Mongoose `.aggregate()` gotcha (fresh `Order` schema scenario with `pre`/`post` `save` hooks, string `customerId` from a query param) — correctly stated unprompted that the string wouldn't be auto-cast to `ObjectId` (needs `new mongoose.Types.ObjectId(...)`), then, on one follow-up, correctly stated hooks don't fire since `.aggregate()` bypasses Mongoose's schema/middleware layer entirely. Confirms genuine resolution
  - Atlas vs. self-hosted reconsideration (fresh scenario: logistics company, predictable nightly batch load, existing DevOps/Kubernetes team) — first pass named predictability but not the DevOps-team factor; landed the full reasoning (existing ops expertise lowers the marginal cost of self-managing, on top of reduced need for elasticity) after one nudge
- Main work: full timed capstone — ride-sharing app data layer (trip history + driver location tracking), end-to-end through schema → indexes → aggregation → replication/sharding posture
  - **Schema**: correctly proposed the bucket pattern unprompted for GPS pings (sequential, high write-frequency, unbounded-growth risk) once prompted about the write-append pattern; on the first shape draft, correctly reasoned to drop a leftover bucket-references array from `tripInfo` (would recreate the unbounded-growth problem it was meant to solve) and, after one nudge, landed the standard bucket-pattern append mechanism — a `currentBucketSeq` pointer field on the parent `tripInfo` document, avoiding a scan to find the non-full bucket
  - **Indexes**: correctly derived `{riderId, tripDate: -1}` and `{driverId, tripDate: -1}` (ESR: equality + sort) unprompted for trip-history/earnings queries; correctly named the GeoJSON `{type: "Point", coordinates: [lng, lat]}` shape (including the longitude-first order) required for a `2dsphere` index, correcting an initial plain `lat`/`lng`-fields assumption; on the `GPSPings` index, initially defaulted to `bucketSeq: -1` (pattern-matching the "recent-first" shape from the trip-history index) before self-correcting to ascending once asked to think about what a dispute investigator actually needs (chronological reconstruction, not recency)
  - **Aggregation**: wrote a `$match(tripId) → $unwind(pings)` pipeline for the dispute GPS-trail use case; on one nudge (does this guarantee bucket order, given the index just designed for this exact query), added a `$sort(bucketSeq: 1)` stage between `$match` and `$unwind`, landing the correct ESR-aligned, index-backed pipeline
  - **Replication/sharding posture**: real misconception surfaced — justified `secondary` read preference partly by "reduces write load on the primary," conflating read preference (routes reads only) with write path (always primary regardless of read preference); corrected via direct explanation. Once separated, correctly reasoned `primary`/`primaryPreferred` for the nearby-drivers dispatch query (needs current, not lagged, data) and, after being asked to restate without the write-load argument, correctly landed the real justification for `secondary` on the dispute-trail read (immutable/historical data, staleness irrelevant, genuinely offloads primary *read* load). Write concern: initially proposed the same `w:1` "eventually consistent" treatment for both GPS pings and fare finalization; corrected once asked to reconsider given fare-finalization's low frequency and high value, landing `w:"majority"` for fare / `w:1` for pings unprompted after the reframe. Shard keys: for `tripInfo`, correctly reasoned `driverId` targets the earnings query but broadcasts the rider-history query (by `riderId`) to every shard, correctly identified the alternative hashed `{startLocation, endLocation}` key targets *neither* real query, and defended keeping `driverId` as a judgment call (assumed earnings is the higher-frequency access pattern) — a defensible, interview-caliber trade-off call, not a right/wrong item. For `GPSPings`, correctly and precisely reasoned (one guided question, connecting back to Week 3's monotonic-key content) that a plain `tripId` (`ObjectId`-derived, quasi-monotonic) would hot-chunk against concurrently-active trips, and named hashing as the fix — plus, unprompted, implicitly preserved per-trip bucket locality under a hashed key (deterministic hash per `tripId` value keeps a trip's own buckets co-located)
- Wind-down: teach-back was accurate but summary-level ("applied all the knowledge... choosing each one with real arguments regarding trade-offs") — didn't name the specific corrections (read-pref/write-load conflation, write-concern differentiation, sort-direction pattern-matching) unprompted

**Problems solved**:
| Problem | Difficulty | Result | Notes |
|---|---|---|---|
| Mongoose `.aggregate()` retest (fresh `Order`/hooks scenario) | Medium | ✅ | Correct and precise on both the casting gap and the hooks-bypass mechanism, confirms genuine resolution |
| Atlas vs. self-hosted retest (logistics/predictable-load/DevOps scenario) | Medium | ✅ | Predictability named unprompted; DevOps-team factor needed one nudge |
| Capstone: ride-sharing schema (bucket pattern, rollover mechanism) | Hard | ✅ | Bucket pattern applied correctly once prompted; leftover-reference-array cleanup self-reasoned; rollover pointer mechanism needed one nudge |
| Capstone: indexes (trip history/earnings ESR, `2dsphere` GeoJSON shape, bucket-order direction) | Hard | ✅ | ESR compounds correct unprompted; GeoJSON shape corrected from an initial plain lat/lng assumption; bucket-order direction initially pattern-matched "recent-first," self-corrected to ascending on request |
| Capstone: dispute-trail aggregation pipeline (`$match`/`$sort`/`$unwind`) | Medium | ✅ | Correct index-backed shape after one nudge to add the `$sort` stage |
| Capstone: replication/sharding posture (read preference, write concern, shard keys for both collections) | Hard | ✅ | Read-preference/write-load conflation was a genuine misconception, corrected directly; write-concern differentiation and both shard-key trade-offs (including the `GPSPings` monotonic-hot-chunk connection to Week 3) landed correctly, mostly after one guided question each |

**Self-rating** (1–5): 4
**Key takeaway**: The capstone is the strongest evidence yet that this plan's material composes — schema, index, aggregation, and replication/sharding decisions were each justified by tracing back to the *actual* query/access pattern rather than generic rules, including two live callbacks to earlier weeks (Week 1's bucket-pattern unbounded-growth reasoning applied to a brand-new domain; Week 3's monotonic-shard-key hot-chunk mechanism correctly recognized in an `ObjectId`-derived `tripId` with no explicit hint that it was an `ObjectId`). The one genuinely new gap — conflating read preference (reads-only) with reducing primary write load — is a clean, narrow misconception rather than a fuzzy directionally-right-but-imprecise case, and was resolved in a single direct explanation with no recurrence within the session. The two pattern-matching slips (bucket-array cleanup handled fine; sort direction and write-concern treatment both defaulted to "whatever the nearby similar case used" before being asked to re-derive from the specific query/value at hand) are a mild variant of the recurring directionally-correct-but-imprecise theme, not a new category.
**To revisit**: Read-preference vs. write-load conflation (secondary reads do not offload primary writes) — flag for a cold retest next session on a fresh scenario before considering fully resolved, since it was a direct-explanation fix, not self-corrected. Week 4 remaining: mock interview, weak-areas consolidation review, seeding `memory/concepts/`or `memory/patterns/`, updating `topics/MongoDB/README.md`. The deeper-`explain()`/index-usage-stats reading task from Week 4's task list is also still open.

---

### [2026-09-22] Session 10
**Duration**: ~1 session (Week 4: full mock interview, spanning schema → indexing/aggregation → transactions → replication/sharding)
**Covered**:
- Warm-up: 2 cold recall questions re-testing Session 9's flagged item plus one Session 9 mechanism, both on fresh scenarios
  - Read preference vs. primary write load (fresh scenario: article-comments service, `w: "majority"` write + `secondary` reads) — first pass re-asserted a version of the Session 9 conflation, claiming `secondary` read preference "helps with write latency" via load balancing; after one guiding question, cleanly separated the write *mechanism* (completely unaffected by read preference — writes always go to primary, majority ack is unrelated to any client's read preference) from a genuine but *indirect* resource-contention benefit (offloading reads frees CPU/IO/network capacity the primary would otherwise split between reads and writes). Confirms the Session 9 gap is resolved, with a more precise, two-part understanding than before
  - Bucket-pattern rollover mechanism, fresh domain (hourly IoT sensor readings vs. Session 9's sequential GPS pings) — initially proposed a `currentTimeWindow` pointer field mirroring Session 9's `currentBucketSeq` counter-and-increment mechanism; once asked whether the reading's own timestamp already determines its bucket without needing a stored pointer, correctly recognized time-based buckets need no pointer/increment logic at all (derive the bucket key directly from the timestamp) — and added a valid unprompted refinement (keep a `bucketSeq` field as an overflow escape valve if one hour's readings threaten array-size limits). Good generalization, not just pattern-matching the prior mechanism onto a new domain
- Main work: full mock interview across 4 questions (see `practice/mock-interviews/mongodb-design-mock.md` for the complete problem set and structured write-up)
  - **Schema** (note-taking app: revisions + tags): revision history initially justified via bucket pattern using only "queried from one side" as the reason — a reason that doesn't actually distinguish it from a much simpler plain one-to-many reference collection; challenged to identify what bucketing actually buys over the simpler design, self-corrected to a YAGNI-style answer (start with the plain reference, only escalate to bucketing if write volume/frequency genuinely warrants it) — matches revision history's real access pattern (sorted+limited query, not a combined-read window). Tags relationship regressed all the way back to defaulting to a junction collection despite Week 1 Session 2 already resolving this exact case as "embed the tag array + multikey index for reverse lookup" (bounded per-note tag count, no extra relationship data) — self-corrected immediately once pointed back to that precedent; supplied the missing second trigger for junction collections (relationship-specific metadata, not just unbounded growth) directly
  - **Indexing + Aggregation** (admin dashboard: top-20 customers by 30-day spend + each one's most-recent-order line items): designed `{orderDate: -1, customerId: 1, totalAmount: 1}` as a covering index for a range-only `$match`+`$group`, correctly reasoning that trailing fields with no filter/sort role can still be included purely to avoid a `FETCH` — a new inference beyond prior ESR examples in this plan. Pipeline (`$match`→single-stage multi-accumulator `$group`→`$sort`→`$limit(20)`→`$lookup`(customer)→`$unwind`→`$project`) correctly delayed the customer `$lookup` until *after* `$limit(20)` — the strongest evidence yet that the "filter/reduce before an expensive join" performance rule (not yet automatic as of Week 2 Session 5) is now applied proactively and unprompted, and taken further than originally taught (reduce to the fewest possible documents, not just filter before joining). Caught, self-fixed, a real bug: `$lookup` referenced a nonexistent `"customer"` collection instead of `"customers"` (a silent-failure class of bug — empty results, not an error). Correctly described the `totalDocsExamined`/`totalKeysExamined` `explain()` methodology to verify the covering claim, unprompted. Designed a second index `{customerId: 1, orderDate: -1}` plus a correlated sub-pipeline `$lookup` (`let`/`$expr`/`$sort`/`$limit(1)`) for the most-recent-order follow-up — a correct, more advanced top-1-per-group pattern than anything explicitly taught in this plan, correctly reusing the just-designed index inside the sub-pipeline. One real miss: asked what would force a `FETCH` despite the covering index, first answer named `$ne`/`$nin` (an index-*usability* failure mode — no seek at all) rather than the actual covering-vs-FETCH distinction; corrected in one contrastive question to "needing a field not present in the index," landed immediately
  - **Transactions** (credit-gifting between two users): correctly and unprompted reasoned the multi-document-transaction necessity and the concrete compensating-write failure mode (mirrors Session 6's bank-transfer motivation — money already gone from the debited account, no durable record of an owed refund if the compensating write itself fails). Correctly identified two users simultaneously gifting each other (A→B and B→A) as a genuine write-write conflict, not write skew, since both transactions mutate the *same* two documents — and correctly stated MongoDB's abort-and-retry behavior, cleanly and unprompted. Confirms this exact distinction (which regressed once in Session 6, resolved Session 7) holds under a brand-new domain, not just the original bank-account framing
  - **Replication + Sharding** (video streaming: `videos` metadata/`viewCount`, `watchEvents` collection): video metadata correctly given `w: "majority"` (durability on infrequent writes) + `secondary` reads (low staleness risk, offloads primary read load) — well-justified, unprompted. Two conflation errors caught on the other two operations: assigned a read preference to `viewCount`'s increment (a pure write — no read exists to route) and a write concern to the trending dashboard (a pure read — its `w:1` reasoning actually belonged to the *separate* `watchEvents`-insert write path, not the dashboard's own read-only aggregation); both corrected in one guided question each, plus a minor terminology slip (`secondaryPreferred` said backwards) fixed on request. Shard-key design for `watchEvents` went through three iterations: first pass (`{videoId, timestamp}`, vaguely "hashed") named no specific hashed field and missed both the `userId`-query broadcast trade-off and the viral-video hot-chunk risk entirely; once both were surfaced directly, correctly recognized the viral-video case as the same class of problem as Week 3's "hot tenant" jumbo chunk and proposed folding `userId` into the key — but without recognizing that MongoDB can only hash a *single* field of a compound shard key, or that `mongos` targeting requires an equality match on a shard-key **prefix** specifically (a field present elsewhere in the key doesn't help routing at all) — both genuinely new facts, taught directly. Landed the fully correct final design (`{videoId: "hashed", timestamp: 1}`; `userId`-based queries accepted as a deliberate broadcast trade-off, mitigated with a per-shard secondary index `{userId: 1, timestamp: -1}` so the broadcast itself stays cheap) immediately once the prefix-targeting rule was explained — a mature resolution that went beyond just accepting the trade-off to actively mitigating its cost
- Wind-down: self-summary named handling multiple topics within one mock interview (schema, indexing, aggregation, transactions, replication/sharding) and specifically called out learning to reason about which trade-offs are acceptable to accept rather than expecting one universally optimal answer to every design question — a fair and accurate characterization of the session

**Problems solved**:
| Problem | Difficulty | Result | Notes |
|---|---|---|---|
| Warm-up: read preference vs. primary write load (fresh content-platform scenario) | Medium | ✅ | Needed one guiding question to fully separate write-mechanism-unaffected (true) from resource-contention benefit (true but indirect) — confirms Session 9 gap resolved, with added precision |
| Warm-up: bucket rollover mechanism, time-window domain (IoT hourly sensor readings) | Easy | ✅ | Correctly generalized once nudged that time-based buckets need no stored pointer, unlike Session 9's sequential-counter case; added a valid overflow-escape-valve refinement unprompted |
| Mock Q1: schema design (notes app — revisions + tags) | Medium | ✅ | Revisions: self-corrected from reflexive bucket pattern to a justified plain-reference-first approach; tags: regressed to junction collection before self-correcting back to Session 2's embed+multikey-index precedent |
| Mock Q2: indexing + aggregation (top-20 customers by spend + most-recent order) | Hard | ✅ | Correct covering-index design, correct pipeline shape with `$lookup` proactively delayed past `$limit`, one real bug caught (collection-name typo), one miss on the FETCH-vs-index-usability distinction resolved in one question |
| Mock Q3: transactions (credit gifting) | Medium | ✅ | Transaction necessity and write-write-conflict-vs-write-skew distinction both correct and unprompted on a brand-new domain |
| Mock Q4: replication + sharding (video streaming) | Hard | ✅ | Correct video-metadata read/write-concern call unprompted; two read/write-concern-applicability conflations corrected in one question each; shard-key design landed fully correct after two genuinely new MongoDB sharding facts (single-hashed-field limit, prefix-targeting rule) were taught directly |

**Self-rating** (1–5): 4
**Key takeaway**: This mock interview is the clearest evidence yet that pipeline-performance reasoning has moved from "correct when asked" to "applied proactively during construction" — delaying the `$lookup` past `$limit(20)` unprompted is a genuine advance past the Week 2 Session 5 gap. The session's real gaps clustered around two things: (1) a continued tendency to default to whichever pattern was most recently exercised (bucket pattern, junction collection) instead of re-deriving from the specific access pattern at hand — even overriding a relationship (tags) that had been correctly resolved two weeks ago — and (2) two brand-new MongoDB sharding mechanics (single-hashed-field constraint, shard-key-prefix targeting) that hadn't been explicitly taught before this plan's capstone-adjacent work. Both categories resolved fully within the session, and the final shard-key design didn't just accept the userId-broadcast trade-off passively but proposed a concrete mitigation (per-shard secondary index) — a step beyond the capstone's judgment-call framing.
**To revisit**: Shard-key prefix-targeting rule and the single-hashed-field-per-compound-key constraint — both newly taught this session, worth a cold retest on a fresh scenario. Read-preference-vs-write-concern operation-type conflation (assigning both to every operation regardless of whether it reads, writes, or both) — a new variant of the plan's recurring directionally-correct-but-imprecise pattern, watch for recurrence. Week 4 remaining: weak-areas consolidation review, seeding `memory/concepts/`/`memory/patterns/`, updating `topics/MongoDB/README.md`. The deeper `explain()`/index-usage-stats reading task is also still open.

---

### [2026-09-22] Session 11
**Duration**: ~1 session (Week 4 close-out: deeper `explain()`/index-usage stats, weak-areas consolidation, memory seeding, README update)
**Covered**:
- Warm-up: 2 cold recall questions re-testing Session 10's two flagged items, both on fresh scenarios
  - Shard-key prefix targeting + single-hashed-field constraint (fresh hospital `vitalsReadings` scenario, `{deviceId: "hashed", patientId: "hashed", recordedAt: 1}`) — correctly identified the single-hashed-field violation unprompted; on the corrected key `{deviceId: "hashed", recordedAt: 1}`, correctly concluded a `patientId`-only query would broadcast to every shard, though the first-pass reasoning ("deviceId being first means it'll never give it a look") was imprecise — sharpened after one nudge to the precise rule: targeting requires an equality match specifically on a leading prefix field, and the query supplies no such match
  - Read preference vs. write concern applicability (fresh warehouse-inventory scenario: `$inc` stock decrement vs. a read-only reorder-threshold aggregation) — both correctly identified (write concern only / read preference only), fully cold and unprompted. Both Session 10 items confirmed genuinely resolved
- Main work: deeper `explain()` and index-usage stats (last open Week 4 reading task), taught directly with a check
  - Three verbosity modes (`queryPlanner`/`executionStats`/`allPlansExecution`), `totalKeysExamined` (IXSCAN) vs. `totalDocsExamined` (FETCH), the nested bottom-up `executionStages` tree, and `$indexStats` for finding unused indexes — all taught directly as new content
  - Check exercise: given `totalKeysExamined: 50000`, `totalDocsExamined: 50000`, `nReturned: 3` with `IXSCAN → FETCH` — correctly diagnosed the index as not helping much unprompted; after one guiding question, correctly identified the precise mechanism (the index doesn't include another filter field the query needs, so `IXSCAN` narrows to 50,000 candidates using only what it *can* index, and the rest of the filtering happens post-`FETCH` against real documents). Fix (extending the compound index to include the missing filter field per ESR) was stated by the tutor and confirmed, not required to be self-derived
- Main work: weak-areas consolidation review — checked every MongoDB-specific entry in the tracker's Active Weak Areas table; all are already marked resolved from prior sessions, and today's warm-up served as the final cold retest for the two most recent (Session 10) items. Conclusion: no MongoDB-specific weak areas remain open. The cross-plan "directionally-correct-but-imprecise first-pass answer" pattern (12 instances logged) is explicitly not MongoDB-specific and not something a single review closes — flagged as a standing cross-plan watch-item, not carried forward as an open MongoDB item
- Main work: seeded `memory/patterns/` with two new MongoDB-specific heuristics files, registered in `memory/index.md`
  - [mongodb-embed-vs-reference.md](../../memory/patterns/mongodb-embed-vs-reference.md) — priority-ordered decision checklist (independent identity? → many-to-many/relationship-metadata → junction; unbounded+combined-read → bucket; else plain reference; else embed), with a YAGNI default toward the simplest pattern, distilled from the plan's recurring bucket/junction/reference naming confusions across Sessions 1, 2, and 10
  - [mongodb-shard-key-selection.md](../../memory/patterns/mongodb-shard-key-selection.md) — cardinality/distribution/monotonicity criteria, the "hot tenant" per-value-skew nuance, the leading-prefix targeting rule, and the single-hashed-field constraint, distilled from Sessions 7 and 10
- Main work: updated `topics/MongoDB/README.md` — "Related Memory Files" now lists both new pattern files (replacing the placeholder note), and a new "Notes" section summarizes plan completion status and the consolidation review's conclusion
- Wind-down: teach-back accurately named both warm-up items as resolved and correctly restated the `explain()` mechanism in its own words (index narrows to 50,000 via IXSCAN, then FETCH still has to pull all 50,000 to apply the missing filter condition, discarding all but 3) — precise and unprompted

**Problems solved**:
| Problem | Difficulty | Result | Notes |
|---|---|---|---|
| Warm-up: shard-key prefix targeting + single-hashed-field constraint (fresh hospital vitals scenario) | Medium | ✅ | Single-hashed-field violation correct unprompted; prefix-targeting conclusion correct but needed one nudge to state the precise equality-match-on-prefix rule |
| Warm-up: read preference vs. write concern applicability (fresh warehouse-inventory scenario) | Easy | ✅ | Both operations correctly classified, fully cold and unprompted |
| `explain()` diagnosis: large `totalKeysExamined`/`totalDocsExamined` vs. small `nReturned` | Medium | ✅ | Correctly diagnosed the index as unhelpful unprompted; precise missing-filter-field mechanism landed after one guiding question |

**Self-rating** (1–5): 5
**Key takeaway**: Both items flagged from the Week 4 mock interview are now confirmed genuinely resolved on fresh, cold scenarios — the shard-key rules and the read-pref/write-concern distinction both transferred cleanly to new domains, with only one precision nudge needed (prefix-targeting's exact mechanism, not just its conclusion). The new `explain()` content connected directly to Week 2's ESR reasoning: an index that exists but doesn't include a needed filter field behaves like a partial win — real pruning from `IXSCAN`, but with a lot of wasted `FETCH` work behind it, distinct from having no index at all. This closes out the MongoDB plan's Week 4 task list entirely.
**To revisit**: None new. MongoDB plan is now complete end-to-end (Weeks 1-4, mock interview, weak-areas consolidation, memory seeding, README update all done). The only standing watch-item is the cross-plan directionally-correct-but-imprecise pattern, tracked at the tracker level, not this plan's level.

---

*(Copy the session block above for each new session)*

---

## Milestone Tracker
| Milestone | Target Date | Done |
|---|---|---|
| Week 1 complete | | [x] (2026-09-14 — all 7 tasks done, cold end-to-end checkpoint passed on the Q&A-platform scenario, though the questions↔answers relationship needed two corrections before landing the right pattern name) |
| Week 2 complete | | [x] (2026-09-15 — all tasks done: index types/usability edge cases incl. sort direction, `explain()` reading + live verification against `sample_mflix`, aggregation stages + performance rules, 5 aggregation pipelines written) |
| Week 3 complete | | [x] (2026-09-17 — transactions (Session 6) + replica sets, read preferences/write concerns, sharding (Session 7) all covered; both Session 6 flagged items confirmed resolved) |
| Week 4 complete | | [x] (2026-09-22, Session 11 — Atlas/self-hosted, driver/ODM, capstone, and mock interview (Sessions 8-10) plus deeper `explain()`/index-usage stats, weak-areas consolidation, memory seeding, and README update (Session 11); no MongoDB-specific weak areas remain open) |
| **Plan complete** | | [x] (2026-09-22 — all 4 weeks done, checkpoint met via Session 10's mock interview) |

---

## Quiz Results
| Date | Score | Weak areas flagged |
|---|---|---|
| | | |
