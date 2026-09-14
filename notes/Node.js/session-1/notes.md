# Session Notes: Node.js — Session 1

**Date**: 2026-08-24

---

## 1. Concepts Reviewed

- **Microtask vs. macrotask ordering** — `Promise.resolve().then()` (microtask) always runs before `setTimeout(fn, 0)` (macrotask), even with a 0ms delay.
  - *Example*: `console.log('A'); setTimeout(() => console.log('B'), 0); Promise.resolve().then(() => console.log('C')); console.log('D');` → `A, D, C, B`
- **Closures** — each call to a factory function creates an independent lexical environment; variables aren't shared across separate invocations.
  - *Example*: `function counter(){ let n=0; return () => ++n; } const a=counter(), b=counter(); a(); a(); b();` → `a` is at 2, `b` is at 1 — separate closures.
- **Event loop phases** — timers → pending callbacks → poll → check → close, one full cycle.
  - *(no example — structural/procedural model)*
- **`process.nextTick()` vs. Promise microtask queue** — two separate queues; the entire microtask (Promise) queue is drained to exhaustion — including newly-chained microtasks — before Node rechecks `nextTick`, and `nextTick` itself has priority at that boundary.
  - *Example*: `Promise.resolve().then(() => { console.log('promise'); process.nextTick(() => console.log('nextTick inside')); }); process.nextTick(() => console.log('nextTick'));` → `nextTick, promise, nextTick inside`
- **Callback-hell → `async`/`await` refactor** — an outer function must `return` its promise chain, or callers awaiting it get `undefined` immediately instead of the real result.
  - *Example*: `function bad(){ doAsync().then(r => r); }` (missing `return`) vs. `function good(){ return doAsync().then(r => r); }`
- **`try`/`catch` only catches synchronous throws** — a non-`await`ed `.then()` chain's rejection needs its own `.catch()`.
  - *Example*: `try { somePromise.then(...) } catch(e) {}` never catches a rejection — use `somePromise.then(...).catch(e => ...)` or `await` inside the `try`.
- **`Promise.all` vs. `allSettled` vs. `race`** — `all` is fail-fast/all-or-nothing (rejects on the first failure); `allSettled` always waits for every promise and returns per-item outcome objects; `race` resolves/rejects with whichever settles first.
  - *Example*: `Promise.allSettled([ok(), fails()])` → `[{status:'fulfilled', value:...}, {status:'rejected', reason:...}]`, nothing thrown.
- **Busy-wait/deadlock bug in concurrency limiting** — a synchronous polling `while` loop never yields, so the call stack is never empty, so the `.then()` callback that would free a slot never runs → permanent hang.
  - *Example*: `while (running >= limit) {}` (bad, hangs forever) vs. a worker-pool pattern with `limit` persistent `async` workers each looping on `await`.

---

## 2. Warm-Up: Questions & Answers

*(No warm-up — first session in this plan.)*

---

## 3. Practical Exercise

- **Prompt**: Two hands-on exercises this session. (1) Given a callback-pyramid function with an unchecked `err` in nested callbacks, and a broken Promise-chain version (missing `return`, no `.catch()`), diagnose the bugs and refactor to `async`/`await`. (2) Build `runWithLimit(tasks, limit)`, a concurrency limiter that runs at most `limit` async tasks at once.
- **Approach / Solution**:
  - Refactor: correctly diagnosed the unchecked-`err` crash risk and the unhandled-rejection risk unprompted; needed two guided questions to isolate the missing `return` on the *outer* function (initially thought the bug was scoped to the inner `.then`). Wrote a clean `async`/`await` refactor (explicit `return`, defensive checks converted to thrown errors, no internal `try`/`catch` needed since an `async` function's returned promise automatically propagates a rejection).
  - `runWithLimit`: first attempt batched tasks into groups of `limit` using `allSettled` per batch — functionally reasonable but inefficient (a finished task in a batch doesn't free its slot until the whole batch completes). Second attempt used a synchronous `while` loop polling a `running` counter — a genuine busy-wait/deadlock: the loop never yields, so the call stack is never empty, so the `.then()` that decrements `running` never gets to run. Landed on the correct pattern only after a full explanation of what `await` actually does (pauses and empties the stack frame, vs. blocking) plus a millisecond-by-millisecond trace of the correct worker-pool pattern: a shared `nextIndex` cursor with `limit` persistent async workers, each looping with an internal `await`.
- **Complexity**: not explicitly analyzed this session.

---

## Flagged for Recheck
[progress.md](../../../study-plans/Node.js/progress.md)

- `try`/`catch` mixed with a non-awaited `.then()` chain — resolved via one guided question this session; confirm cold retention next time.
- Busy-wait/deadlock concurrency bug and the worker-pool fix — required a full explanation + trace, the most guided correction of the session.
- `Promise.all`/`allSettled` swap — resolved cleanly on first recheck, lower priority.
