# MongoDB

Notes and resources for MongoDB interview preparation — the canonical MongoDB plan for this repo. This is the deep-dive, document-store-specific treatment; the [MEAN Stack plan](../../study-plans/mean-stack/plan.md) points here for its MongoDB week rather than duplicating this material. General database *theory* (normalization, ACID, indexing internals, CAP/distributed trade-offs) lives in the [databases plan](../../study-plans/databases/plan.md) — this plan applies those ideas specifically to MongoDB rather than re-deriving them.

## Subtopics
- Document modeling: embedding vs. referencing, one-to-few/one-to-many/many-to-many patterns in a document store
- Schema design trade-offs unique to a schemaless/flexible-schema store (schema validation, versioning documents over time)
- Indexing: single-field, compound indexes and field order, multikey/text/geospatial indexes, when a query can't use an index
- Aggregation pipeline: `$match`/`$group`/`$project`/`$sort`/`$lookup`/`$unwind` and performance considerations
- Transactions: multi-document transaction support, consistency guarantees, when to rely on document-level atomicity instead
- Replication: replica sets, primary/secondary failover, read preferences, write concerns
- Sharding: shard keys, chunk distribution, choosing a shard key for a given access pattern
- Operational basics: Atlas vs. self-hosted, drivers (native driver vs. Mongoose/ODM trade-offs), monitoring/`explain()`

## Related Memory Files
- [Complexity Analysis](../../memory/concepts/complexity-analysis.md)
- [Problem-Solving Framework](../../memory/concepts/problem-solving-framework.md)
- *(add MongoDB-specific concepts/patterns to `memory/` as they're identified — e.g., embedding vs. referencing decision checklist, shard-key selection heuristics)*

## Related Study Plans
- [MongoDB plan](../../study-plans/MongoDB/plan.md) — the active, canonical plan for this topic
- [databases](../../study-plans/databases/plan.md) — general relational/distributed theory this plan applies to MongoDB specifically
- [MEAN Stack](../../study-plans/mean-stack/plan.md) — its MongoDB week points to this plan instead of duplicating content

## Notes
*(Add topic notes here or create subtopic files)*
