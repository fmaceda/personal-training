# Study Plan: Node.js

**Created**: 2026-08-13<br>
**Target completion**: 2026-09-10<br>
**Current level** (1–5): ?<br>
**Hours/week available**: 8-12 (set 2026-08-21)<br>
**Target role/company**: ? (general SWE interviews with a backend/Node.js component)

**Note**: This plan overlaps in time with the active [React plan](../React/plan.md) (2026-08-13 → 2026-09-10). Running both concurrently is fine — they share JS-language fundamentals (closures, `this`, the event loop) — but be realistic about weekly hours split across both.

---

## Goals & Success Criteria
By the end of this plan, I will be able to:
- [ ] Explain the event loop in detail — phases (timers, pending callbacks, poll, check, close), call stack, `libuv`, blocking vs. non-blocking I/O, and the microtask/macrotask ordering (`process.nextTick` vs. Promises vs. `setImmediate`/`setTimeout`) — and predict console-output ordering for tricky snippets
- [ ] Write clean async code with `async`/`await`, correctly handle errors (including unhandled rejections), and control concurrency (`Promise.all`/`allSettled`/`race`, limiting parallelism with a semaphore/queue pattern)
- [ ] Explain CommonJS vs. ES Modules semantics (`require` vs. `import`, interop pitfalls), key `package.json` fields, and semantic versioning
- [ ] Use core APIs correctly: `fs` (sync/async/promises), `path`, `http`/`https`, `events` (`EventEmitter`), `buffer`, and — most importantly — `streams` (readable/writable/duplex/transform) including backpressure
- [ ] Build a small REST API from scratch, both with the raw `http` module and with a framework (Express or Fastify), including middleware, error-handling middleware, and request validation
- [ ] Identify and fix things that block the event loop (CPU-heavy sync work, large sync loops), and explain when/how to reach for `worker_threads`, `child_process`, or clustering
- [ ] Recognize and explain common memory-leak sources in Node (unbounded `EventEmitter` listeners, closures holding references, growing caches) and basic profiling/debugging approaches (`--inspect`, `node --trace-warnings`, heap snapshots)
- [ ] Build a small utility live under time pressure (e.g., rate limiter, debounced file watcher, `EventEmitter`-based pub/sub, stream-based file processor) and reason about edge cases and failure modes out loud
- [ ] Write meaningful unit/integration tests (Jest or Vitest), including mocking timers and I/O
- [ ] Speak to security basics: input validation, avoiding `eval`/unsafe deserialization, dependency-vulnerability awareness, and safe environment-variable/secrets handling

**Definition of "ready"**: I can build a small Node.js server or utility from a verbal spec within ~25-30 minutes with clean, correct code, explain the async/event-loop behavior of my own code line-by-line if asked, correctly reason about complexity and failure modes, and write at least one meaningful test for it — all without hints.

---

## Prerequisite Concepts
Check `memory/index.md` — these should be understood before starting:
- [ ] [Problem-Solving Framework](../../memory/concepts/problem-solving-framework.md) — useful for structuring the live-coding portions (clarify requirements → plan API/data flow → implement → test edge cases)
- [ ] [Complexity Analysis](../../memory/concepts/complexity-analysis.md) — still applies to algorithmic sub-problems (stream processing, rate-limiting algorithms, in-memory cache eviction)
- [ ] Solid JavaScript fundamentals (closures, `this`, async/event loop, array methods) — no dedicated memory file yet; same gap flagged in the [React plan](../React/plan.md). If shaky, do a short refresher before Week 1 — the event-loop mental model here is the server-side application of the same underlying concept.
- [ ] (Loosely relevant, Week 3+) [System Design Checklist](../../memory/patterns/system-design-checklist.md) — for the backend-architecture overlap (API design, scaling, caching) called out in `topics/Node.js/README.md`

**Gap note**: There is no Node.js-specific entry in `memory/` yet. As reusable concepts surface during this plan (e.g., "event loop phases & microtask/macrotask ordering", "stream backpressure", "EventEmitter memory-leak pattern"), add them to `memory/concepts/` or `memory/patterns/` and register them in `memory/index.md` so future plans (e.g., system-design backend questions) can reference them instead of re-deriving them.

---

## Resources
| Resource | Type | Priority |
|---|---|---|
| [Node.js official docs](https://nodejs.org/en/docs) | Website | High |
| [Node.js Event Loop, Timers, and `process.nextTick()` — official guide](https://nodejs.org/en/learn/asynchronous-work/event-loop-timers-and-nexttick) | Website | High |
| [Node.js Design Patterns (Casciaro & Mammino)](https://www.nodejsdesignpatterns.com/) | Book | High |
| [Node.js streams — official docs + "Stream Handbook"](https://nodejs.org/api/stream.html) | Website | High |
| [Express docs](https://expressjs.com/) | Website | High |
| [Fastify docs](https://fastify.dev/docs/latest/) | Website | Medium |
| [Jest docs](https://jestjs.io/docs/getting-started) or [Vitest docs](https://vitest.dev/) | Website | High |
| [Node.js `worker_threads` and `child_process` docs](https://nodejs.org/api/worker_threads.html) | Website | Medium |
| [Latency numbers / Node.js clustering guide](https://nodejs.org/api/cluster.html) | Website | Medium |
| GreatFrontEnd / BigFrontEnd-style backend or Node-specific interview question banks | Problem set | Medium |
| [OWASP Node.js Security Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Nodejs_Security_Cheat_Sheet.html) | Website | Medium |

---

## Week-by-Week Plan

### Week 1: Runtime Fundamentals & Async Patterns
**Goal**: Deep, articulate grasp of the event loop, the call stack, and how async code actually executes — plus fluency with modern async patterns and their pitfalls.
**Tasks**:
- [x] Read: official event-loop guide (phases, `libuv`, `process.nextTick` vs. Promise microtasks vs. `setImmediate`/`setTimeout`) — done 2026-08-24 (Session 2)
- [x] Practice: predict output order for 5-10 tricky snippets mixing `setTimeout`, `setImmediate`, `process.nextTick`, and Promises; verify by running them — 6 done across Sessions 1-2, all verified against live `node` runs
- [x] Read/Watch: callbacks → Promises → `async`/`await` evolution; error-first callback convention — covered via Session 1's callback-hell refactor exercise
- [x] Practice: write a function with deliberate unhandled-rejection and callback-hell bugs, then refactor to clean `async`/`await` with proper error handling — done Session 1
- [x] Practice: implement concurrency control — `Promise.all` vs. `allSettled` vs. `race`, and a simple "limit N concurrent" helper (mini semaphore/queue) — done Session 1 (`runWithLimit`)
- [ ] Review: [Problem-Solving Framework](../../memory/concepts/problem-solving-framework.md) — apply it when scoping the concurrency-limiter exercise — **carried over, not blocking**: the concurrency-limiter itself is done, but this specific framework wasn't explicitly walked through during scoping; worth a quick pass before Week 3's timed builds where it matters more directly

**Checkpoint**: Can I explain, without notes, the event loop phases and microtask/macrotask ordering, and correctly predict the output order of an unfamiliar mixed-async snippet?

---

### Week 2: Modules, Core APIs & Streams
**Goal**: Comfortable with module systems and `package.json`, and fluent with the core APIs most likely to come up — especially streams and `EventEmitter`.
**Tasks**:
- [x] Read: CommonJS vs. ES Modules semantics, `require` vs. `import` interop pitfalls, key `package.json` fields, semver basics — done 2026-08-28 (Session 3), including the `exports` field and its static-analysis-based interop behavior
- [x] Read: `fs` (sync/async/promises variants), `buffer`, `events` (`EventEmitter`) docs — done 2026-08-28; `path` module covered 2026-08-28 (Session 4): `join`/`resolve` normalization+absoluteness distinction, `__dirname` vs. `process.cwd()`, `extname`/`parse`
- [x] Read: streams docs — readable/writable/duplex/transform, and backpressure specifically — done 2026-08-28
- [x] Practice: build a stream-based file processor (e.g., read a large file, transform lines, write output) and explain backpressure handling — done 2026-08-28 (`LineNumberer` Transform + live backpressure demo)
- [x] Practice: build an `EventEmitter`-based pub/sub utility; deliberately create and then fix a listener-leak bug (`MaxListenersExceededWarning`) — done 2026-08-28
- [x] Drill: teach-back — explain the difference between `http` raw usage and framework abstractions, and where streams fit into an HTTP request/response cycle — done 2026-08-28 (Session 4), no hints needed

**Checkpoint**: Can I build a working stream-based utility from a verbal spec, correctly handle backpressure, and explain an `EventEmitter` memory-leak scenario and its fix? — **Yes, met 2026-08-28.** Week 2 complete.

---

### Week 3: Building Servers/APIs & Practical Coding
**Goal**: Build small, correct REST APIs live — both raw `http` and with a framework — with proper middleware, error handling, and validation.
**Tasks**:
- [x] Practice: build a minimal REST API using only the raw `http` module (routing, JSON parsing, status codes) to internalize what frameworks abstract away — done 2026-08-29 (Session 5), `sandbox/Node.js/week-3/server.js`: `todos` CRUD (GET all/one, POST, DELETE), correct status codes verified live via `curl`
- [x] Practice: rebuild the same API in Express or Fastify with middleware (logging, auth stub, error-handling middleware) and request validation — done 2026-08-29 (Session 6), `sandbox/Node.js/week-3/express-server/server.js`: logging + auth-stub (`X-Api-Key`) + `express.json()` + request validation (title/ID checks) + 2 chained error-handling middleware, all live-tested
- [x] Practice (timed, ~25-30 min each): implement a rate limiter, a debounced file watcher, and a simple in-memory cache with eviction — narrate requirements → design → implementation → edge cases out loud — rate limiter (1/3) done 2026-08-30 (Session 7): full UMPIRE cycle, token bucket algorithm, wired into Express middleware with `429`/`Retry-After`, verified end-to-end. Debounced file watcher (2/3) done 2026-08-31 (Session 8): full UMPIRE cycle, `setTimeout`/`clearTimeout` + closure design, two design bugs (scope of the timer variable, clear-before-reschedule ordering) caught pre-code, live-verified (burst + single-call cases). In-memory LRU cache (3/3) done 2026-08-31 (Session 9): full UMPIRE cycle, `Map` insertion-order trick for O(1) recency tracking, self-diagnosed an O(N) design flaw before being told, 2 edge cases caught pre-code, zero runtime bugs — cleanest of the three
- [ ] Read (skim): [System Design Checklist](../../memory/patterns/system-design-checklist.md) and apply it to one of the timed builds (e.g., "how would this rate limiter scale across multiple instances?") — user doing this as outside-session reading, not yet done
- [x] Drill: 5-10 rapid-fire "what would you use here?" scenario questions (raw `http` vs. framework, sync vs. async `fs`, `worker_threads` vs. `child_process` vs. clustering) — done 2026-08-31 (Session 9), 5/6 correct; `worker_threads` memory-sharing misconception caught and corrected, flagged for a Week 4 recheck

**Checkpoint**: Can I complete at least one timed build within the time box with clean, correct code, and answer a follow-up scaling question about it using the system-design checklist? — **Builds/drill done; the scaling-question checkpoint itself still needs the System Design Checklist read first.**

---

### Week 4: Performance, Testing, Security & Mock Interviews
**Goal**: Diagnose performance/memory issues, write meaningful tests, speak credibly to security basics, and simulate full interview conditions.
**Tasks**:
- [x] Read: event-loop-blocking patterns (CPU-heavy sync work, large sync loops) and mitigations (`worker_threads`, `child_process`, clustering) — done 2026-09-02 (Session 10): mechanism (call stack must be empty before the event loop checks queues), `worker_threads` vs. `child_process` vs. clustering trade-offs, clustering doesn't fix per-worker blocking
- [x] Practice: take a deliberately blocking piece of code, profile/diagnose it (`--inspect`, `node --trace-warnings`), and fix it with a `worker_thread` or by chunking the work — done 2026-09-02 (Session 10), `sandbox/Node.js/week-4/event-loop-blocking/` (blocking demo) + `sandbox/Node.js/week-4/event-loop-worker-threads/` (fix): `crypto.pbkdf2Sync` blocking `/hash` proven to stall `/ping` via live concurrent testing and `perf_hooks.monitorEventLoopDelay()`, fixed by moving the hash into a `worker_thread`, re-verified lag stays at baseline. Note: `--trace-warnings` isn't actually the right tool here (it's for warning stack traces, not blocking diagnosis) — the practical tools used were `monitorEventLoopDelay()` (production signal) plus `--inspect`/`node --prof` explained conceptually
- [x] Read: common Node.js memory-leak sources (unbounded listeners, closures holding references, unbounded caches) — relate back to the Week 2 `EventEmitter` exercise — done 2026-09-02 (Session 11): all three sources derived via the GC-reachability model ([[garbage-collection-reachability]]), live demo comparing an unbounded `Map` cache (81MB for 200k entries) against Week 3's own `LRUCache` (near-baseline) in `sandbox/Node.js/week-4/memory-leak-demo/demo.js`
- [x] Practice: write unit/integration tests (Jest or Vitest) for one of the Week 3 API builds, including mocked timers and mocked I/O — done 2026-09-02 (Session 12): Vitest chosen (native ESM fit). `sandbox/Node.js/week-3/debounce/debounce.test.js` (mocked timers, `vi.useFakeTimers()`/`vi.advanceTimersByTime()`, 4 tests, empirically verified against a deliberately reintroduced bug); `sandbox/Node.js/week-4/todos-repository/` (new `loadTodos` function + mocked `fs/promises`, 4 tests). Also resolved 5 real transient-dependency CVEs surfaced by `npm install` (Vitest 2.x → 4.x)
- [ ] Read: OWASP Node.js security cheat sheet — input validation, avoiding `eval`/unsafe deserialization, dependency-vulnerability awareness, secrets/env-var handling
- [ ] Mock interview: 1-2 full practical-coding + follow-up-questions sessions (self-run or with a partner), timed
- [ ] Review: consolidate all entries in the Weak Areas Log below; revisit anything flagged more than once
- [ ] Add any recurring Node.js concepts/pitfalls surfaced this month (event loop phases, stream backpressure, EventEmitter leaks, etc.) to `memory/concepts/` or `memory/patterns/` and register them in `memory/index.md`

**Checkpoint**: Can I take a server/utility build through requirements → implementation → tests → performance/security follow-up questions in one continuous session, within time, without hints?

---

## Weak Areas Log
*(Updated during sessions — things to revisit)*

| Date | Concept/Problem | Why it was hard | Next action |
|---|---|---|---|
| 2026-08-30 | Dimensional analysis on derived formulas (mixing a millisecond timestamp with a tokens/sec rate when deriving `Retry-After`) | Two wrong attempts, both unit mismatches — needed the "invert the rate to flip units" explanation directly rather than self-deriving it | **Resolved 2026-08-31**: fresh MB/(MB/sec) scenario solved correctly with the "why" (unit cancellation) explained unprompted — generalized, not just recalled |
| 2026-08-31 | `worker_threads` memory-sharing misconception (believed threads share memory by default because they run in the same process) | Surfaced on the Week 3 rapid-fire drill, ahead of Week 4's formal treatment — reasonable guess, but actual mechanism is message-passing (structural clone) unless `SharedArrayBuffer` is used explicitly | **Resolved 2026-09-02**: Week 4 covered `worker_threads` formally (API mechanics, `workerData`/`postMessage` structured clone in both directions) — no fresh misconception surfaced |
| 2026-09-02 | Async-error-crash consequence (unhandled rejection in an un-awaited `async` handler) needed 1 guided nudge in a new context (raw `http`, no framework) — Session 6 had marked the Express version of this fully resolved | Suggests the lesson may have been tied to the specific Express framing rather than fully generalized to "any un-awaited async function call" | **Resolved 2026-09-02 (Session 11)**: fresh non-HTTP scenario (`setInterval` calling an un-awaited async job) answered correctly, fully unprompted — confirms real generalization |
| 2026-09-02 | Attributed a "no visible difference" result in the memory-leak demo (after-clearing ≈ after-LRU) to the wrong cause (blamed the `measure()` function's forced `gc()`, which was identical across all four readings and so couldn't be the differentiator) | Genuine gap in experimental reasoning — hadn't considered that 1000 small cache entries (~0.2-0.3MB) could be too small to register against a ~4MB baseline at 2-decimal precision | Resolved same-exchange via direct explanation (measurement-scale/granularity, not GC behavior); not yet a recurring pattern, no dedicated recheck scheduled |
| 2026-09-02 | **Cross-session pattern** (3rd occurrence, Session 12): directionally-correct-but-imprecise first-pass answers needing one guided nudge to reach the precise mechanism. Today's instance: couldn't initially articulate why the debounce burst-timing test needs an intermediate checkpoint (2 vague attempts before a direct explanation) | Same shape as Session 10's call-stack framing and Session 11's EventEmitter-registry precision — the *general shape* of an answer tends to be right unprompted, but the *exact causal mechanism* needs one push | Worth watching as a generalized pattern rather than 3 unrelated one-offs — see [progress.md](./progress.md) Session 12 and tracker.md's Active Weak Areas. Next occurrence should get a lighter nudge (e.g., "you've done this before — what's the precise mechanism, not just the right shape?") to see if naming the pattern itself speeds convergence |

---

## Resources Used
*(Track what actually helped)*
