# Session Notes: Node.js — Session 8

**Date**: 2026-08-31

---

## Topics Reviewed

- **Dimensional analysis on rate/time conversions (confirmed generalized)** — dividing an amount by a rate cancels the matching unit, leaving the other unit in the result; the fix for last session's `Retry-After` mixup ("invert the rate") is really just this.
  - *Example*: `150 MB / (8 MB/sec)` — the `MB`s cancel, leaving `18.75 sec`.
- **Timestamp-reset starvation mechanism (sharpened)** — resetting an "anchor" timestamp on every call (not just successful ones) discards already-accumulated elapsed time before it can cross a threshold, even though no state (like token count) visibly changed.
  - *Example*: a rate limiter that resets `lastRefillTimestamp` on rejected calls too — a client polling every 100ms never accumulates the 2 seconds needed for a refill, because the anchor keeps restarting.
- **Debounce pattern — leading vs. trailing edge** — the single most important ambiguity in a "debounce" spec: does the callback fire at the *start* of a burst of calls, or only once activity quiets down (*end*)?
  - *Example*: search-as-you-type is trailing-edge — fire only after the user stops typing for `delayMs`.
- **`setTimeout` + `clearTimeout` as the debounce mechanism** — clearing the pending timer on every new call means only the last-scheduled timer ever survives to fire, which is exactly "reset the clock on activity."
- **Closures for cross-call state** — the returned debounced function needs to remember the *previous* timer's ID between separate invocations; a variable declared in the outer function's scope (captured by closure) is what makes that possible — declaring it inside the returned function loses it every call.
  - *Example*:
    ```js
    function debounce(fn, delayMs) {
      let timer; // lives here, not inside the returned function
      return function (...args) {
        clearTimeout(timer);
        timer = setTimeout(() => fn(...args), delayMs);
      };
    }
    ```
- **Clear-before-reschedule ordering bug** — assigning the new `setTimeout` result to the timer variable *before* calling `clearTimeout` on it self-cancels the timer you just set. Must clear first, then reassign.
- **`clearTimeout(undefined)` is a safe no-op** — a single, isolated call to a debounced function still works correctly, since there's no prior timer to worry about clearing.
- **`setTimeout`'s delay is a floor, not a guarantee** — actual fire time can run later than requested depending on what else is on the event loop; not a bug, just a real-world imprecision to expect when live-testing timing-sensitive code.

---

## Flagged for Recheck
*(Carried over from progress.md's "To revisit" section, if any — link back with [progress.md](../../../study-plans/Node.js/progress.md))*

- Timestamp-reset starvation mechanism — recall and fix are solid, but the *causal explanation* needed one guided sharpening this session. Worth a plain "explain why" check next time, without walking through the trace.
