# Session Notes: MongoDB — Session 2

**Date**: 2026-09-14

---

## 1. Concepts Reviewed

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

## 2. Warm-Up: Questions & Answers

- **Q**: For a followers many-to-many relationship, should you use the bucket pattern or a junction/reference collection — and why?
  **A**: Junction/reference collection — one document per relationship (e.g., `{followerId, followeeId}`), indexed both ways. *(The pattern name itself was named correctly and immediately — unlike Session 1. The precise why-not-bucket mechanism — bucket groups children for a fixed combined read, while a follows relationship needs independent bidirectional point lookups — needed one guided nudge before being stated fully.)*
- **Q**: For an order line item, when do you use the extended reference pattern vs. an immutable snapshot?
  **A**: An order line item needs an immutable snapshot: `unitPrice`/`productName` must be frozen at purchase time for correctness (they must never change retroactively), while `productId` stays as a live reference for comparison/navigation only. The extended reference pattern is a different motivation — denormalizing for display performance while accepting staleness, not correctness. *(Answered correctly and precisely, fully unprompted.)*

---

## 3. Practical Exercise

- **Prompt**: Week 1 checkpoint — a cold, one-paragraph Q&A-platform scenario (questions, answers, comments, votes, tags, asker). Design the schema across all 5 relationships.
- **Approach / Solution**:
  - Answers ↔ comments: embed (one-to-few) — correct, unprompted.
  - Question ↔ asker: extended reference — correct, unprompted.
  - Users ↔ votes: junction collection (`{userId, resourceType, resourceId}`) plus a denormalized vote-count on the target document — correct design with a solid production instinct; one wording slip (`resourceType` listed as including `comment`, when the scenario only has votes on questions and answers).
  - Questions ↔ tags: initially hedged between a junction collection and embedding; after a guiding question (does the relationship carry its own data? which side is bounded?), landed correctly and unprompted on embedding the tag array on the bounded side (question) plus a multikey index for the reverse lookup.
  - Questions ↔ answers: took two wrong pattern names before landing correctly. First called it the bucket pattern (needed a full direct explanation: bucket groups children for combined reads, but an answer needs independent per-document identity for its own vote count/accepted-flag/being a comment-parent). Second attempt mislabeled the fix as the junction pattern (needed a second full direct explanation: junction is for many-to-many with two foreign keys, while questions↔answers is one-to-many with a single `questionId` FK). Landed correctly, unprompted, on the third attempt: the plain one-to-many reference pattern.
- **Complexity**: Not applicable — schema-design exercise; progress.md doesn't record a time/space complexity analysis for this session.

---

## Flagged for Recheck
*(Carried over from progress.md's "To revisit" section, if any — link back with [progress.md](../../../study-plans/MongoDB/progress.md))*

- **New**: reference-vs-bucket/junction naming confusion — correctly diagnosing that a child needs independent document identity, but then naming the wrong pattern for it (tried bucket, then junction, before landing on plain one-to-many reference). Watch for recurrence on a fresh one-to-many-with-independent-children scenario.
- Minor: precision when listing enumerated field values (e.g., a `resourceType` slip that included `comment` when comments were never in scope for voting) — not yet tracked formally, just noted.
- Bucket vs. junction/reference collection (Session 1's original flag) — resolved this session's warm-up (pattern named correctly, cold, immediately); the deeper *why* still needed one nudge, worth a final confirmation on a fresh scenario before fully retiring.
