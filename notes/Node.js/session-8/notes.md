# Session Notes: Node.js — Session 8

**Date**: 2026-08-31

---

## 1. Concepts Reviewed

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

## 2. Warm-Up: Questions & Answers

- **Q**: Fresh scenario — how long does it take to transfer 150 MB at 8 MB/sec, and why does the calculation work dimensionally?
  **A**: 18.75 seconds — dividing MB by MB/sec cancels the MB units, leaving seconds. *(nailed cold, with the "why" explained unprompted — confirms Session 7's dimensional-analysis gap is resolved)*
- **Q**: Recall — why exactly does resetting the refill timestamp on every call (not just successful ones) cause starvation?
  **A**: Resetting the anchor timestamp discards already-accumulated elapsed time before it can cross the refill threshold, even though no other state (like token count) visibly changed. *(needed one guided retrace to reach the precise mechanism — initial explanation conflated "no tokens available" with the actual timestamp-reset cause)*

---

## 3. Practical Exercise

- **Prompt**: Build `debounce(fn, delayMs)` (interviewer-style spec). Full UMPIRE cycle.
- **Approach / Solution**: **Understand** — immediately identified the leading-edge vs. trailing-edge ambiguity unprompted; chose trailing-edge (callback receives the last call's args), scoped `cancel()`/`flush()` out as a stretch goal. **Match** — `setTimeout`+`clearTimeout` as the core mechanism (only the last-scheduled timer survives), closures needed to remember the timer ID across invocations. **Plan** — two design points caught via guided tracing before coding: the timer variable must live in `debounce`'s own scope, not the returned function's; and `clearTimeout` must run before reassigning the timer variable to a new `setTimeout` result (reversed order self-cancels). Also self-corrected a syntax slip (`fn.apply(this, args)` needs separate args; simplified to `fn(...args)` once realizing no `this` binding was needed). **Implement** — clean first-pass code in `sandbox/Node.js/week-3/debounce/debounce.js`, matching the plan exactly, no bugs introduced. **Review** — self-identified a missing `export default` for testability; correctly predicted which call's args survive a two-call 50ms-apart burst, but needed one guided retrace on timing (initially said 50ms, corrected to 250ms — missed that the 200ms delay counts from the *second* call's timestamp, not t=0); correctly reasoned through the single-isolated-call case (`clearTimeout(undefined)` is a safe no-op). Both confirmed via `node test.js` — burst case fired ~218ms after the reset (only `call2` logged); single call fired ~218ms after, consistent with `setTimeout`'s delay being a floor rather than an exact guarantee.
- **Complexity**: not explicitly analyzed this session.

---

## Flagged for Recheck
*(Carried over from progress.md's "To revisit" section, if any — link back with [progress.md](../../../study-plans/Node.js/progress.md))*

- Timestamp-reset starvation mechanism — recall and fix are solid, but the *causal explanation* needed one guided sharpening this session. Worth a plain "explain why" check next time, without walking through the trace.
