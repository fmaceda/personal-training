# Session Notes: Node.js — Session 11

**Date**: 2026-09-02

---

## 1. Concepts Reviewed

- **The reachability model for memory leaks** — a GC only reclaims what's unreachable from a root; a "leak" is really unintended reachability, not memory escaping GC's notice. See [[garbage-collection-reachability]].
  - *Example*: a long-lived container (singleton, cache, event bus) holds a reference to something that should have a shorter lifetime — everything reachable through that container survives indefinitely.
- **`EventEmitter` listener leaks, precisely** — it's not "the listener holds itself alive"; the `EventEmitter` *instance* maintains an internal registry of every listener per event name.
  - *Example*: as long as a long-lived event bus is reachable, every listener ever `.on()`'d onto it — and anything each listener's closure captured — stays reachable too, even after the code that registered it has long finished running.
- **Closures can leak by capturing more than they need** — a closure keeps its whole enclosing scope reachable, not just the variables it uses.
  - *Example*: a long-lived singleton stores a closure that captured a large object "just in case" — that object can never be collected while the closure (and its container) stays reachable, even if the closure's real work finished long ago.
- **Unbounded caches leak the same way** — a cache with no eviction policy retains every entry ever inserted, forever, as long as the cache itself is reachable.
  - *Example*: Week 3's `LRUCache` (fixed `capacity`, evicts the oldest entry) vs. a plain `Map` used as a cache with no eviction — same data structure, but only one of them bounds its own growth.
- **Live-measured the difference** (`sandbox/Node.js/week-4/memory-leak-demo/demo.js`, reusing Week 3's own `LRUCache`): 200,000 unique cache entries.
  - *Example*: unbounded `Map` → heap grew from 3.78MB to **81.08MB** (+77MB). Same 200,000 entries through the capacity-1000 `LRUCache` → heap stayed at 3.97MB, indistinguishable from baseline.
- **A "no visible difference" result can mean the effect is too small to measure, not that it doesn't exist** — a genuine gap surfaced today, not just recall.
  - *Example*: after clearing the unbounded cache (0 live entries) and after filling the LRU cache (1000 live entries) both read 3.97MB — not because the LRU entries were collected (they're still fully reachable), but because ~0.2-0.3MB of live entries is too small to register against a ~4MB baseline at 2-decimal precision. The forced `gc()` in the measurement helper was identical in every reading, so it couldn't be the explanation for two readings differing from the other two — the real cause was measurement scale/granularity.

---

## 2. Warm-Up: Questions & Answers

- **Q**: Fresh, non-HTTP scenario — a `setInterval` calls an un-awaited async `runNightlyJob()` that throws. What happens?
  **A**: The process crashes — same unhandled-rejection mechanism as the Express and raw-`http` cases, now shown to generalize away from web frameworks entirely. *(nailed cold, fully unprompted — resolves the generalization flag from Session 10)*
- **Q**: Recall — what's the real-world constraint on spawning a `worker_threads` `Worker` per request under concurrent load?
  **A**: CPU-core oversubscription — each worker has real startup overhead, and spawning one per concurrent request risks oversubscribing available cores; the standard fix is a fixed-size worker pool sized to `os.cpus().length`. *(nailed cold, no hints)*

---

## 3. Practical Exercise

- **Prompt**: Identify sources of memory leaks in Node.js despite a running garbage collector, and empirically demonstrate the difference between a bounded and unbounded cache.
- **Approach / Solution**: Derived the core reachability model unprompted (a leak is unintended reachability, not memory escaping GC's notice). Connected three leak sources to prior work via that model: `EventEmitter` listeners (the emitter's internal per-event listener registry keeps every registered listener — and its closure's captures — reachable as long as the emitter itself is reachable, sharpened from an initial imprecise "the listener holds itself" answer); closures capturing more than they need (a long-lived singleton storing a closure that captured a large object, generalized correctly on first attempt); and unbounded caches (tied directly to Week 3's own `LRUCache` — a cache with no eviction retains every entry ever inserted). Built a live demo (`sandbox/Node.js/week-4/memory-leak-demo/demo.js`, run with `--expose-gc`) feeding 200,000 unique entries through both an unbounded `Map` and the reused `LRUCache` (capacity 1000), forcing GC before each `process.memoryUsage()` reading. Results: baseline 3.78MB → after-unbounded-cache 81.08MB (+77MB) → after-clearing 3.97MB → after-LRU-cache 3.97MB. The predicted ordering (baseline < LRU < unbounded) was right on the big gap, but the two near-baseline middle readings came out identical rather than ordered as predicted; an initial wrong explanation (blaming the forced `gc()`, which was identical across all four readings) was corrected to the real cause — ~0.2-0.3MB of live LRU entries is too small to register at 2-decimal precision against a ~4MB baseline (a measurement-scale/granularity limit, not evidence the entries were collected).
- **Complexity**: not applicable (empirical memory measurement, not a Big-O analysis).

---

## Flagged for Recheck
*(Carried over from progress.md's "To revisit" section — link back with [progress.md](../../../study-plans/Node.js/progress.md))*

- Nothing carried over as a recurring gap from this session — the one incorrect reflection (blaming GC-forcing instead of measurement scale) resolved in the same exchange via direct explanation.
- (From Session 10, now resolved) Async-error-crash consequence generalized cleanly to a fresh non-HTTP scenario today, fully unprompted — no longer flagged.
