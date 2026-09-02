# Session Notes: Node.js — Session 10

**Date**: 2026-09-02

---

## Topics Reviewed

- **Why a sync CPU-heavy task blocks everything else** — not a priority rule; the event loop can only check the microtask/macrotask queues once the call stack is empty. JS being single-threaded means "call stack busy" and "nothing else can run" are the same fact.
  - *Example*: a route running `crypto.pbkdf2Sync(...)` for 500ms stalls every other in-flight request for the full 500ms, even a trivial `/ping` route.
- **`worker_threads` vs. `child_process` vs. clustering** — three different mitigations for three different problems.
  - *Example*: `worker_threads` = separate thread, same OS process, own V8 heap, cheaper to spin up — for offloading CPU-heavy JS work. `child_process` = separate OS process, full isolation, higher overhead — for running non-JS code or needing crash isolation. `cluster` = multiple full Node processes sharing a port — scales throughput *across* cores, but each worker is still single-threaded internally, so a CPU-heavy task still blocks whichever cluster worker it lands on.
- **Diagnosing event-loop blocking in production** — the practical signal isn't a debugger, it's measuring event-loop *lag*.
  - *Example*:
    ```js
    import { monitorEventLoopDelay } from "node:perf_hooks";
    const monitor = monitorEventLoopDelay({ resolution: 20 });
    monitor.enable();
    setInterval(() => {
      console.log(monitor.mean / 1e6, monitor.max / 1e6); // ms
      monitor.reset();
    }, 200);
    ```
    Baseline noise was ~31ms in this environment; a blocking `pbkdf2Sync` call spiked it to 500-700ms — an order-of-magnitude difference, easy to alert on.
- **`--inspect` vs. `node --prof` vs. `--trace-warnings`** — not interchangeable.
  - *Example*: `--inspect` attaches Chrome DevTools/VS Code for a live CPU-profile flame graph (interactive, need to reproduce it live). `node --prof` + `node --prof-process` is a CLI sampling profiler (works without a live debugger attached). `--trace-warnings` is unrelated to CPU blocking — it prints a full stack trace for process *warnings* (e.g., `MaxListenersExceededWarning`), not a blocking-diagnosis tool.
- **Isolated GC pause vs. a genuinely stuck event loop** — both show up as elevated lag, but differently.
  - *Example*: a real, isolated GC pause (`global.gc()` on a small amount of garbage) measured 3.8ms directly, and barely nudged the lag reading (34-50ms, close to baseline noise) — indistinguishable from normal jitter. A genuine block (`pbkdf2Sync`) shifted both `mean` (143.6ms) and `max` (594.5ms) by an order of magnitude. Alerting on any single lag spike would false-positive constantly on normal GC noise; the real signal is spike *magnitude* relative to baseline.
- **`worker_threads` API mechanics** — `Worker` (main thread) + `workerData`/`parentPort` (worker file), wrapped in a Promise so an `async` handler can `await` it.
  - *Example*:
    ```js
    // main thread
    const worker = new Worker("./hash-worker.js", { workerData: { password, salt, iterations } });
    worker.on("message", resolve);
    worker.on("error", reject);

    // hash-worker.js
    import { parentPort, workerData } from "node:worker_threads";
    const hash = crypto.pbkdf2Sync(workerData.password, workerData.salt, workerData.iterations, 64, "sha512");
    parentPort.postMessage({ hash: hash.toString("hex") });
    ```
- **Worker-per-request cost** — each `new Worker(...)` has real startup overhead (new V8 isolate) plus structured-clone serialization cost for data in/out; spawning one per concurrent request risks oversubscribing CPU cores under load.
  - *Example*: fix scoped to per-request `Worker` creation for correctness today; a production version would use a fixed-size pool (sized to `os.cpus().length`) reusing long-lived workers instead of spawn-per-request — flagged as a follow-up, not built.
- **Unhandled rejection in an un-awaited `async` function crashes the whole process** (not just "hangs") — reconfirmed in a new context (raw `http`, no framework), same mechanism as Session 6's Express demo: calling an async function never throws synchronously, so a surrounding `try`/`catch` (or, here, no `.catch()` at all) can't catch its rejection.
  - *Example*: `createServer((req, res) => { if (req.url === "/hash") return handleHash(res).catch(err => { ... }); ... })` — the `.catch()` is required because nothing else is awaiting `handleHash`'s returned promise.

---

## Flagged for Recheck
*(Carried over from progress.md's "To revisit" section — link back with [progress.md](../../../study-plans/Node.js/progress.md))*

- Async-error-crash consequence generalization — Session 6 marked this resolved for Express; today it needed one guided nudge in a new context (raw `http`). Worth a fresh, different-again scenario to confirm it's truly generalized, not tied to the Express framing.
- `worker_threads` API mechanics (`Worker`/`workerData`/`parentPort`) — taught directly today with no prior exposure; a from-scratch build (not reviewing today's code) would be the real retention test.
