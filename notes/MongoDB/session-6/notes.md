# Session Notes: MongoDB — Session 6

**Date**: 2026-09-16

---

## 1. Concepts Reviewed

- **Why document-level atomicity isn't always enough** — a single-document write is atomic for free, but an operation spanning two or more documents (possibly different collections) can fail halfway, leaving one write applied and the other not, with no automatic rollback.
  - *Example*: bank transfer — debit account A succeeds, credit to account B fails. The money is already gone from A and never reached B.
- **Manual compensating writes are not a substitute for a transaction** — if app code tries to "undo" a partial failure itself (e.g., refund A after a failed credit to B), a crash between the failure and the compensating write leaves the money permanently missing with no durable record that a refund is owed.
  - *Example*: debit A → credit B fails → app crashes before issuing the refund to A → silent, unrecoverable data loss.
- **MongoDB transaction API** — session-based; every operation in the transaction must pass `{ session }` or it runs outside the transaction. Requires a replica set (4.0+) or sharded cluster (4.2+) — no standalone `mongod`.
  - *Example*:
    ```js
    const session = client.startSession();
    try {
      session.startTransaction({ readConcern: { level: "snapshot" }, writeConcern: { w: "majority" } });
      await accounts.updateOne({ _id: "A" }, { $inc: { balance: -amount } }, { session });
      await accounts.updateOne({ _id: "B" }, { $inc: { balance: amount } }, { session });
      await session.commitTransaction();
    } catch (err) {
      await session.abortTransaction();
      throw err;
    } finally {
      await session.endSession();
    }
    ```
  - `session.withTransaction(fn)` wraps this start/commit/abort boilerplate and auto-retries specific transient errors — the recommended pattern over hand-rolling it.
- **Snapshot isolation** — a transaction reads from a consistent point-in-time snapshot taken at its start; other transactions' writes committed after that point are invisible until the transaction itself commits, at which point its own writes become visible atomically all at once.
  - *Example (mapped to ACID vocabulary)*: rules out dirty reads (never see uncommitted writes) and non-repeatable reads (snapshot is fixed for the transaction's lifetime, regardless of what others commit meanwhile).
- **Write skew — the anomaly snapshot isolation does *not* prevent** — two transactions each read overlapping data and validate against a shared invariant, then each writes to a *different* document; since they never touch the same document, no write-write conflict is detected, even though the combined effect violates the invariant.
  - *Example*: joint account with a combined-balance floor. Transaction 1 and transaction 2 each independently check "combined balance is above the limit," each debits a different account, both commit — combined balance ends up below the limit.
- **Write-write conflict (what snapshot isolation *does* catch)** — two transactions writing to the *same* document. MongoDB detects this and aborts/retries the losing transaction.
  - *Example*: two concurrent transactions both debiting account A's balance field — the second to commit gets rejected and must retry. This is the key contrast with write skew: same document → caught automatically; different documents sharing an invariant → not caught.
- **Read concern / write concern for transactions** — read concern `"snapshot"` (recommended) guarantees reads reflect majority-acknowledged data (won't be rolled back on failover); default `"local"` is weaker. Write concern `w: "majority"` requires replication to a majority before acknowledging commit (durable against primary failure); `w: 1` is faster but less durable. Both add replication-latency cost, which is why Mongo's own guidance favors good embedding-first schema design (Week 1) over defaulting to transactions. *(no example — reasoning-level content, not yet drilled with a concrete scenario)*
- **Choosing document-atomicity vs. a real transaction** — check whether the operation is actually confined to one document *given your schema*, not just "feels like it should be." A design that embeds related data (e.g., line items in an order) can turn what looks like a multi-document operation into a single-document write.
  - *Example*: "create an order with its line items" is single-document (line items are embedded per the Week 1 schema decision) — no transaction needed. "Create an order and decrement product inventory" spans two collections — genuinely needs one.

---

## 2. Warm-Up: Questions & Answers

- **Q**: Compound index `{region: 1, priority: 1, updatedAt: -1}`; query `find({region: "west"}).sort({priority: -1, updatedAt: 1})` — can the index satisfy the sort without an in-memory sort stage?
  **A**: Yes — reverse traversal of the index (after the `region` equality prefix) flips both remaining fields to `{priority: -1, updatedAt: 1}`, matching the requested sort exactly. *(Correct, unprompted — confirms Session 5's full-reversal model generalizes to a fresh scenario.)*
- **Q**: Build an aggregation pipeline: `reviews` → `$lookup` to `products` → filter to `category: "electronics"` → project `reviewText`, `rating`, `product.name`.
  **A**: First draft used naive order (`$lookup → $unwind → $match → $project`); self-corrected to move `$match` before `$unwind` unprompted. Needed one fix on `$project` (referenced `product.name` instead of `products.name`, matching the `$lookup`'s `as` alias). Correctly explained, unprompted, why matching `"products.category"` works before `$unwind` (MongoDB implicitly checks "does any array element match"). *(Mostly correct with one self-correction and one pointed-out fix — an improvement over Session 5, where the filter-early rule wasn't applied without being asked directly.)*

---

## 3. Practical Exercise

- **Prompt**: Design 2 scenarios where plain document-level atomicity is sufficient, and 2 scenarios that genuinely need a multi-document transaction.
  **Approach / Solution**:
  - Atomicity-sufficient: (1) chat message insert — text, author, tags all in one document; (2) evaluation document — questions, types, sections all in one document.
  - Needs a transaction: (1) e-commerce — first proposed "order + line items," but line items are embedded in the order per the Week 1 schema decision (bounded, not unbounded), so that's actually single-document; corrected to order creation + inventory/stock decrement (or transportation scheduling) across separate collections. (2) Food delivery — order + driver + store documents updated together on driver assignment (correct as given).
  - Along the way, also worked through: the bank-transfer motivating scenario for why atomicity alone isn't enough, the manual-compensating-write failure mode (crash mid-recovery = silent unrecoverable loss), and distinguishing a same-document write-write conflict (caught/retried automatically) from genuine write skew (different documents, shared invariant, self-generated joint-account example).
- **Complexity**: not applicable (design/reasoning exercise, not algorithmic).

---

## Flagged for Recheck

- Write skew (different documents, shared invariant) vs. write-write conflict (same document, auto-retried) — correctly distinguished during the exercise, but garbled in the same session's teach-back minutes later. Retest cold on a fresh scenario next session before considering this resolved. See [progress.md](../../../study-plans/MongoDB/progress.md) Session 6.
- Read concern (`snapshot` vs. `local`) / write concern (`majority` vs. `w:1`) trade-offs — only taught directly this session, not yet recall-tested. Good warm-up candidate next session.
- Week 3 remaining: replication (replica sets, elections, oplog, read preferences) and sharding (shard keys, chunk distribution) — not yet started.
