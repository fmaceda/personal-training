# Prisma

Notes and resources for Prisma interview preparation — a type-safe ORM/query builder for Node.js/TypeScript, commonly paired with the MEAN/MERN-adjacent stacks and relational or MongoDB backends already covered elsewhere in this repo.

## Subtopics
- Schema definition: `schema.prisma`, models, fields, relations (one-to-one, one-to-many, many-to-many), attributes (`@id`, `@unique`, `@relation`)
- Migrations: `prisma migrate dev`/`deploy`, migration history, shadow database, schema drift
- Prisma Client: generated type-safe queries, `findUnique`/`findMany`/`create`/`update`/`upsert`/`delete`, filtering/sorting/pagination
- Relations in practice: nested writes/reads, eager loading (`include`) vs. selective fields (`select`), N+1 query pitfalls
- Transactions: `$transaction` (sequential array vs. interactive callback), consistency guarantees vs. raw DB transactions
- Performance: connection pooling, query batching, indexes (via schema), `explain`/logging query costs
- Multi-database support: relational (Postgres/MySQL/SQLite) vs. MongoDB connector differences
- Tooling: Prisma Studio, seeding, testing strategies (test DB, mocking the client)

## Related Memory Files
- [Complexity Analysis](../../memory/concepts/complexity-analysis.md)
- [SQL Joins & Pitfalls](../../memory/patterns/sql-joins-pitfalls.md) — relevant when reasoning about Prisma's relational query generation and N+1 risk
- *(add Prisma-specific concepts/patterns to `memory/` as they're identified — e.g., N+1 query detection heuristics, migration-safety checklist)*

## Related Study Plans
- [Prisma plan](../../study-plans/Prisma/plan.md) — the active, canonical plan for this topic
- [databases](../../study-plans/databases/plan.md) — general relational/distributed theory this plan applies via Prisma specifically
- [MongoDB](../../study-plans/MongoDB/plan.md) — relevant if working through Prisma's Mongo connector
- [Node.js](../../study-plans/Node.js/plan.md) — Prisma Client runs as a Node.js/TypeScript dependency

## Notes
*(Add topic notes here or create subtopic files)*
