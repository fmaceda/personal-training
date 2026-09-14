# Session Notes: Node.js — Session 9

**Date**: 2026-08-31

---

## 1. Concepts Reviewed

- **Eviction policy landscape (cache design)** — "evict something" is ambiguous; the standard named policies differ in what "oldest" means.
  - *Example*: FIFO = oldest by insertion time; **LRU** = oldest by last access time (re-accessing "refreshes" an item); LFU = fewest total accesses; Random = cheap O(1) fallback (e.g., Redis's `allkeys-random`). LRU is the default assumption for "cache with eviction" in interviews.
- **Why a plain `Map`/object alone isn't enough for O(1) LRU** — it gives O(1) key lookup, but not O(1) "find the least recently used entry."
  - *Example failed approach*: storing a `retrievalTimestamp` per record — finding the minimum still requires scanning every record, O(N).
- **The `Map` insertion-order trick for O(1) LRU** — a JS `Map` iterates in insertion order, and re-inserting an existing key (`delete` + `set`) moves it to the end of that order.
  - *Example*:
    ```js
    // bump to most-recently-used:
    this.cache.delete(key);
    this.cache.set(key, value);
    // find least-recently-used, O(1):
    const oldestKey = this.cache.keys().next().value;
    ```
- **LRU `get()` edge case: miss must be a no-op** — don't attempt to delete/reinsert a key that was never there; there's nothing to reinsert.
- **LRU `put()` edge case: check existence before capacity** — updating an existing key's value should never trigger an eviction, even if checked at a moment the cache happens to be "full" (e.g., capacity 1, updating the cache's only key).
- **Match the exact method names from the spec** — implemented `set` where the spec said `put`; not a logic bug, but a real interview risk (an auto-grader or interviewer calling `.put()` would get a `TypeError`).
- **Complexity of the `Map`-based LRU cache** — `get`/`put` are O(1) each (constant number of O(1) Map operations); space is O(capacity).
- **`worker_threads` do NOT share memory by default** — corrected misconception from the rapid-fire drill.
  - *Example*: cross-thread data is passed via message passing (structurally cloned/copied) unless both sides explicitly use a `SharedArrayBuffer`. The efficiency win over `child_process` is lower overhead (same process, no new OS process/Node runtime spun up), not shared memory.
- **`child_process` vs. `worker_threads` decision rule** — `child_process` for running something that isn't JS at all, or needs full OS-level process isolation (e.g., shelling out to `ffmpeg`); `worker_threads` for offloading CPU-heavy JS computation within the same app.
- **Raw `http` vs. framework decision rule** — one route that will never grow → raw `http` (a framework's routing/middleware machinery is dead weight); many routes + auth + validation → a framework (reimplementing that on raw `http` just rebuilds the framework badly).
- **Sync vs. async `fs` decision rule** — sync is fine (even preferable) for a one-time startup read before anything else is listening (nothing else is being starved, and you want to fail fast); async is required once the server is already serving concurrent requests, since a sync read would freeze the event loop for everyone.

---

## 2. Warm-Up: Questions & Answers

- **Q**: Why must debounce's timer variable live in the outer `debounce` function's scope rather than inside the returned function?
  **A**: Closures — it needs to persist across separate calls to the returned function, which a variable re-declared inside that function wouldn't do. *(nailed cold, no hints)*
- **Q**: What breaks if you assign `setTimeout`'s result to the timer variable before calling `clearTimeout` on it?
  **A**: The timer you just set gets immediately self-cancelled. *(nailed cold, no hints)*

---

## 3. Practical Exercise

- **Prompt**: Build an in-memory cache with eviction, fixed capacity (interviewer-style spec). Full UMPIRE cycle, plus a 6-question rapid-fire drill afterward.
- **Approach / Solution**: **Understand** — immediately identified "what gets evicted" as the core ambiguity, then pushed to distinguish FIFO (oldest by insertion) from LRU (oldest by last access); the broader eviction-policy landscape (LRU/LFU/FIFO/random) was a genuine gap, explained directly, converged correctly on LRU as the interview-standard default. **Match** — self-diagnosed that a `retrievalTimestamp`-per-record approach would still need an O(N) scan to find the minimum, and landed (once shown) on the real mechanism: a `Map`'s insertion order plus re-inserting an existing key to bump it to the end, giving O(1) access to both MRU and LRU. **Plan** — two edge cases caught via guided tracing pre-code: `get()` on a miss must not attempt to delete/reinsert, and `put()` must check key-existence before checking capacity. **Implement** — clean first-pass code in `sandbox/Node.js/week-3/lru-cache/lru-cache.js`; one naming slip (`set` instead of the spec's `put`) self-fixed. **Review** — predicted the full classic 7-step LRU trace (evictions, hits, misses, recency reordering) correctly before running it, confirmed live; also correctly predicted the update-existing-key edge case at `capacity = 1`. No bugs surfaced in this build at all — the cleanest of the three Week 3 timed builds. **Evaluate** — derived complexity unprompted (below); named `capacity = 0` as a deliberately out-of-scope edge case (silently allows one item in). Then a 6-question rapid-fire drill (raw `http` vs. framework, sync vs. async `fs`, `worker_threads` vs. `child_process`) scored 5/6 — one genuine misconception corrected: `worker_threads` do not share memory by default.
- **Complexity**: `get`/`put` are O(1) time (constant number of O(1) `Map` operations each); space is O(capacity).

---

## Flagged for Recheck
*(Carried over from progress.md's "To revisit" section, if any — link back with [progress.md](../../../study-plans/Node.js/progress.md))*

- `worker_threads` vs. `child_process` vs. clustering memory model — recheck with a fresh scenario once Week 4 covers this formally, to confirm the correction stuck.
