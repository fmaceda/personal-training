# Study Plan: Databases

**Created**: 2026-08-13<br>
**Target completion**: 2026-09-10<br>
**Current level** (1–5): ?<br>
**Hours/week available**: ?<br>
**Target role/company**: ? (general SWE interviews with a data/backend component)<br>

> **FYI — concurrent plans**: This plan runs alongside [SQL](../SQL/plan.md) (2026-08-07 → 2026-09-04), [React](../React/plan.md), and [Node.js](../Node.js/plan.md) (both 2026-08-13 → 2026-09-10). Four active plans in the same window is a lot — if hours/week turns out to be tight, prioritize this plan's Week 1–2 (schema design, ACID/transactions) since those concepts are load-bearing for system-design interviews too, and move Week 4 later rather than dropping it, since it holds the scaling and distributed-data goals.

---

## Scope note
This plan covers the **conceptual/architectural** side of databases — normalization, transactions, indexing/storage internals, scaling, and distributed trade-offs — as scoped in [`topics/databases/README.md`](../../topics/databases/README.md). It deliberately does **not** cover SQL query-writing syntax (joins, subqueries, window functions); that material lives in the [SQL plan](../SQL/plan.md) and [`memory/patterns/sql-joins-pitfalls.md`](../../memory/patterns/sql-joins-pitfalls.md) / [`memory/patterns/sql-window-functions.md`](../../memory/patterns/sql-window-functions.md). Where a week below touches something query-shaped (e.g. reading an `EXPLAIN` plan), the goal is the *reasoning*, not the syntax — cross-reference the SQL plan for hands-on query practice.

---

## Goals & Success Criteria
By the end of this plan, I will be able to:
- [ ] Normalize a schema to 3NF/BCNF from a vague requirements description, and articulate a deliberate reason to denormalize when asked
- [ ] Explain ACID properties, the standard isolation levels (read uncommitted → serializable), and the concrete anomalies each one prevents/allows (dirty read, non-repeatable read, phantom read, lost update, write skew); reason about locking vs. MVCC and how deadlocks arise
- [ ] Explain how an index actually speeds up a query (B-tree vs. hash, composite index column order, covering indexes) and predict when an index *won't* be used, without needing to run `EXPLAIN` against a live engine
- [ ] Describe how a storage engine physically stores and writes data (pages, B-trees vs. LSM-trees, write-ahead logs) at a level sufficient to explain read/write trade-offs
- [ ] Reason about scaling choices — vertical vs. horizontal, replication (leader-follower vs. multi-leader), sharding/partitioning strategies, read replicas, connection pooling — and justify a choice for a given load pattern
- [ ] Explain CAP theorem and consistency models (strong vs. eventual, quorum reads/writes) well enough to justify why a distributed database makes the trade-off it makes
- [ ] Given a product scenario, choose between relational/document/key-value/wide-column/graph stores and defend the choice on flexibility/consistency/query-power trade-offs
- [ ] Walk through a mini schema/data-store design (with indexing, partitioning, and caching decisions) as a system-design-style interview answer

**Definition of "ready"**: Given a new product scenario cold, I can design a schema or pick a data store, justify indexing/partitioning/replication decisions, and defend the ACID/consistency trade-offs out loud in under 20 minutes — the way a system-design or backend-focused interview round would probe it.

---

## Prerequisite Concepts
Check `memory/index.md` — these should be understood before starting:
- [ ] [Complexity Analysis](../../memory/concepts/complexity-analysis.md) — needed to reason about *why* an index turns an O(n) scan into an O(log n) lookup, and to compare storage-engine read/write trade-offs
- [ ] [Problem-Solving Framework](../../memory/concepts/problem-solving-framework.md) — useful for structuring an ambiguous schema/data-store design prompt before committing to an answer
- [ ] [System Design Checklist](../../memory/patterns/system-design-checklist.md) — data-layer decisions (replication, sharding, consistency) are a core building block of system-design answers; Week 4 leans on this directly
- [ ] [SQL Joins & Pitfalls](../../memory/patterns/sql-joins-pitfalls.md) — not required, but useful background if a normalization/schema question turns into "how would you query this"
- [ ] [SQL Window Functions](../../memory/patterns/sql-window-functions.md) — same as above, only relevant if a design question drifts into query shape

**Gap flagged**: there is no dedicated `memory/concepts/database-internals.md` (storage engines, indexing internals) or `memory/patterns/distributed-systems.md` (CAP, replication, sharding, consistency models) yet. This plan will generate the raw material for both — plan to seed them from Week 2–3 session notes (see Week 3/4 tasks below) rather than duplicating that content only inside this plan.

---

## Resources
| Resource | Type | Priority |
|---|---|---|
| *Designing Data-Intensive Applications* — Martin Kleppmann | Book | High |
| [Use The Index, Luke](https://use-the-index-luke.com/) | Website | High |
| [CMU Intro to Database Systems (15-445) lectures](https://15445.courses.cs.cmu.edu/) | Course/Videos | Medium |
| [PostgreSQL official docs](https://www.postgresql.org/docs/current/) (indexes, MVCC, isolation levels, `EXPLAIN`) | Docs | Medium |
| *SQL Antipatterns* — Bill Karwin | Book | Medium |
| [Jepsen analyses](https://jepsen.io/analyses) — real distributed-database consistency failures | Website | Medium |
| [System Design Primer — GitHub](https://github.com/donnemartin/system-design-primer) | Website | Medium |
| [ByteByteGo YouTube channel](https://www.youtube.com/@ByteByteGo) | Videos | Low |
| LeetCode Database problem set (for query-plan-adjacent problems only) | Problem set | Low |

---

## Week-by-Week Plan

**Cold recall every week**: open each week with 15 minutes of closed-book recall on earlier weeks, answered before looking anything up. Log a hint or miss in the tracker's "Active Weak Areas".

### Week 1: Normalization & Schema Design
**Goal**: Confidently normalize a schema to 3NF/BCNF and know when a deliberate denormalization trade-off makes sense.
**Tasks**:
- [ ] Read: normalization forms (1NF, 2NF, 3NF, BCNF) with worked examples of anomalies each form removes
- [ ] Read: primary/foreign keys, constraints (unique, check, not null), and how they encode business rules
- [ ] Practice: take 3 vague product descriptions (e.g. "an e-commerce orders system") and normalize each to 3NF from scratch
- [ ] Practice: for each schema above, argue one plausible denormalization (e.g. a materialized summary column) and state the read/write trade-off it buys
- [ ] Review: [Problem-Solving Framework](../../memory/concepts/problem-solving-framework.md) — apply it to "parse requirements → entities → relationships → normalize"

**Checkpoint**: Given a new one-paragraph product description, can I produce a normalized ER sketch and name which anomaly each normalization step removed?

---

### Week 2: Transactions, ACID & Concurrency Control
**Goal**: Explain ACID and isolation levels precisely, and reason about locking vs. MVCC and deadlocks.
**Tasks**:
- [ ] Read: ACID properties with a concrete example failure for each (what breaks without atomicity, without isolation, etc.)
- [ ] Read: isolation levels (read uncommitted, read committed, repeatable read, serializable) mapped to the anomalies each one prevents (dirty read, non-repeatable read, phantom read)
- [ ] Read: snapshot isolation, lost updates, and write skew. Explain which levels prevent each, and how a write-skew example (e.g., two on-call doctors both going off call) gets through snapshot isolation
- [ ] Read: pessimistic locking vs. optimistic concurrency control (OCC) vs. MVCC — how Postgres/MySQL implement MVCC in practice
- [ ] Practice: write out 2 deadlock scenarios (e.g. two transactions locking rows in opposite order) and explain how a database detects/resolves them
- [ ] Draft notes toward a future `memory/concepts/database-internals.md` entry on isolation levels + anomalies (don't duplicate SQL-plan content — this is engine behavior, not query syntax)

**Checkpoint**: Given a concurrent-update scenario (e.g. two users editing the same bank balance), can I say which isolation level prevents the bug and why, and describe the locking/MVCC mechanism underneath?

---

### Week 3: Indexing, Query Performance & Storage Engines
**Goal**: Explain how indexes and storage engines work well enough to predict query performance without running `EXPLAIN`.
**Tasks**:
- [ ] Read: B-tree vs. hash indexes; composite indexes and why column order matters; covering indexes
- [ ] Read: when an index *won't* be used (leading wildcard `LIKE`, functions on indexed columns, low-selectivity columns, implicit type casts)
- [ ] Read: the N+1 query problem: how it arises, how to spot it in a query log, and how a join or batched `IN` query fixes it
- [ ] Practice: read `EXPLAIN` output for the queries below as a check on your predictions, using the [SQL plan](../SQL/plan.md)'s Week 4 for the syntax
- [ ] Read: storage engine internals — pages, B-tree storage (e.g. InnoDB) vs. LSM-trees (e.g. RocksDB/Cassandra), write-ahead logs, and the write-amplification trade-off between them
- [ ] Practice: for 5 example queries, predict which index (if any) would be used and why, then cross-check reasoning against [Use The Index, Luke](https://use-the-index-luke.com/)
- [ ] Cross-reference: if this drifts into query syntax practice, use the [SQL plan](../SQL/plan.md)'s Week 4 (`EXPLAIN` reading) instead of duplicating here
- [ ] Seed notes for `memory/concepts/database-internals.md` (indexing + storage engines) — flagged gap from prerequisites section

**Checkpoint**: Given a query and a table schema, can I say which index would help, why, and roughly how the storage engine would execute the read/write?

---

### Week 4: Scaling, Distributed Trade-offs & Data-Store Design
**Goal**: Reason about replication/sharding/CAP trade-offs and apply everything in a design-style walkthrough.
**Tasks**:
- [ ] Read: vertical vs. horizontal scaling; replication topologies (leader-follower, multi-leader, leaderless) and read-replica/connection-pooling basics
- [ ] Read: sharding/partitioning strategies (range, hash, directory-based) and rebalancing trade-offs
- [ ] Read: online schema migrations (expand and contract), and why adding a `NOT NULL` column or building an index can lock a table on some databases
- [ ] Read: backups, write-ahead-log archiving, and point-in-time recovery, in terms of RPO and RTO
- [ ] Read: CAP theorem, strong vs. eventual consistency, quorum reads/writes — use 1–2 [Jepsen](https://jepsen.io/analyses) writeups as concrete failure cases
- [ ] Read: SQL vs. NoSQL decision criteria (document/key-value/wide-column/graph) and caching patterns (cache-aside vs. write-through, invalidation)
- [ ] Practice: run the [System Design Checklist](../../memory/patterns/system-design-checklist.md) end-to-end on 2 prompts that are data-layer-heavy (e.g. "design a URL shortener," "design a rate limiter") — focus on justifying schema, index, and partitioning choices out loud
- [ ] Do 1 timed mock interview (see `practice/mock-interviews/`) on a data-store-design prompt
- [ ] Seed notes for `memory/patterns/distributed-systems.md` (CAP, replication, sharding, consistency models) — flagged gap from prerequisites section
- [ ] Update `topics/databases/README.md` "Relation to other topics" if any new cross-links were discovered

**Checkpoint**: Given a new product scenario cold, can I pick a data store, sketch a schema with indexing/partitioning decisions, and justify the consistency trade-offs — end to end, in under 20 minutes?

---

## Resources Used
*(Track what actually helped)*
