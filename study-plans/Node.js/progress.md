# Progress Log: Node.js

---

## Session Log

### [2026-08-24] Session 1
**Duration**: ~1.5–2 hours (dense session, first for this plan)

**Covered**:
- Readiness check (no prior session to recall from): microtask/macrotask ordering (`setTimeout` vs. `Promise.resolve().then`) and closures (independent lexical environments across separate calls to the same factory function) — both correct, no hints, strong baseline.
- Event loop phases teach-back: no prior familiarity with the phase model (timers/pending callbacks/poll/check/close) or `process.nextTick()` vs. Promise microtask queue distinction — full explanation given, then verified via a mixed `nextTick`/Promise/`setTimeout` snippet with nested `nextTick` scheduled inside a `.then()`. Traced the full output order correctly (`start → end → nextTick 1 → promise 1 → promise 2 → nextTick inside promise → timeout`) with correct reasoning about drain-after-every-callback semantics; one terminology slip (called the nested `nextTick` "a microtask" when it's a separate queue) corrected in place.
- Callback-hell → `async`/`await` refactor: given a callback-pyramid function (unchecked `err` in nested callbacks) and a broken Promise-chain version (missing `return`, no `.catch()`), correctly diagnosed the unchecked-`err` crash risk and the unhandled-rejection risk unprompted; needed two guided questions to isolate the *missing `return` on the outer function* bug (initially thought the issue was scoped to the inner `.then`, not the outer function returning `undefined` unconditionally). Wrote a clean `async`/`await` refactor fixing all three bugs (explicit `return`, defensive empty/null checks converted to thrown errors, no internal `try`/`catch` needed) and correctly explained automatic rejection propagation through an `async function`'s returned promise.
- Follow-up misconception (self-corrected via guided question): proposed wrapping a non-`await`ed `.then()` call in a synchronous `try`/`catch` to catch its rejection — corrected to `.then().catch()` after being asked to trace whether the `try` block is still "open" by the time the promise settles.
- `Promise.all` vs. `allSettled` vs. `race`: initially swapped the two — described `all` as unaffected by one failure (that's `allSettled`'s behavior) and `allSettled` as short-circuiting (that's `all`'s behavior). Directly corrected with the precise contrast (`all` = fail-fast/all-or-nothing, `allSettled` = always waits, per-item outcome objects); resolved cleanly on the very next recheck (dashboard-with-partial-failures scenario), no further hints. `race` was correct from the start, including a valid real-world use case (duplicate calls for the same data, take whichever resolves first).
- Concurrency-limiter build (`runWithLimit(tasks, limit)`): first attempt used a **batching** approach (chunk tasks into groups of `limit`, `allSettled` per group) — functionally reasonable but inefficient (a fast task in a batch doesn't free its slot for a new task until the whole batch finishes); recognized the timing gap once walked through a concrete example. Second attempt used a synchronous `while` loop polling a `running` counter — a genuine **busy-wait/deadlock bug**: the loop never yields, so the call stack is never empty, so the `.then()` callback that would decrement `running` never gets to run, hanging the process forever once `running` hits `limit`. This didn't resolve with guided questions alone; needed a full explanation of what `await` actually does (pauses and empties the stack frame vs. blocking) plus a concrete millisecond-by-millisecond trace of the correct worker-pool pattern (shared `nextIndex` cursor, `limit` persistent async workers each looping with an internal `await`) before it landed. Final teach-back (structural walkthrough, then the specific "is the JS thread blocked during `await`?" question) was correct and precise.

**Problems solved**:
| Problem | Difficulty | Result | Notes |
|---|---|---|---|
| Event loop / `nextTick` vs. Promise microtask ordering (6-line mixed snippet) | Med | ✅ (1 terminology correction) | Correct final order and drain-after-every-callback reasoning; misnamed which queue the nested `nextTick` belongs to |
| Callback-hell + broken-Promise-chain bug diagnosis, refactored to `async`/`await` | Med | ✅ (after 2 guided questions on the missing outer `return`) | Clean final refactor; correctly explained automatic rejection propagation removes the need for internal `try`/`catch` |
| `Promise.all`/`allSettled`/`race` conceptual distinction | Easy/Med | ⚠️ (direct correction, then resolved) | `all`/`allSettled` behaviors initially swapped; corrected cleanly on first recheck with a new scenario |
| `runWithLimit(tasks, limit)` concurrency-limiter build | Hard | ⚠️ (required full explanation + concrete trace) | Batching attempt was inefficient but not wrong; polling-counter attempt was a genuine busy-wait/deadlock bug requiring direct correction, not just a nudge |

**Self-rating** (1–5): 5

**Key takeaway**: The event loop's "drain after every callback, not once per phase" model, and — the big one — `await` doesn't block, it *pauses and empties the stack frame*, which is precisely why a synchronous polling loop can never work as a substitute (nothing ever yields, so pending microtasks never get a turn to run). Also locked in: `Promise.all` is fail-fast/all-or-nothing while `allSettled` always waits and reports per-item outcomes; and `try`/`catch` only catches synchronous throws — a `.then()`-based call needs its own `.catch()`, not an enclosing `try`/`catch`.

**To revisit** (flag for **unprompted** recheck next session, not just "understood in the moment"):
- Mixing `try`/`catch` with a non-`await`ed `.then()` chain (resolved via one guided question this session — confirm it's retained cold).
- The busy-wait/deadlock concurrency bug and the worker-pool fix (this took a full explanation + trace, the most guided correction of the session — worth a fresh, different scenario next time to confirm real retention, not just recall of this specific trace).
- `Promise.all`/`allSettled` swap: resolved cleanly on first recheck — lower priority for a repeat check than the two above, but worth a quick unprompted confirmation if time allows.

Week 1 still has open tasks: read the official event-loop guide directly (session covered the model via explanation, not the source doc), and get more reps on tricky async-ordering snippet prediction (plan calls for 5–10; only 2 done in-session so far).

---

## Milestone Tracker
| Milestone | Target Date | Done |
|---|---|---|
| Week 1 complete | | [ ] |
| Week 2 complete | | [ ] |

---

## Quiz Results
| Date | Score | Weak areas flagged |
|---|---|---|
| 2026-08-24 | Warm-up 2/2, no hints | Event loop phases / `nextTick` vs. Promise microtask queue: no prior familiarity, explained then verified correct (1 terminology slip). `Promise.all`/`allSettled`: swapped initially, corrected cleanly on first recheck. Busy-wait/deadlock concurrency bug: required full explanation + trace — flagged for unprompted recheck next session. `try`/`catch` vs. `.then()`/`.catch()`: self-corrected via guided question — flagged for unprompted recheck next session |
