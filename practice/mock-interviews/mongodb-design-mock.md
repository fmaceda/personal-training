# Mock Interview — 2026-09-22

**Format**: System Design (MongoDB schema/index/aggregation/transactions/replication/sharding)
**Duration**: ~1 session, untimed per-question (comprehensive, spanning the full plan)
**Interviewer**: Self (AI-facilitated, MongoDB study plan Week 4 closing mock)

---

## Problem(s) Given

1. **Schema design** — a note-taking app: notes-to-tags (many-to-many, queried from both sides) and notes-to-revisions (append-only history, queried "last 10 edits to this note" only).
2. **Indexing + Aggregation** — an admin dashboard: top-20 customers by 30-day order count/spend, sorted descending, plus each winner's most-recent-order line items.
3. **Transactions** — a "gift credits" feature between two users (debit one user document, credit another); a follow-up on two users simultaneously gifting each other.
4. **Replication + Sharding** — a video streaming platform: read preference/write concern for video metadata reads, `viewCount` increments, and a 24h trending dashboard; shard key design for a huge, ever-growing `watchEvents` collection.

---

## Performance Notes

### Communication
- Narrated trade-offs throughout without being asked to (e.g., defended `driverId`-style judgment calls, explicitly weighed "start simple, escalate to bucket pattern only if warranted").
- Asked a good clarifying question up front (requested the schema before answering Q2) instead of guessing at collection shapes.

### Technical
- Reached a fully correct, well-justified design on every question by the end: Yes
- Needed guided follow-ups along the way: Yes (see below) — none required a full re-explanation from scratch; each landed within 1 nudge or direct correction
- Edge cases / failure modes handled: Yes — write-write conflict vs. write skew, viral-video hot chunk, shard-key prefix-targeting limits, silent `$lookup` collection-name bug

---

## Interviewer Feedback / Self-Assessment

**Strengths**
- Correctly and *unprompted* delayed a `$lookup` until after `$limit(20)` in the dashboard pipeline — the clearest evidence yet that the "filter/reduce before an expensive join" rule (flagged as not yet automatic back in Week 2 Session 5) is now applied proactively, and taken a step further than originally taught.
- Correctly used a correlated sub-pipeline `$lookup` (`let`/`$expr`/`$sort`/`$limit(1)`) for top-1-per-group — beyond anything explicitly taught in this plan.
- Cleanly re-derived the write-write-conflict-vs-write-skew distinction on a brand-new domain (credit gifting) with zero hints, confirming that distinction (which regressed once in Session 6) is durable.
- Caught a real, concrete bug independently once flagged: a `$lookup` collection-name typo (`"customer"` vs. `"customers"`) that would have silently returned empty results.
- Recognized the viral-video hot-chunk problem as the same class of issue as the "hot tenant" jumbo-chunk case from Week 3, and transferred the compound-key mitigation to a new domain correctly.

**Gaps surfaced (all resolved within the session)**
- Two instances of defaulting to the most-recently-used pattern instead of re-deriving from the access pattern at hand: reaching for the bucket pattern for note revisions without justifying it over a plain one-to-many reference; and reverting to a junction collection for tags despite that exact case being resolved as "embed + multikey index" back in Week 1 Session 2.
- Conflated which of read-preference/write-concern actually applies to a given operation — assigned a read preference to a pure write (`viewCount` increment) and a write concern to a pure read (the trending dashboard).
- Two new, previously-untaught MongoDB sharding facts needed direct explanation: (1) a hashed shard key can only hash *one* field, not a whole compound tuple; (2) `mongos` can only route to a specific shard/chunk on an equality match against a **prefix** of the compound shard key — a field elsewhere in the key doesn't help targeting at all.

---

## Action Items
- [x] Revisit: read-preference-vs-write-load conflation (Session 9) — retested cold this session, confirmed resolved (see [progress.md](../../study-plans/MongoDB/progress.md) Session 10)
- [ ] Watch for recurrence: defaulting to "whatever pattern was just used" instead of re-deriving from the current access pattern (bucket pattern, junction collection) — part of the plan's recurring directionally-correct-but-imprecise theme, see `progress/tracker.md`
- [ ] Practice more: shard-key prefix-targeting rule and the single-hashed-field constraint on a fresh scenario before considering these fully internalized (both were brand-new content this session)
