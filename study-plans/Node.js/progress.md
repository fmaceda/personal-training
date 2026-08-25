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

### [2026-08-24] Session 2
**Duration**: ~45 min (same-day continuation of Session 1)

**Covered**:
- Warm-up recheck (unprompted, fresh scenarios — not repeats of Session 1's exact examples) on both items flagged for retention-check:
  - `try`/`catch` around a non-awaited `.then()` chain: correctly identified the `catch` block can never fire (try/catch only guards sync execution) and gave the right fix (`.then().catch()` or `await` inside `try`/`catch`) — no hints needed.
  - Busy-wait/deadlock concurrency bug, new scenario (`while (active >= maxActive) {}` polling loop in a `forEach`-based queue): correctly explained the loop never yields, the call stack is never empty, so the `.then()` callback that decrements `active` never runs — genuine hang. Confirms real retention, not just recall of the prior session's specific trace.
- 4 escalating async-ordering snippet-prediction exercises (bringing Week 1's total to 6 of the plan's 5–10 target):
  1. Mixed `setTimeout`/`setImmediate`/`nextTick`/Promise at top level — fully correct on `nextTick` → Promise ordering; initially misstated the event-loop phase order (claimed check precedes timers — backwards) but, when asked to re-derive it, correctly identified the real reason `setImmediate` often prints before `setTimeout(fn,0)` at the top level: a timing race on whether the ~1ms clamp has elapsed by the time the loop re-reaches the timers phase, not phase order — and correctly explained why the same race doesn't exist when both are scheduled inside an I/O (poll-phase) callback.
  2. `async function` sync-prefix + nextTick + Promise: one slip — grouped `console.log('F')` with the "call stack" bucket ahead of `foo()`'s synchronous `console.log('B')`, i.e. missed that an async function body runs synchronously up to its first `await`. Self-corrected immediately and fully once asked to trace strict line-by-line sync order.
  3. Nested `nextTick`-inside-`.then()` with chained `.then()`s: this is where a real, if brief, misconception surfaced — **on my (Claude's) side**, not the learner's. I incorrectly told the learner Node checks the `nextTick` queue after *every individual* microtask; empirically verified against a live `node` run that this is wrong — Node drains the *entire* microtask queue to exhaustion (including newly-chained microtasks added mid-drain) before rechecking `nextTick`, only alternating at the boundary between full drains. The learner's original, unprompted answer (`1,9,7,4,8,6,5,2,3`) was correct all along; I introduced the error via a wrong stated rule and corrected it after empirical verification. Logged here so neither of us re-internalizes the wrong version.
  4. `nextTick`-inside-`nextTick` + Promise executor timing + `setTimeout` calling an `async function`: fully correct on first attempt, including correctly applying the *corrected* nextTick-queue-drains-fully-including-newly-added rule from snippet 3 (`nextTick 1` → `nextTick 2` both before `promise then`) — verified against a live `node` run, exact match.

**Problems solved**:
| Problem | Difficulty | Result | Notes |
|---|---|---|---|
| Unprompted recheck: `try`/`catch` vs. non-awaited `.then()` (new scenario) | Easy/Med | ✅ no hints | Confirms retention from Session 1 |
| Unprompted recheck: busy-wait/deadlock concurrency bug (new scenario) | Hard | ✅ no hints | Confirms retention from Session 1 — the harder of the two flagged items, held up under a genuinely different scenario |
| 4 async-ordering snippet predictions (escalating difficulty) | Med → Hard | ✅ (2 minor self-corrected slips, 1 correction was on Claude's side) | See notes above per snippet |

**Self-rating** (1–5): 5

**Key takeaway**: The precise granularity of Node's tick/microtask interleaving — `process.nextTick()` gets priority only at the *boundary* between full microtask-queue drains, not preemptively between individual microtasks; a `nextTick` scheduled from inside a `.then()` callback has to wait for that entire in-progress microtask drain (including anything newly chained onto it) to finish first. Also reinforced: an `async function`'s body runs synchronously up to its first `await`, and `setImmediate` vs. `setTimeout(fn,0)` ordering at the top level of a script is a genuine timing race (non-deterministic), not a fixed phase-order fact — it's only deterministic when both are scheduled from inside an I/O (poll-phase) callback.

**To revisit**:
- Both Session 1 flagged items are now confirmed retained — no further scheduled recheck needed unless a future session surfaces a gap.
- Week 1's official event-loop guide reading is still outstanding (reading task, better done outside a chat session) — do before formally closing out Week 1.

---

## Milestone Tracker
| Milestone | Target Date | Done |
|---|---|---|
| Week 1 complete | | [x] 2026-08-24 |
| Week 2 complete | | [ ] |

---

## Quiz Results
| Date | Score | Weak areas flagged |
|---|---|---|
| 2026-08-24 | Warm-up 2/2, no hints | Event loop phases / `nextTick` vs. Promise microtask queue: no prior familiarity, explained then verified correct (1 terminology slip). `Promise.all`/`allSettled`: swapped initially, corrected cleanly on first recheck. Busy-wait/deadlock concurrency bug: required full explanation + trace — flagged for unprompted recheck next session. `try`/`catch` vs. `.then()`/`.catch()`: self-corrected via guided question — flagged for unprompted recheck next session |
| 2026-08-24 (Session 2) | Warm-up recheck 2/2 no hints; 4/4 ordering snippets correct (2 minor self-corrected slips) | Both Session-1-flagged items now confirmed retained (unprompted, fresh scenarios). New (minor): event-loop phase order momentarily misstated, self-corrected via guided question. New (minor): async-function-body-runs-sync-until-first-`await` momentarily missed, self-corrected immediately. Noted for the record, not the learner: Claude briefly mis-stated nextTick/microtask drain granularity, caught and corrected via live `node` verification before it propagated further |
