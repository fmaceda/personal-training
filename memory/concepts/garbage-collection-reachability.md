# Garbage Collection & Reachability (Memory Leaks in GC'd Languages)

**Core idea**: a garbage collector only reclaims objects that are *unreachable* from a root (the global object, active call stacks/local variables, etc.). A "memory leak" in a garbage-collected language (JavaScript, Java, Python, Go, ...) isn't memory escaping the GC's notice — it's an object that's still reachable when it shouldn't be. The GC is doing its job correctly; the bug is that something is unintentionally holding a reference alive.

**The general shape of the bug**: a long-lived container (something that outlives a single request/operation — a singleton, a module-level variable, an event bus, a cache) holds a reference to something that should have a shorter lifetime. As long as the container is reachable, everything it references is too — including whatever *those* objects reference (e.g., variables captured by a closure).

## Common concrete sources (illustrated in Node.js, but the pattern generalizes)

1. **Unbounded event-listener registration** — an `EventEmitter` (or any pub/sub bus) keeps an internal registry of every listener ever registered per event. If listeners are added repeatedly without ever being removed (e.g., `.on()` called inside a loop or on every request instead of once at startup), the registry — and everything each listener's closure captured — grows forever as long as the emitter itself is reachable.
2. **Closures capturing more than they need** — a closure keeps its entire enclosing scope reachable, not just the variables it actually uses. If a long-lived object stores a closure that captured a large, no-longer-needed object "just in case," that object can never be collected while the closure (and the object holding it) is reachable.
3. **Unbounded caches** — a cache with no eviction policy (a plain `Map`/dict/object that only ever grows) retains every entry ever inserted for as long as the cache itself is reachable. The fix isn't "the GC should be smarter" — it's bounding the container itself (e.g., LRU eviction) so old entries actually become unreachable.

## The diagnostic instinct

When memory usage grows monotonically over time in a long-running process (a server, not a short script), ask: **what long-lived object is holding a reference it shouldn't be?** The fix is almost always to either (a) explicitly remove the reference when it's no longer needed (unregister a listener, evict a cache entry), or (b) avoid capturing more than necessary in the first place.

**A related empirical-methodology lesson**: when comparing two conditions for a memory effect, a "no visible difference" result can mean the effect doesn't exist, *or* it can mean the effect is real but too small relative to your baseline/measurement resolution to show up — don't conflate "not detected" with "not present" (e.g., 1000 small cache entries can be invisible against a several-MB baseline at 2-decimal precision, even though those entries are still fully reachable and were never collected).

**Used by**: [Node.js plan](../../study-plans/Node.js/plan.md) (Week 4 — ties back to the Week 2 `EventEmitter` leak-and-fix exercise and the Week 3 `LRUCache` build). Likely relevant to system-design memory/caching discussions and any GC'd-language interview question about leaks.
