# Session Notes: Node.js — Session 9

**Date**: 2026-08-31

---

## Topics Reviewed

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

## Flagged for Recheck
*(Carried over from progress.md's "To revisit" section, if any — link back with [progress.md](../../../study-plans/Node.js/progress.md))*

- `worker_threads` vs. `child_process` vs. clustering memory model — recheck with a fresh scenario once Week 4 covers this formally, to confirm the correction stuck.
