# Session Notes: Node.js — Session 12

**Date**: 2026-09-02

---

## Topics Reviewed

- **Fake timers for testing time-dependent code** — `vi.useFakeTimers()` swaps out real `setTimeout`/`setInterval` for a controllable clock; `vi.advanceTimersByTime(ms)` synchronously fast-forwards it, firing due callbacks with no real waiting.
  - *Example*:
    ```js
    beforeEach(() => vi.useFakeTimers());
    afterEach(() => vi.useRealTimers());

    it("fires after delayMs", () => {
      const fn = vi.fn();
      const debounced = debounce(fn, 200);
      debounced("a");
      vi.advanceTimersByTime(200);
      expect(fn).toHaveBeenCalledWith("a");
    });
    ```
- **A single end-state assertion can miss a timing regression** — checking "was `fn` called once by the end" doesn't prove it fired *at the right moment*.
  - *Example*: a debounce bug that forgets to reset the timer would still show exactly 1 call by t=250 (same total elapsed time), just fired 50ms too early at t=200. An intermediate checkpoint (`advanceTimersByTime(150)` → assert `not.toHaveBeenCalled()`, *then* the remaining `advanceTimersByTime(50)`) is what actually catches it.
- **Proving a regression test works: break the code on purpose** — don't just trust that tests "would" catch a bug; reintroduce it and watch them fail.
  - *Example*: removed `clearTimeout(timer)` from `debounce.js` → 2 of 4 tests failed exactly as predicted (double-firing, early-firing) — then restored and reconfirmed green.
- **Mocking a built-in module for I/O tests** — `vi.mock("node:fs/promises")` replaces the whole module with auto-mocked functions; import the same function in the test file and configure it per test.
  - *Example*:
    ```js
    vi.mock("node:fs/promises");
    import { readFile } from "node:fs/promises";

    readFile.mockResolvedValue(JSON.stringify([{ id: 1 }])); // success case
    readFile.mockRejectedValue({ code: "ENOENT" });          // error case
    ```
- **A mocked rejection only needs to satisfy what the code actually checks** — `readFile.mockRejectedValue({ code: "ENOENT" })` is a plain object, not a real `Error`, but it works because the code only reads `err.code`, never checks `instanceof Error`.
- **Vulnerability triage: assess exposure before patching reflexively** — a real, moderate/high/critical CVE isn't automatically a "must fix now" if the vulnerable code path is never exercised.
  - *Example*: `npm install`-ed Vitest pulled in CVEs that were all specifically in Vite's *dev server* (path traversal, hash disclosure) — but `vitest run` never starts that dev server. Still chose to take the fix (`npm audit fix --force`, major version bump) since it was available and low-cost here; the reasoning process (check exposure, then decide) matters more than which choice was made.

---

## Flagged for Recheck
*(Carried over from progress.md's "To revisit" section — link back with [progress.md](../../../study-plans/Node.js/progress.md))*

- **Cross-session pattern** (now seen 3 times): directionally-correct-but-imprecise first-pass answers that need one guided nudge to reach the precise mechanism — Session 10 (call-stack-empty framing), Session 11 (EventEmitter's internal registry), Session 12 (why the burst-timing test needs an intermediate checkpoint). Worth watching as a general pattern, not three unrelated facts.
