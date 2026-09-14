# Session Notes: Node.js — Session 12

**Date**: 2026-09-02

---

## 1. Concepts Reviewed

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

## 2. Warm-Up: Questions & Answers

- **Q**: Fresh scenario — an uncleared `setInterval` closes over a large object. Does that object leak?
  **A**: Yes — same reachability mechanism: as long as the interval keeps running (and is itself reachable), the closure it captured stays reachable too. *(nailed cold, no hints, unprompted application of the reachability model)*
- **Q**: Rather than inferring from a flat memory reading, how would you *prove* that cache entries are still live?
  **A**: Directly call `.get()` on the cache to check for the entries (most rigorous — sidesteps the measurement-precision problem entirely), or scale up the effect to make it measurable. *(gave a strong, multi-pronged answer — segued directly into this session's testing topic)*

---

## 3. Practical Exercise

- **Prompt**: Write a Vitest test suite for `debounce` using mocked timers, and a test suite for a new `loadTodos(filePath)` function using mocked file I/O.
- **Approach / Solution**: Chose Vitest over Jest based on the sandbox's `type: module` convention (native ESM support, avoiding Jest's extra ESM config burden). `npm install` surfaced 5 real CVEs in Vitest's transitive `vite`/`esbuild` dependencies (all in Vite's dev server, which `vitest run` never starts); reasoned through the exploitability/exposure judgment correctly before deciding, then took the fix anyway (`npm audit fix --force`, major version bump), re-verified 0 vulnerabilities. For the debounce suite (`sandbox/Node.js/week-3/debounce/`), independently proposed all 4 test-case categories (trailing-edge, last-call-wins, single-call, burst-timing) matching the planned design; used `vi.useFakeTimers()`/`vi.advanceTimersByTime()` (new API, explained directly) so the whole logical-250ms suite ran in 13ms of real time. On the burst-timing test, needed direct explanation (after two vague attempts) of why an intermediate checkpoint at t=200 — not just a final check at t=250 — is what actually catches a "wrong anchor" bug, since both correct and buggy versions have fired exactly once by the end. Empirically proved the suite worked by removing `clearTimeout(timer)` from `debounce.js` and confirming 2 of 4 tests failed exactly as predicted, then restoring and reconfirming 4/4 green. For I/O mocking, built a new `loadTodos(filePath)` function (`sandbox/Node.js/week-4/todos-repository/`) with asymmetric error handling (missing file throws as a config error; malformed JSON returns `[]` as recoverable) and correctly derived the `ENOENT` mock shape unprompted (`readFile.mockRejectedValue({ code: "ENOENT" })`, since the code only checks `err.code`, not `instanceof Error`). Built and ran a 4-test suite (valid file, missing file, malformed JSON, plus a 4th test covering the previously-untested "rethrow unexpected I/O errors" branch) — all passed on the first run.
- **Complexity**: not applicable.

---

## Flagged for Recheck
*(Carried over from progress.md's "To revisit" section — link back with [progress.md](../../../study-plans/Node.js/progress.md))*

- **Cross-session pattern** (now seen 3 times): directionally-correct-but-imprecise first-pass answers that need one guided nudge to reach the precise mechanism — Session 10 (call-stack-empty framing), Session 11 (EventEmitter's internal registry), Session 12 (why the burst-timing test needs an intermediate checkpoint). Worth watching as a general pattern, not three unrelated facts.
