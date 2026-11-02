# Study Plan: MongoDB

**Created**: 2026-08-21<br>
**Target completion**: 2026-09-18<br>
**Current level** (1–5): ?<br>
**Hours/week available**: 8-12 (set 2026-08-21)<br>
**Target role/company**: ?<br>

> **FYI — canonical plan**: This is the canonical, deep-dive MongoDB plan for this repo. The [MEAN Stack plan](../mean-stack/plan.md) previously had its own Week 2 covering MongoDB schema design/indexing/aggregation; that content now points here instead of duplicating it. This plan is self-contained — work through it directly regardless of whether the MEAN Stack plan is also active.

---

## Scope note
This plan covers MongoDB **specifically** — document modeling, Mongo's indexing and query engine, the aggregation pipeline, and Mongo's particular transaction/replication/sharding implementation. It deliberately does **not** re-derive general database *theory* that already has a canonical treatment in the [databases plan](../databases/plan.md) — normalization, ACID properties and isolation levels, indexing internals (B-trees, covering indexes), storage engines, CAP theorem, and replication/sharding concepts in the abstract. Where a week below touches one of those, the task is to **apply** the databases plan's theory to Mongo's concrete behavior (e.g., "given Mongo's default read/write concerns, which isolation-level guarantee do I actually get?") rather than re-teaching the theory from scratch. Each week below names the specific databases-plan week it builds on.

---

## Goals & Success Criteria
By the end of this plan, I will be able to:
- [x] Choose embedding vs. referencing for a given access pattern and justify it using one-to-few/one-to-many/many-to-many reasoning, including how the choice changes under high write frequency or unbounded array growth
- [x] Design schema validation (`$jsonSchema`) and reason about versioning a document shape over time in a flexible-schema store
- [x] Design single-field and compound indexes (with correct field order for a given query/sort combination), and know when a multikey, text, or geospatial index applies
- [x] Predict when a query *won't* use an index (e.g., leading `$regex`, negation operators, unindexed sort direction, low selectivity) and confirm it by reading `explain()` output
- [x] Write non-trivial aggregation pipelines (`$match`, `$group`, `$project`, `$sort`, `$lookup`, `$unwind`) and reason about pipeline stage ordering for performance (filter early, index-eligible `$match`/`$sort` first)
- [x] Explain MongoDB's multi-document transaction support, its cost, and the consistency guarantees it provides — and articulate when relying on document-level atomicity is a better design than reaching for a transaction
- [x] Explain replica set mechanics (primary/secondary, elections/failover), and choose a read preference and write concern deliberately for a given consistency/availability trade-off
- [x] Choose a shard key for a stated access pattern and reason about the resulting chunk distribution, including the classic failure modes (monotonically increasing keys → hot chunk, low-cardinality keys → unsplittable chunk)
- [x] Compare Atlas-managed vs. self-hosted MongoDB, and the native driver vs. an ODM (Mongoose) on the trade-offs that actually matter (schema enforcement, query builder ergonomics, performance overhead, escape hatches)
- [x] Take a realistic scenario end-to-end — schema, indexes, and an aggregation pipeline — under time pressure, narrating trade-offs out loud

**Definition of "ready"**: Given a new one-paragraph product scenario cold, I can design the MongoDB document schema (embed/reference decisions justified), specify the indexes it needs, write at least one non-trivial aggregation pipeline against it, and state the replication/sharding posture (read preference, write concern, shard key if relevant) I'd choose — all within about 20–30 minutes, the way a backend or system-design interview round would probe it.

---

## Prerequisite Concepts
Check `memory/index.md` — these should be understood before starting:
- [ ] [Complexity Analysis](../../memory/concepts/complexity-analysis.md) — needed to reason about why a compound index turns a collection scan into an indexed lookup, and to compare aggregation pipeline stage costs
- [ ] [Problem-Solving Framework](../../memory/concepts/problem-solving-framework.md) — useful for structuring an ambiguous "design a schema for X" prompt before committing to embed/reference decisions
- [ ] [databases plan](../databases/plan.md) Week 1 (Normalization & Schema Design) — this plan does not re-teach normalization; Week 1 below applies it in reverse (deliberate denormalization via embedding is Mongo's default posture, not the exception)
- [ ] [databases plan](../databases/plan.md) Week 2 (Transactions, ACID & Concurrency Control) — this plan does not re-teach ACID/isolation levels; Week 3 below applies that theory to Mongo's specific transaction/snapshot-isolation model and read/write concerns
- [ ] [databases plan](../databases/plan.md) Week 3 (Indexing, Query Performance & Storage Engines) — this plan does not re-teach B-tree indexing internals; Week 2 below applies that theory to Mongo's concrete index types and `explain()` output
- [ ] [databases plan](../databases/plan.md) Week 4 (Scaling, Distributed Trade-offs & Data-Store Design) — this plan does not re-teach CAP theorem or replication/sharding concepts in the abstract; Week 3 below applies that theory to Mongo's replica sets and shard keys specifically

**Gap flagged**: there is no MongoDB-specific entry in `memory/concepts/` or `memory/patterns/` yet (per `topics/MongoDB/README.md`). Candidates worth seeding once this plan surfaces concrete material: an embedding-vs-referencing decision checklist, and a shard-key-selection heuristics note. See Week 4's tasks.

---

## Resources
| Resource | Type | Priority |
|---|---|---|
| [MongoDB official manual](https://www.mongodb.com/docs/manual/) | Docs | High |
| [MongoDB Schema Design Best Practices](https://www.mongodb.com/developer/products/mongodb/schema-design-best-practices/) | Website | High |
| [MongoDB Data Modeling docs](https://www.mongodb.com/docs/manual/core/data-modeling-introduction/) (embedding vs. referencing) | Docs | High |
| [MongoDB Aggregation Pipeline docs](https://www.mongodb.com/docs/manual/aggregation/) | Docs | High |
| [MongoDB Indexes docs](https://www.mongodb.com/docs/manual/indexes/) | Docs | High |
| [MongoDB `explain()` reference](https://www.mongodb.com/docs/manual/reference/explain-results/) | Docs | High |
| [MongoDB Transactions docs](https://www.mongodb.com/docs/manual/core/transactions/) | Docs | High |
| [MongoDB Replication docs](https://www.mongodb.com/docs/manual/replication/) | Docs | High |
| [MongoDB Sharding docs](https://www.mongodb.com/docs/manual/sharding/) | Docs | High |
| [MongoDB University — M001/M201/M301 (free courses)](https://learn.mongodb.com/) | Course | High |
| *MongoDB: The Definitive Guide* — Shannon Bradshaw, Eoin Brazil, Kristina Chodorow | Book | Medium |
| [MongoDB Atlas docs](https://www.mongodb.com/docs/atlas/) | Docs | Medium |
| [Mongoose docs](https://mongoosejs.com/docs/) | Docs | Medium |
| [MongoDB Node.js driver docs](https://www.mongodb.com/docs/drivers/node/current/) | Docs | Medium |
| [MongoDB — Choose a Shard Key](https://www.mongodb.com/docs/manual/core/sharding-choose-a-shard-key/) | Docs | Medium |
| Sample dataset for hands-on practice (e.g., Atlas's `sample_mflix` / `sample_analytics`) | Problem set | High |

---

## Week-by-Week Plan

### Week 1: Document Modeling & Schema Design
**Goal**: Confidently choose embedding vs. referencing for a given access pattern, and design schema validation appropriate for a flexible-schema store.
**Tasks**:
- [x] Read: embedding vs. referencing trade-offs — read/write patterns, document size limits (16MB), atomicity of single-document writes
- [x] Read: one-to-few, one-to-many, and many-to-many modeling patterns in a document store, including the "bucket pattern" for unbounded one-to-many relationships (e.g., time-series-like logs)
- [x] Read: schema validation with `$jsonSchema`, and strategies for versioning a document shape as it evolves over time (e.g., a `schemaVersion` field, migration-on-read)
- [x] Cross-reference: [databases plan](../databases/plan.md) Week 1 (normalization) — for each schema below, explicitly name which normalized relationship you are deliberately denormalizing by embedding, and why the trade-off is worth it here *(covered just-in-time on 2026-08-31; databases plan Week 1 itself still not formally started — see tracker notes)*
- [x] Practice: model 3 realistic schemas from scratch (e.g., a blog with comments, an e-commerce order with line items, a social app with followers) — choose embed vs. reference for each relationship and justify out loud
- [x] Practice: write a `$jsonSchema` validator for one of the schemas above, covering required fields and basic type/enum constraints
- [x] Review: [Problem-Solving Framework](../../memory/concepts/problem-solving-framework.md) — apply it to "parse requirements → identify entities and access patterns → decide embed vs. reference" *(completed 2026-09-03 outside a formal session)*

**Checkpoint**: Given a new one-paragraph product description, can I produce a document schema, name each embed/reference decision, and state the specific access pattern (read frequency, write frequency, growth pattern) that drove each choice? ✅ **Passed 2026-09-14** (Q&A-platform scenario) — see [progress.md](./progress.md) Session 2 for detail, including a reference-vs-bucket/junction naming gap to watch for recurrence.

---

### Week 2: Indexing & the Aggregation Pipeline
**Goal**: Design effective indexes for a given query/sort pattern, predict when an index can't be used, and write performant aggregation pipelines.
**Tasks**:
- [x] Read: single-field indexes, compound indexes and the ESR (Equality, Sort, Range) rule for field order, multikey indexes (indexing an array field), text indexes, and geospatial (`2dsphere`) indexes *(2026-09-14 Session 3: single-field/compound indexes + ESR rule with full B-tree mechanism. 2026-09-15 Session 4: multikey (one entry per array element; two-array-field compound indexes rejected outright), text index, and `2dsphere` (B-tree's one-linear-dimension limit vs. 2D proximity) all covered at read-level)*
- [x] Read: when a query can't use an index — leading `$regex`/wildcard, `$ne`/`$nin`, sorts in a direction not covered by the index, low-selectivity fields, and the effect of a covered vs. non-covered query *(complete 2026-09-15 — `$ne`/`$nin` (Session 3); `$regex`/wildcard, low-selectivity fields, covered-vs-non-covered queries (Session 4); sort-direction-vs-index-order, incl. single-field reversal and multi-field forward/reverse/mixed cases (Session 5))*
- [x] Cross-reference: [databases plan](../databases/plan.md) Week 3 (B-tree indexing internals) — apply that theory directly to Mongo's B-tree-backed indexes and to reading a real `explain()` plan (`IXSCAN` vs. `COLLSCAN`, `nReturned` vs. `totalDocsExamined`) *(complete 2026-09-15 Session 5 — live before/after `explain("executionStats")` run against `sample_mflix.movies` confirmed `COLLSCAN`→`IXSCAN`/`FETCH`, `totalDocsExamined` drop, and no `SORT` stage once the index existed)*
- [x] Read: aggregation pipeline stages — `$match`, `$group`, `$project`, `$sort`, `$lookup` (left-outer-join equivalent), `$unwind` — with worked examples of each *(2026-09-15 Session 4 — all stages introduced with examples)*
- [x] Read: pipeline performance — placing `$match`/`$sort` early (so they can use an index before later stages run), avoiding unnecessary `$unwind` before `$group`, and when `$lookup` becomes expensive *(2026-09-15 Session 5 — `$match`-before-`$lookup` placement and the per-document `$lookup`-cost mechanism covered; the rule wasn't yet applied automatically under pipeline-construction pressure in Exercise 5 same session — watch for recurrence)*
- [x] Practice: against a sample dataset, write 5+ aggregation pipelines including at least one `$lookup` join and one grouped rollup with an accumulator (`$sum`, `$avg`, `$push`) *(5 done — Session 4: tag-rollup `$group`, `$lookup`+`$addFields` join; Session 5: avg runtime per genre, movies→comments `$lookup`+`commentCount`, top-5 Comedy movies since 2000)*
- [x] Practice: for 5 example queries against your Week 1 schemas, predict which index (if any) applies, then verify with `explain("executionStats")` *(reasoning-only practice done across Sessions 3-4 for several predicates; one full live `explain("executionStats")` verification done Session 5 against `sample_mflix` rather than Week 1 schemas specifically — core skill demonstrated end-to-end; treating as satisfied rather than requiring literally 5 separate live runs)*

**Checkpoint**: Given a query and sort combination, can I design the correct compound index (right field order) and predict from `explain()` output why a different query wouldn't use it? Can I write an aggregation pipeline that answers a "roll this up across a join" question? ✅ **Passed 2026-09-15** — see [progress.md](./progress.md) Sessions 4-5.

---

### Week 3: Transactions, Replication & Sharding
**Goal**: Explain Mongo's transaction and consistency model precisely, and reason about replica-set and shard-key decisions for a given workload.
**Tasks**:
- [x] Read: multi-document ACID transactions in MongoDB — session-based transaction API, performance cost, and default snapshot isolation behavior *(2026-09-16 Session 6 — `startTransaction`/`commitTransaction`/`abortTransaction`, `{session}` option, replica-set/sharded-cluster requirement, `withTransaction()` retry wrapper)*
- [x] Cross-reference: [databases plan](../databases/plan.md) Week 2 (ACID/isolation levels) — map Mongo's transaction snapshot isolation and read/write concerns onto that framework; identify which classic anomalies (dirty read, non-repeatable read) are and aren't possible under Mongo's defaults vs. under `"majority"` read/write concern *(2026-09-16 Session 6 — snapshot isolation rules out dirty reads and non-repeatable reads but not write skew; read concern `snapshot`/`local` and write concern `majority`/`w:1` covered at a reasoning level, not yet quizzed cold)*
- [x] Practice: write 2 example scenarios where document-level atomicity alone is sufficient (no transaction needed) vs. 2 scenarios that genuinely need a multi-document transaction, and justify the distinction *(2026-09-16 Session 6 — see progress.md Session 6)*
- [x] Read: replica sets — primary/secondary architecture, election/failover mechanics, oplog basics *(2026-09-17 Session 7 — oplog tailing/idempotent replay, heartbeats + `electionTimeoutMillis`, oplog-freshness voting rule, node priority, Raft-like term model)*
- [x] Read: read preferences (`primary`, `primaryPreferred`, `secondary`, `secondaryPreferred`, `nearest`) and write concerns (`w: 1`, `w: "majority"`, `j: true`) and the availability/consistency/latency trade-off each combination buys *(2026-09-17 Session 7 — all 5 read preference modes; `w: 1` vs `w: "majority"` durability/latency trade-off, including the quorum-intersection reasoning for why majority survives failover)*
- [x] Cross-reference: [databases plan](../databases/plan.md) Week 4 (CAP theorem, replication topologies) — apply that theory to name where Mongo's replica set sits (single-leader replication) and which CAP trade-off a given read-preference/write-concern combination makes *(2026-09-17 Session 7 — `secondary` read preference + `w: 1` correctly identified as availability-leaning, with lag-staleness and w:1 rollback-on-failover named as two distinct risks)*
- [x] Read: sharding — shard keys, chunk distribution, ranged vs. hashed sharding, and the two classic failure modes (a monotonically increasing shard key creating a hot chunk; a low-cardinality shard key that can't be split further) *(2026-09-17 Session 7 — both failure modes covered, plus the "hot tenant" nuance: a single skewed value can be an unsplittable jumbo chunk even when the field overall has high cardinality)*
- [x] Practice: for 3 access patterns (e.g., a multi-tenant SaaS app, a time-series IoT log, a user-profile lookup service), choose a shard key for each and justify it against the failure modes above *(2026-09-17 Session 7 — multi-tenant SaaS (`tenantId`, refined to compound `{tenantId, subfield}` after the hot-tenant nudge), time-series IoT (`{deviceId, timestamp}`, unprompted), user-profile lookup (hashed user ID, unprompted))*

**Checkpoint**: Given an access pattern, can I choose a read preference, write concern, and (if the dataset would need it) a shard key — and explain in CAP/isolation-level terms exactly what consistency and availability guarantee I'm getting or giving up? ✅ **Passed 2026-09-17** — see [progress.md](./progress.md) Session 7.

---

### Week 4: Operational Basics & Capstone Design
**Goal**: Speak to real-world operational trade-offs, and take a full scenario end-to-end under time pressure.
**Tasks**:
- [x] Read: Atlas (managed) vs. self-hosted MongoDB — operational trade-offs (backups, scaling, patching, cost) at a level appropriate for interview discussion *(2026-09-17 Session 8 — maintenance/cost-model trade-off, backups/scaling/patching, and a reconsideration scenario for predictable-load/existing-DevOps cases)*
- [x] Read: native MongoDB driver vs. an ODM (Mongoose) — schema enforcement, query builder ergonomics, middleware/hooks, performance overhead, and when an ODM's abstraction gets in the way *(2026-09-17 Session 8 — schema casting/validation as the concrete value-add; `.aggregate()` bypassing the schema layer (no auto ObjectId casting, no hooks) and `.populate()`'s extra round-trip(s) vs. `$lookup` as the concrete friction points)*
- [x] Read: monitoring and diagnostics basics — `explain()` in more depth, the profiler (`db.setProfilingLevel`), and key Atlas/ops metrics (slow query log, index usage stats) *(2026-09-17 Session 8 — profiler levels 0/1/2, `system.profile`, slow query log, Atlas Performance Advisor covered. 2026-09-22 Session 11 — deeper `explain()`: verbosity modes (`queryPlanner`/`executionStats`/`allPlansExecution`), `totalKeysExamined` vs. `totalDocsExamined`, reading the nested `executionStages` tree, and `$indexStats` for per-index usage counts to find unused indexes)*
- [x] Practice (timed, ~30-45 min): given a new realistic scenario (e.g., "design the data layer for a ride-sharing app's trip history and driver location tracking"), produce end-to-end: document schema with embed/reference justification, the indexes it needs, one non-trivial aggregation pipeline, and a read-preference/write-concern/shard-key recommendation — narrating trade-offs out loud *(2026-09-21 Session 9 — full ride-sharing scenario: bucket pattern + rollover pointer for GPS pings, ESR-compliant indexes incl. `2dsphere` GeoJSON shape, an index-backed dispute-trail aggregation pipeline, and a differentiated read-preference/write-concern/shard-key posture across both collections; one genuine misconception surfaced and corrected — read preference vs. primary write load)*
- [x] Mock interview: 1 timed mock session on a MongoDB schema/design prompt (see `practice/mock-interviews/`) *(2026-09-22 Session 10 — full mock spanning schema design, indexing/aggregation, transactions, and replication/sharding across 4 fresh scenarios; see `practice/mock-interviews/mongodb-design-mock.md` and `progress.md` Session 10)*
- [x] Review: consolidate all entries in this plan's former Weak Areas Log (now in the tracker's "Active Weak Areas"); revisit anything flagged more than once *(2026-09-22 Session 11 — no MongoDB-specific weak areas remain open; the two items flagged in Session 10's mock interview were retested cold in this session's warm-up and confirmed resolved. The cross-plan "directionally-correct-but-imprecise" pattern is a standing watch-item, not MongoDB-specific, not closeable via review)*
- [x] Seed `memory/concepts/` or `memory/patterns/` with any recurring MongoDB-specific heuristics surfaced this month (e.g., an embedding-vs-referencing decision checklist, a shard-key-selection heuristics note) and register them in `memory/index.md` — this is the gap flagged in the Prerequisite Concepts section above *(2026-09-22 Session 11 — added [mongodb-embed-vs-reference.md](../../memory/patterns/mongodb-embed-vs-reference.md) and [mongodb-shard-key-selection.md](../../memory/patterns/mongodb-shard-key-selection.md), registered in `memory/index.md`)*
- [x] Update `topics/MongoDB/README.md` "Notes" section and confirm its "Related Memory Files" list reflects anything newly added *(2026-09-22 Session 11)*

**Checkpoint**: Given a new scenario cold, can I take it through schema → indexes → aggregation → replication/sharding posture end-to-end within the time box, explaining trade-offs at each step without hints? ✅ **Plan complete 2026-09-22** — all Week 4 tasks and the full mock interview (Session 10) satisfy this checkpoint.

---

## Post-Plan Follow-Ups
*(Optional gaps found in the 2026-11-01 review. These don't reopen the completed plan.)*
- [ ] Change streams: what they require, resume tokens, and when they fit better than polling
- [ ] TTL indexes and partial indexes: how each works, and which queries can use a partial index
- [ ] Time series collections, compared with the bucket pattern used in the capstone

---

## Resources Used
*(Track what actually helped)*
