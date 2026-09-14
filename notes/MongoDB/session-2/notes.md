# Session Notes: MongoDB — Session 2

**Date**: 2026-09-14

---

## Topics Reviewed

- **Bucket vs. junction collection — why, not just which** — bucket pattern groups children for a *combined, fixed-grouping* read (e.g., a page of comments); junction collection is for relationships needing *independent, bidirectional* point lookups. The deciding factor is how many independent access directions you need to index, not just how many items exist.
  - *Example*: a `Follows` relationship needs both "who follows B" and "who does A follow" as independent, differently-keyed lookups → junction collection `{followerId, followeeId}`, indexed both ways — not a bucket.
- **One-to-many reference pattern (plain, single-FK)** — when a child needs its own independent identity (its own writes, its own further children, its own status), it just needs to live in its own collection with a single FK back to the parent. This is **not** bucket pattern (no grouping needed) and **not** junction pattern (only one FK, not a many-to-many pairing).
  - *Example*: an `answers` collection with `{questionId, body, voteCount, isAccepted}` — each answer is independently voted on, marked accepted, and is itself a parent to comments, so it can't be grouped into a shared bucket or treated as a many-to-many pairing.
- **Junction collection is specifically for many-to-many (two FKs)** — don't reach for it just because a child "needs its own document"; reach for it when *both* sides of the relationship can relate to many of the other side.
  - *Example*: votes (`{userId, resourceType, resourceId}`) — a user can vote on many resources, and a resource can be voted on by many users. Compare to questions↔answers, which is one-to-many, not many-to-many.
- **Junction collection + denormalized counter, together** — a junction collection is the source of truth for "did this exact relationship happen" (and can enforce a uniqueness constraint, e.g. one vote per user per resource), while a denormalized counter on the target document avoids an aggregation query every time you need to *display* a count.
  - *Example*: `votes` collection enforces "one vote per user per resource" via a compound index on `{userId, resourceType, resourceId}`; the `answers`/`questions` documents each carry a `voteCount` field kept in sync via `$inc`.
- **Embedding the bounded side of an asymmetric many-to-many, with a multikey index** — when one side of a many-to-many is small/bounded (a question has 2-5 tags) but the other side is large (a tag applies to thousands of questions), embed the array on the bounded side rather than using a junction collection, and index the array field directly.
  - *Example*: `questions: { tags: ["javascript", "mongodb"] }` with a multikey index on `tags`, so `db.questions.find({ tags: "javascript" })` is fast without ever needing a separate pairing collection.
- **Junction collection is for relationships that carry their own data or need real many-to-many pairing — not just "needs an index."** A tag-on-a-question carries no data of its own (just "this label applies"), which is part of why embedding wins over a junction collection here, unlike votes (which carry `value`, `timestamp`, etc.).

---

## Flagged for Recheck
*(Carried over from progress.md's "To revisit" section, if any — link back with [progress.md](../../../study-plans/MongoDB/progress.md))*

- **New**: reference-vs-bucket/junction naming confusion — correctly diagnosing that a child needs independent document identity, but then naming the wrong pattern for it (tried bucket, then junction, before landing on plain one-to-many reference). Watch for recurrence on a fresh one-to-many-with-independent-children scenario.
- Minor: precision when listing enumerated field values (e.g., a `resourceType` slip that included `comment` when comments were never in scope for voting) — not yet tracked formally, just noted.
- Bucket vs. junction/reference collection (Session 1's original flag) — resolved this session's warm-up (pattern named correctly, cold, immediately); the deeper *why* still needed one nudge, worth a final confirmation on a fresh scenario before fully retiring.
