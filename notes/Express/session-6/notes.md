# Session Notes: Express — Session 6

**Date**: 2026-09-09

---

## 1. Concepts Reviewed

- **What Node's `cluster` module solves** — a single Node process is single-threaded, so it can only use one CPU core; `cluster` forks multiple worker processes (typically one per core) that all share the same listening port, letting the app use every core on the machine.
  - *Example*: `os.cpus().length` workers forked from one primary process, all serving `app.listen(3000)`.
- **What clustering does *not* solve** — each worker is an independent OS process with its own memory; nothing is automatically shared between workers.
  - *Example*: an in-memory session store, cache, or rate-limiter counter created inside one worker is invisible to every other worker.
- **Clustering vs. horizontal scaling** — clustering only uses cores already on *one* machine; true horizontal scaling means multiple machines behind a load balancer. Clustering doesn't get you closer to that, but it *does* force an early, smaller-scale version of the same problem: shared state has to be externalized (e.g., Redis) either way.
- **Where clustering logic belongs** — in `server.js` (the file that already owns `.listen()`), never in `app.js` (which must stay a side-effect-free export for Supertest to hold a bare app).
  - *Example*:
    ```js
    if (cluster.isPrimary) {
      for (let i = 0; i < numCPUs; i++) cluster.fork();
      cluster.on("exit", () => cluster.fork()); // replace crashed workers
    } else {
      const { default: app } = await import("./app.js");
      app.listen(config.port);
    }
    ```
- **Real production gotcha: rate limiting under cluster** — `express-rate-limit`'s default store is in-memory and per-process, so a `limit: 5` config effectively becomes `limit: 5 × (number of workers)` once traffic round-robins across them, because each worker counts independently.
  - *Example*: 4 workers, limit 5 → it takes 21 requests (not 6) before any single worker sees its 6th hit and returns 429.
  - *Fix*: swap the default store for a shared external one (e.g. `rate-limit-redis`, backed by the same Redis used for sessions) so all workers read/write the same counter. Flagged as a known gap here, not implemented.
- **Windows vs. Linux cluster scheduling (`schedulingPolicy`)** — Node's `cluster` module defaults to `SCHED_RR` (primary-mediated round-robin) on every platform except Windows, which defaults to `SCHED_NONE` (OS decides, no distribution guarantee).
  - *Example*: verified live — 16 sequential requests all landed on the same worker under the Windows default; forcing `cluster.schedulingPolicy = cluster.SCHED_RR` before forking produced a clean, repeating round-robin cycle across all 8 workers.
- **Why `SCHED_RR` should be set unconditionally, not gated by OS** — Linux already defaults to `SCHED_RR`, so setting it explicitly costs nothing there and fixes the Windows dev-machine behavior — no `if (process.platform === ...)` branch needed.

---

## 2. Warm-Up: Questions & Answers

- **Q**: What's the real mechanism behind why `compression` middleware must be registered before route handlers?
  **A**: `compression` wraps `res.write`/`res.end`, so it must run before anything calls them. *(Answered correctly and precisely, unprompted — restated cleanly this time, with no recurrence of the earlier "last middleware, because of CPU" framing from Session 5.)*
- **Q**: Why did mocking `eventStore.getAll` (instead of inserting real oversized data) avoid contaminating other tests?
  **A**: Mutating the real shared singleton store risks contaminating other tests in the same file — the same shared-state risk flagged with Session 4's rate-limiter counter; mocking the method avoids touching shared state at all. *(Initial answer addressed sizing/measurement instead of contamination; landed correctly after one nudge pointing back at the Session 4 shared-store pattern.)*

---

## 3. Practical Exercise

- **Prompt**: Add Node `cluster` support so the app can use multiple CPU cores, and work through what clustering does and doesn't solve.
- **Approach / Solution**: Reasoned through, unprompted, what `cluster` solves (single-core bottleneck) and doesn't (no shared memory/state across workers), with one imprecise term ("scales vertically") self-corrected to "using cores already on the machine" after a guided question distinguishing vertical scaling from clustering. Given directly and then implemented: clustering logic belongs in `server.js`, not `app.js` (which must stay side-effect-free for Supertest); the primary process only forks and supervises, each worker independently imports `app.js` and calls `.listen()`. Wrapped `server.js` in `cluster.isPrimary`/worker branches, forking `os.cpus().length` workers with exit-triggered replacement forking; verified via `taskkill` + restart that 8 workers actually start with distinct PIDs. Correctly derived, unprompted, the exact rate-limiter-under-cluster math (limit 5, 4 workers → 21 requests needed to trip 429, not 6) before being told the general rule; the fix (external store such as `rate-limit-redis`) was discussed and flagged as a known gap, not implemented this session. A temporary `X-Worker-Pid` diagnostic header revealed all 16 sequential requests landing on the same worker — honestly flagged as unfamiliar rather than guessed, then explained: Windows defaults to `SCHED_NONE` (no distribution guarantee) unlike other platforms' `SCHED_RR` default. Verified empirically both ways by forcing `cluster.schedulingPolicy = cluster.SCHED_RR`, producing a clean round-robin cycle across all 8 workers. Reasoned (after one nudge, correcting an initial "gate it to dev/Windows only" instinct) that `SCHED_RR` should be set unconditionally, since it costs nothing on Linux (already the default there) and fixes Windows. The diagnostic header was reverted to a documented, commented-out toggle rather than deleted outright. Re-ran the full Supertest suite after all changes — 12/12 still passing, confirming `app.js`'s request-handling behavior was untouched by the `server.js`-only clustering work.
- **Complexity**: not explicitly analyzed this session.

---

## Flagged for Recheck
*(Carried over from progress.md's "To revisit" section)*

- Rate-limiter-under-cluster fix (external store via Redis) is a flagged, not-yet-built gap — revisit if/when Redis is introduced elsewhere in this plan or the MEAN stack integration weeks.
- No new recurring weak-area patterns from this session (two minor one-off nudges, each resolved immediately).

See [progress.md](../../../study-plans/Express/progress.md) for full session detail.
