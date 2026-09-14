# Session Notes: Node.js — Session 2

**Date**: 2026-08-24

---

## 1. Concepts Reviewed

- **`nextTick`/microtask-drain retention check** — reconfirmed on fresh scenarios: `try`/`catch` around a non-awaited `.then()` never catches, and a busy-wait polling loop genuinely deadlocks (no hints needed either time).
  - *(no example — recheck of Session 1 items, see that session's notes)*
- **Event-loop phase order (`setImmediate` vs. `setTimeout(fn, 0)`)** — at the top level of a script, the ordering is a genuine **timing race** (depends on whether the ~1ms clamp has elapsed), not a fixed phase-order fact.
  - *Example*: `setTimeout(() => console.log('timeout'), 0); setImmediate(() => console.log('immediate'));` at top level → order is non-deterministic across runs.
- **Same race resolved inside I/O callbacks** — scheduled inside a poll-phase (I/O) callback, `setImmediate` always fires before `setTimeout(fn, 0)`, deterministically (poll → check → close → back to timers).
  - *Example*: `fs.readFile(__filename, () => { setTimeout(() => console.log('timeout'), 0); setImmediate(() => console.log('immediate')); });` → `immediate, timeout`, every time.
- **`async function` bodies run synchronously up to the first `await`** — code before the first `await` executes in the same synchronous tick as the caller.
  - *Example*: `async function foo(){ console.log('B'); await null; console.log('after'); } console.log('A'); foo(); console.log('C');` → `A, B, C, after`
- **`nextTick` queue drains fully before rechecking, including newly-chained microtasks** — corrected mid-session (Claude's own error): Node doesn't recheck `nextTick` after *every* individual microtask, only at the boundary of a full microtask-queue drain.
  - *Example*: chaining `.then()` inside a `.then()` still runs to exhaustion before any pending `process.nextTick()` callback gets a turn — verified live against `node`.

---

## 2. Warm-Up: Questions & Answers

- **Q**: If you wrap a non-awaited `.then()` chain in a synchronous `try`/`catch`, will the `catch` block ever fire when the promise rejects?
  **A**: No — `try`/`catch` only guards synchronous execution; by the time the promise rejects, the `try` block has already finished. Fix: `.then().catch()`, or `await` inside the `try`. *(nailed cold, fresh scenario — confirms Session 1 retention)*
- **Q**: New scenario — a `forEach`-based queue does `while (active >= maxActive) {}` to wait for a free slot before starting a new task. Does this ever unblock?
  **A**: No — genuine deadlock. The loop never yields, so the call stack is never empty, so the `.then()` callback that decrements `active` never gets a turn to run. *(nailed cold, fresh scenario — confirms Session 1 retention, not just recall of the original example)*

---

## 3. Practical Exercise

- **Prompt**: 4 escalating async-ordering snippet-prediction exercises: (1) mixed `setTimeout`/`setImmediate`/`nextTick`/Promise at top level; (2) an `async function` with a sync prefix + `nextTick` + Promise; (3) a nested `nextTick`-inside-`.then()` with chained `.then()`s; (4) `nextTick`-inside-`nextTick` + Promise executor timing + `setTimeout` calling an `async function`.
- **Approach / Solution**: Predicted the output order for each snippet, verified against live `node` runs.
  - Snippet 1: fully correct on `nextTick`→Promise ordering; initially misstated the event-loop phase order (claimed check precedes timers), but on re-derivation correctly identified that `setImmediate` vs. `setTimeout(fn,0)` ordering at the top level is a timing race, not phase order.
  - Snippet 2: one slip — grouped `console.log('F')` with the "call stack" bucket ahead of the async function's own synchronous log; self-corrected immediately once asked to trace strict line-by-line sync order.
  - Snippet 3: the real misconception surfaced on Claude's side, not the learner's — the learner's original, unprompted answer (`1,9,7,4,8,6,5,2,3`) was correct all along; Claude had incorrectly stated a "recheck nextTick after every microtask" rule, corrected after live `node` verification.
  - Snippet 4: fully correct on first attempt, correctly applying the corrected nextTick-drain rule, verified against a live `node` run with an exact match.
- **Complexity**: not applicable (ordering-prediction exercise, not an algorithmic build).

---

## Flagged for Recheck
[progress.md](../../../study-plans/Node.js/progress.md)

- Both Session 1 flagged items (try/catch-vs-.then, busy-wait deadlock) now confirmed retained — no further recheck needed.
- Week 1's official event-loop guide reading still outstanding (do before formally closing Week 1).
