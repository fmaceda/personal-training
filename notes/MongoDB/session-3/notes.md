# Session Notes: MongoDB — Session 3

**Date**: 2026-09-14

---

## 1. Concepts Reviewed

- **Compound index B-tree ordering** — a compound index `{a: 1, b: 1}` is stored as a B-tree sorted first by `a`, then, *within each value of `a`*, by `b`. This nested-sort structure is the mechanism behind almost every indexing rule below.
  - *Example*: index `{status: 1, createdAt: -1}` — within `status: "open"`, all entries are already ordered by `createdAt` descending.
- **ESR rule (Equality, Sort, Range)** — order compound index fields as: fields queried with equality first, then fields used for `sort()`, then fields queried with a range (`$gt`/`$lt`/`$gte`/`$lte`). Falls directly out of the B-tree ordering: equality fixes a single sub-tree; that sub-tree must be fully sorted by the next field for `sort()` to be free; a range field spans many values, so anything *after* it in the index is only locally sorted within each range value, not across the whole range.
  - *Example*: `db.questions.find({status: "open", voteCount: {$gte: 10}}).sort({createdAt: -1})` → index `{status: 1, createdAt: -1, voteCount: 1}`, **not** `{status: 1, voteCount: 1, createdAt: -1}` (the latter only sorts by `createdAt` within each individual `voteCount` value, not across the whole `>= 10` range, forcing an in-memory sort).
- **Why negation operators (`$ne`, `$nin`) defeat index usage** — a B-tree index is efficient at answering *one contiguous seekable slice* (a point, or a range). Negation describes two disjoint slices ("everything before X" + "everything after X"), which generally can't be served as a single index seek — MongoDB typically ends up scanning most or all of the index (or falling back to a collection scan) even when the field is indexed.
  - *Example*: `db.questions.find({status: {$ne: "closed"}})` on an indexed `status` field still tends to require examining most entries, unlike `db.questions.find({status: "open"})`.

---

## 2. Warm-Up: Questions & Answers

- **Q**: In a project-management app, a `projects` collection holds projects, and each project has many `tasks` (each with its own status/assignee/due date/subtasks). How would you model the project→tasks relationship?
  **A**: Two collections, plain one-to-many reference — a `tasks` collection with a `projectId` FK; subtasks reference their parent task the same way. *(Correct, unprompted, on the first try — confirms last session's reference-vs-bucket/junction naming gap is resolving, not just session-patched.)*
- **Q**: Why pair a junction collection with a denormalized counter instead of just counting the junction collection on read?
  **A**: Reads (displaying the count) vastly outnumber writes (casting a vote/follow), so it's cheaper to pay the update cost once at write time (`$inc`) than repeatedly at read time. *(First answer — "avoids scanning" — was directionally right but generic; landed precisely after one nudge toward read/write frequency.)*

---

## 3. Practical Exercise

- **Prompt**: Design the compound index for `db.questions.find({status: "open"}).sort({createdAt: -1})`, then extend to `db.questions.find({status: "open", voteCount: {$gte: 10}}).sort({createdAt: -1})`, and predict whether an index on `status` still helps `db.questions.find({status: {$ne: "closed"}})`.
- **Approach / Solution**:
  - `{status: 1, createdAt: -1}` — correct field order first-try; full B-tree mechanism (why equality-first makes the sort free) reasoned out correctly after one nudge.
  - `{status: 1, createdAt: -1, voteCount: 1}` (sort before range) — needed a full guided walkthrough (compare-and-contrast against the wrong order) before correctly stating why range must come last; restated the reasoning correctly and unprompted immediately after.
  - `$ne` on an indexed field: correctly predicted "probably not usable the same way," attributing it to the operator, but didn't know the mechanism — new content, explained directly (negation = two disjoint slices, not one seekable range).
- **Complexity**: Query planning / index-usage reasoning — no formal Big-O treatment, but conceptually: equality+range-seekable predicates → O(log n + k) index seek (k = matches); negation → effectively O(n) (most/all entries examined).

---

## Flagged for Recheck

- Confirm the ESR range-ordering reasoning generalizes on a *fresh* example next session (only tested on one scenario so far, and needed a full guided walkthrough to land it — not yet unprompted from a cold start).
- (Resolved, not carried forward) Reference-vs-bucket/junction naming gap from Session 2 — retested cold today on a new scenario (project/tasks), answered correctly immediately. See [progress.md](../../../study-plans/MongoDB/progress.md).
