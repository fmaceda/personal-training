# Event Loop Phases & Microtask/Macrotask Ordering

**Core idea**: the event loop cycles through fixed phases (timers → pending callbacks → poll → check → close, then back to timers), each holding a queue of callbacks. Between *every single callback* — not once per phase — the JS engine fully drains the microtask queues before continuing. Predicting output order for a mixed snippet means tracking two separate concerns: which macrotask phase a callback belongs to, and how the microtask queues drain relative to it.

## The two microtask queues, and how they interleave

- **`process.nextTick()`** has its own dedicated queue.
- **Promise callbacks** (`.then()`, `async`/`await` continuations) are microtasks, on a separate queue from `nextTick`.
- **Draining order**: after any callback finishes, Node drains the `nextTick` queue to exhaustion *first*, then the Promise microtask queue to exhaustion — including any new microtasks chained on mid-drain (e.g., a `.then()` inside another `.then()`'s callback still runs before the loop moves on). Only once both are fully drained does the loop proceed to the next macrotask/phase.
- **Common trap**: assuming `nextTick`/Promise microtasks interleave one-at-a-time, or assuming a queue is checked only once. Both are wrong — it's "drain fully, then check the next queue," not "alternate."

## Macrotasks: `setTimeout`/`setInterval` vs. `setImmediate`

- `setTimeout(fn, 0)` queues into the **timers** phase; `setImmediate(fn)` queues into the **check** phase.
- **At the top level of a script**: ordering between them is a genuine **timing race**, not deterministic — it depends on whether the ~1ms timer clamp has elapsed by the time the loop reaches the timers phase. Don't state it as a fixed rule.
- **Inside an I/O callback (poll phase)**: ordering *is* deterministic — the loop goes poll → check → close → back to timers, so `setImmediate` scheduled during I/O always fires before a `setTimeout(fn, 0)` scheduled at the same moment. No race here, because the phase order is fixed and poll always leads to check before it loops back to timers.

## Practical rules of thumb

1. `async function` bodies run **synchronously** up to their first `await` — don't lump the pre-`await` code in with "the async stuff," it executes as part of the initial synchronous pass.
2. All pending microtasks (both queues, fully drained) always run before the *next* macrotask — even a `setTimeout(fn, 0)` scheduled with an ostensibly-zero delay.
3. When tracing a snippet, separate "which phase/queue does this belong to" from "what's the drain order once we're in that phase" — conflating the two is the most common source of wrong predictions.

**Used by**: [Node.js plan](../../study-plans/Node.js/plan.md) (Week 1). Relevant to any Node.js interview question on async ordering, and to system-design/backend discussions of single-threaded concurrency models.
