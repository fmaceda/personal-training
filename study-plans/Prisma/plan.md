# Study Plan: Prisma

**Created**: 2026-09-17<br>
**Target completion**: 2026-10-15<br>
**Current level** (1–5): ? (new to Prisma specifically; SQL fundamentals from the `SQL`/`databases` plans and document-modeling fundamentals from the `MongoDB` plan already in place — this plan is about the ORM layer itself, not re-deriving that theory)<br>
**Hours/week available**: 8-12 (placeholder, consistent with the MongoDB/Node.js/Express pacing in `progress/tracker.md`)<br>
**Target role/company**: ? (TBD — sequenced as the next MEAN/Node-stack-adjacent topic after Node.js, Express, and MongoDB)<br>

> **Sequencing note**: Node.js and Express are both complete (`progress/tracker.md`), and MongoDB was completed on 2026-09-22. Prisma is a natural next step — it's a TypeScript/Node ORM that can sit on top of either a relational database or MongoDB, so it directly builds on all three prior plans rather than starting from zero.

---

## Goals & Success Criteria
By the end of this plan, I will be able to:
- [ ] Write a `schema.prisma` file from a product scenario — models, fields, attributes (`@id`, `@unique`, `@default`, `@relation`), and all three relation shapes (one-to-one, one-to-many, many-to-many)
- [ ] Run and reason about migrations (`prisma migrate dev`/`deploy`), explain what the shadow database is for, and diagnose a schema-drift situation
- [ ] Use Prisma Client confidently for CRUD (`findUnique`/`findMany`/`create`/`update`/`upsert`/`delete`) plus filtering, sorting, and pagination (cursor- and offset-based)
- [ ] Model nested writes/reads and choose `include` vs. `select` deliberately, and — critically — spot and fix an N+1 query pattern in Prisma Client code
- [ ] Explain Prisma's two `$transaction` forms (sequential array vs. interactive callback) and articulate what consistency guarantee each one actually gives vs. a raw database transaction
- [ ] Use raw queries safely, and implement optimistic concurrency and a chosen isolation level
- [ ] Plan a production migration that doesn't break running code
- [ ] Reason about Prisma's connection pooling, query batching, and how schema-defined indexes show up in generated queries; read query logs/`explain` output to diagnose a slow Prisma query
- [ ] Compare Prisma's relational connectors (Postgres/MySQL/SQLite) against its MongoDB connector and name the concrete differences that matter (e.g., migrations vs. `db push`, referential integrity enforcement, ID types)
- [ ] Use Prisma Studio and seeding for local dev, and pick a sane testing strategy (dedicated test DB vs. mocking the client)
- [ ] Take a new one-paragraph feature scenario end-to-end — schema, migration, Client queries with correct relation loading, and a transaction where genuinely needed — under light time pressure, narrating trade-offs out loud

**Definition of "ready"**: Given a new schema scenario cold, I can produce the `schema.prisma` model, write the Prisma Client queries to satisfy 2-3 stated access patterns (including at least one relation load and one write that needs a transaction), and explain — without hints — why I chose `include` vs. `select`, whether an N+1 risk exists, and which connector-specific behavior would change if the backing store were Mongo instead of Postgres (or vice versa).

---

## Prerequisite Concepts
Check `memory/index.md` — these should be understood before starting:
- [ ] [Complexity Analysis](../../memory/concepts/complexity-analysis.md) — needed to reason about why N+1 query patterns are costly and how batching/`include` changes the query count
- [ ] [SQL Joins & Pitfalls](../../memory/patterns/sql-joins-pitfalls.md) — Prisma's relational `include`/nested-read behavior compiles down to joins or batched queries; the fan-out and NULL-handling traps there apply when reasoning about what Prisma generates under the hood
- [ ] [Node.js plan](../Node.js/plan.md) — **complete** (2026-09-03); Prisma Client is a Node.js/TypeScript dependency, so async/await and module semantics are assumed, not retaught
- [ ] [TypeScript plan](../TypeScript/plan.md) — Prisma's main advantage is its generated types; useful if types aren't comfortable yet
- [ ] [databases plan](../databases/plan.md) Week 1 (Normalization & Schema Design) and Week 3 (Indexing & Query Performance) — this plan does not re-teach normalization or B-tree indexing; Weeks 1 and 3 below apply that theory to how Prisma schema/migrations map onto it
- [ ] [MongoDB plan](../MongoDB/plan.md) — **complete** (2026-09-22); Week 4 below leans on its embed-vs-reference and document-modeling reasoning when comparing Prisma's Mongo connector to its relational connectors

**Gap flagged**: there is no Prisma-specific entry in `memory/concepts/` or `memory/patterns/` yet (per `topics/Prisma/README.md`). Candidates worth seeding once this plan surfaces concrete material: an N+1-detection checklist for Prisma Client code, and a migration-safety checklist (shadow DB, drift, breaking-change ordering). See Week 4's tasks.

---

## Resources
| Resource | Type | Priority |
|---|---|---|
| [Prisma official docs](https://www.prisma.io/docs) | Docs | High |
| [Prisma schema reference](https://www.prisma.io/docs/orm/reference/prisma-schema-reference) | Docs | High |
| [Prisma Client API reference](https://www.prisma.io/docs/orm/reference/prisma-client-reference) | Docs | High |
| [Prisma Migrate docs](https://www.prisma.io/docs/orm/prisma-migrate) (shadow database, drift, deploy workflow) | Docs | High |
| [Prisma relations docs](https://www.prisma.io/docs/orm/prisma-schema/data-model/relations) | Docs | High |
| [Prisma `$transaction` docs](https://www.prisma.io/docs/orm/prisma-client/queries/transactions) | Docs | High |
| [Prisma performance & optimization guide](https://www.prisma.io/docs/orm/prisma-client/queries/query-optimization-performance) (N+1, batching, connection pooling) | Docs | High |
| [Prisma MongoDB connector docs](https://www.prisma.io/docs/orm/overview/databases/mongodb) | Docs | High |
| [Prisma Studio docs](https://www.prisma.io/docs/orm/tools/prisma-studio) | Docs | Medium |
| [Prisma seeding docs](https://www.prisma.io/docs/orm/prisma-migrate/workflows/seeding) | Docs | Medium |
| [Prisma testing guide](https://www.prisma.io/docs/orm/prisma-client/testing) (integration testing, mocking the client) | Docs | Medium |
| Sample project: a small blog or e-commerce schema (models + relations to build hands-on, reusing scenarios from the MongoDB plan for direct embed/reference-vs-relational comparison) | Problem set | High |
| A free local Postgres instance (Docker) for hands-on migrate/Client practice | Tooling | High |

---

## Week-by-Week Plan

**Cold recall every week**: open each week with 15 minutes of closed-book recall on earlier weeks, answered before looking anything up. Log a hint or miss in the tracker's "Active Weak Areas".

### Week 1: Schema Design & Migrations
**Goal**: Confidently write a `schema.prisma` file for a given scenario and understand the migration workflow well enough to explain drift and the shadow database.
**Tasks**:
- [ ] Read: `schema.prisma` structure — `datasource`, `generator`, models, fields, scalar types
- [ ] Read: relation modeling — one-to-one, one-to-many, many-to-many (explicit join model vs. implicit), and the attributes that drive them (`@id`, `@unique`, `@default`, `@relation`, `@@index`, `@@map`)
- [ ] Cross-reference: [databases plan](../databases/plan.md) Week 1 (normalization) — for each relation modeled below, name the normalized relationship it represents and how Prisma's `@relation` maps to the underlying foreign key
- [ ] Read: `prisma migrate dev` vs. `prisma migrate deploy`, migration history files, the shadow database's purpose, and what schema drift looks like and how to resolve it
- [ ] Practice: model 2-3 realistic schemas from scratch (e.g., a blog with authors/posts/comments, an e-commerce order with line items and a many-to-many product-category relation) — write the full `schema.prisma`, generate and run a migration against a local Postgres instance
- [ ] Practice: deliberately introduce a schema-drift scenario (hand-edit the DB outside Prisma) and walk through diagnosing and resolving it
- [ ] Practice: plan a column rename and a new required column as expand-and-contract steps, and say why a single `migrate deploy` could break instances still running the old code

**Checkpoint**: Given a new one-paragraph scenario, can I write a correct `schema.prisma` (including at least one many-to-many relation) and run a clean migration against a real database, explaining what the shadow database checked along the way?

---

### Week 2: Prisma Client CRUD & Relations in Practice
**Goal**: Use Prisma Client fluently for CRUD and pagination, and reason correctly about relation loading and N+1 risk.
**Tasks**:
- [ ] Read: Prisma Client CRUD — `findUnique`/`findFirst`/`findMany`/`create`/`update`/`upsert`/`delete`, plus `createMany`/`updateMany`/`deleteMany`
- [ ] Read: filtering (`where` operators), sorting (`orderBy`), and both offset-based and cursor-based pagination — and when to prefer cursor-based
- [ ] Read: nested writes (creating/connecting/disconnecting related records in one call) and nested reads via `include` vs. field-selective `select`
- [ ] Cross-reference: [SQL Joins & Pitfalls](../../memory/patterns/sql-joins-pitfalls.md) — relate `include`'s join/batched-query behavior to fan-out and duplicate-row risk from the SQL pattern
- [ ] Read: the N+1 query problem in the context of an ORM specifically — how it shows up in a loop calling Prisma Client, and how `include`/batching avoids it
- [ ] Practice: against the Week 1 schemas, write 8-10 Prisma Client queries covering CRUD, nested writes, `include` vs. `select`, and pagination
- [ ] Practice: write one deliberately N+1-broken piece of code (e.g., loop fetching each post's author separately), diagnose it via query logging, then fix it with `include`

**Checkpoint**: Given a query requirement (e.g., "list posts with author name and comment count, paginated"), can I write the correct Prisma Client call on the first try, and can I spot an N+1 pattern in someone else's Client code and fix it?

---

### Week 3: Transactions & Performance
**Goal**: Explain Prisma's transaction model precisely against raw DB transaction guarantees, and reason about connection pooling, batching, and query performance.
**Tasks**:
- [ ] Read: `$transaction` — the sequential-array form vs. the interactive-callback form, and which one to use when
- [ ] Cross-reference: [databases plan](../databases/plan.md) Week 2 (ACID/isolation levels) — map Prisma's transaction guarantees onto that framework; identify what Prisma's `$transaction` does and doesn't give you compared to a raw driver-level transaction
- [ ] Read: the `isolationLevel` option on interactive transactions. Practice: optimistic concurrency with a `version` column, using `updateMany` and checking the affected count, and explain what a retry does on conflict
- [ ] Read: `$queryRaw` tagged templates vs. `$queryRawUnsafe`. Practice: show why string-building a query in the unsafe form allows SQL injection, and why the tagged form doesn't
- [ ] Read: connection pooling (Prisma's built-in pool vs. an external pooler like PgBouncer), and query batching behavior for nested/`include` queries
- [ ] Read: performance diagnostics — enabling query logging, reading generated SQL, and using `EXPLAIN` (Postgres) against a slow Prisma-generated query
- [ ] Practice: write 2 scenarios that need a genuine multi-step transaction (e.g., an order + inventory decrement) using the interactive-callback form, and 2 that don't (single-model writes) — justify the distinction out loud, the same way the MongoDB plan's transaction-necessity exercise did
- [ ] Practice: enable query logging on one of the Week 2 queries, inspect the generated SQL, and identify one place indexing (via `@@index` in the schema) would help

**Checkpoint**: Given a multi-step write scenario, can I choose the correct `$transaction` form, and can I read Prisma's query log to diagnose why a query is slow and propose a schema-level (indexing) or query-level (batching/`include`) fix?

---

### Week 4: Multi-Database Support, Tooling & Capstone
**Goal**: Compare Prisma's relational and MongoDB connectors on the differences that matter, use Prisma's dev tooling, and take a full scenario end-to-end under light time pressure.
**Tasks**:
- [ ] Read: Prisma's MongoDB connector — `db push` instead of `migrate` (no shadow DB/migration history), how relations are represented (embedded documents vs. references), ID field requirements (`@map("_id")`, `ObjectId`), and referential-integrity differences vs. relational connectors
- [ ] Cross-reference: [MongoDB plan](../MongoDB/plan.md) Week 1 (embed vs. reference) — for a schema modeled relationally in Week 1, redesign it for the Mongo connector and explicitly name which relations become embedded documents vs. references, and why that decision changes (or doesn't) from the native MongoDB reasoning
- [ ] Read: Prisma Studio for local data browsing/editing, and seeding via `prisma db seed`
- [ ] Read: testing strategies — a dedicated test database + transactional rollback per test vs. mocking Prisma Client (e.g., `prisma-mock` or manual mocking), and the trade-offs
- [ ] Practice (timed, ~30-45 min): given a new realistic scenario (e.g., "design the data layer for a course-enrollment platform: students, courses, enrollments, grades"), produce end-to-end: `schema.prisma`, a migration, 4-5 Prisma Client queries (including one relation load and one transaction-worthy write), and a one-paragraph note on what would change if this ran on the MongoDB connector instead
- [ ] Review: this plan's rows in the tracker's "Active Weak Areas"; revisit anything flagged more than once
- [ ] Seed `memory/concepts/` or `memory/patterns/` with any recurring Prisma-specific heuristics surfaced this month (e.g., an N+1-detection checklist, a migration-safety checklist) and register them in `memory/index.md` — this is the gap flagged in the Prerequisite Concepts section above
- [ ] Update `topics/Prisma/README.md` "Notes" section and confirm its "Related Memory Files" list reflects anything newly added

**Checkpoint**: Given a new scenario cold, can I take it through schema → migration → Client queries → transaction decision end-to-end within the time box, and correctly reason about what would differ under the MongoDB connector, without hints?

---

## Resources Used
*(Track what actually helped)*
