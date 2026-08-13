# Databases

## What is this topic?
"Databases" here covers the conceptual and architectural side of data storage — as distinct from the [SQL](../../study-plans/SQL/) plan, which focuses on query-writing syntax and query-level pitfalls. This topic is about *how databases work internally* and *how to choose/design* a data layer: storage engines, indexing, transactions, replication, and the relational vs. NoSQL trade-off space.

## What interviews test
Database interview questions generally fall into a few buckets:

- **Relational fundamentals**: normalization (1NF–3NF, BCNF) and when to denormalize, schema design, primary/foreign keys, constraints.
- **Transactions & consistency**: ACID properties, isolation levels (read uncommitted → serializable), locking vs. MVCC, deadlocks, optimistic vs. pessimistic concurrency control.
- **Indexing & query performance**: B-tree vs. hash indexes, composite indexes and column order, covering indexes, when an index *won't* be used, `EXPLAIN`/query-plan reading, N+1 query problems.
- **Storage engines & internals**: how data is physically stored (pages, B-trees, LSM-trees), write-ahead logs, how a query actually executes under the hood.
- **Scaling**: vertical vs. horizontal scaling, replication (leader-follower, multi-leader), sharding/partitioning strategies, read replicas, connection pooling.
- **Distributed data trade-offs**: CAP theorem, consistency models (strong/eventual), quorum reads/writes — the theory behind why distributed databases make the trade-offs they do.
- **SQL vs. NoSQL**: when to reach for a document store, key-value store, wide-column store, or graph database instead of a relational database; trade-offs in flexibility vs. consistency vs. query power.
- **Practical design**: given a product scenario, design a schema (or choose a data store) and justify indexing/partitioning decisions — often framed as a mini system-design question.
- **Caching**: cache-aside vs. write-through, cache invalidation, where caching fits relative to the database layer.

## Relation to other topics
- Complements [SQL](../../study-plans/SQL/) — SQL is the query language; this topic is the engine and architecture underneath it. Session logs/pitfalls specific to writing queries (joins, `NULL` handling, window functions) belong in the SQL plan; conceptual/architectural material belongs here.
- Heavily overlaps with [system-design](../system-design/) — data-layer decisions (replication, sharding, consistency) are a core system-design building block. See `memory/patterns/system-design-checklist.md`.
- Complexity analysis applies to index/query performance reasoning (e.g., why an index turns an O(n) scan into an O(log n) lookup).
