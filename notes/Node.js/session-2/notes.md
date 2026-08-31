# Session Notes: Node.js — Session 2

**Date**: 2026-08-24

---

## Topics Reviewed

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

## Flagged for Recheck
[progress.md](../../../study-plans/Node.js/progress.md)

- Both Session 1 flagged items (try/catch-vs-.then, busy-wait deadlock) now confirmed retained — no further recheck needed.
- Week 1's official event-loop guide reading still outstanding (do before formally closing Week 1).
