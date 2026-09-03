# Progress Dashboard

**Last updated**: 2026-09-03 (Session 13)

---

## Active Study Plans

| Topic | Started | Target | % Complete | Last Session | Status |
|---|---|---|---|---|---|
| SQL | 2026-08-07 | 2026-09-04 | ~50% (Week 1/4 complete) | 2026-08-21 | In Progress |
| System Design | 2026-08-12 | 2026-09-16 | ~40% (Week 2/5 complete) | 2026-08-14 | In Progress |
| React | 2026-08-13 | 2026-09-10 | 0% | — | Not started |
| Node.js | 2026-08-13 | 2026-09-10 | ~95% (Weeks 1-4 done — Week 3's System Design Checklist skim still in progress outside session; Week 4 fully closed including the timed mock interview — only the self-paced OWASP reading remains) | 2026-09-03 | In Progress |
| databases | 2026-08-13 | 2026-09-10 | 0% | — | Not started |
| Cloud Computing | 2026-08-20 | 2026-09-24* | 0% | — | Not started |
| AWS | 2026-08-20 | 2026-09-24* | 0% | — | Not started |
| Azure | 2026-08-20 | 2026-09-24* | 0% | — | Not started |
| MEAN Stack | 2026-08-21 | 2026-09-04** | 0% | — | Not started |
| Angular | 2026-08-21 | 2026-10-02 | 0% | — | Not started |
| MongoDB | 2026-08-21 | 2026-09-18 | ~15% (Week 1: 6/7 tasks done — embed/reference trade-offs, bucket vs. junction-collection, extended reference & immutable-snapshot patterns, `$jsonSchema` validation & versioning, 3 practice schemas modeled; Problem-Solving Framework review + cold checkpoint still open) | 2026-08-31 | In Progress |
| Express | 2026-08-21 | 2026-09-11 | 0% | — | Not started |

---

## Problems Solved

| Difficulty | Count | This Week |
|---|---|---|
| Easy | 6 | 5 |
| Medium | 1 | 0 |
| Hard | 0 | 0 |
| **Total** | **7** | **5** |

---

## Overall Readiness by Topic

| Topic | Readiness (1–5) | Notes |
|---|---|---|
| Algorithms & DS | — | Not started |
| System Design | 3 | Week 2 complete (SQL vs. NoSQL, sharding, replication, cache strategies, indexing) — next up: Week 3, classic designs (URL shortener, rate limiter, web crawler) |
| Node.js | 4 | Weeks 1-2 complete; Week 3 — raw `http` REST API built, then rebuilt in Express 4 with logging/auth/validation/error middleware (2026-08-29); all 3 timed builds done: rate limiter (2026-08-30, token bucket, 3 live bugs caught), debounced file watcher (2026-08-31, closure + `setTimeout`/`clearTimeout`, 2 design bugs caught pre-code), in-memory LRU cache (2026-08-31, `Map` insertion-order trick for O(1) recency, 2 edge cases caught pre-code, zero runtime bugs — cleanest build yet, self-diagnosed an O(N) design flaw unprompted); rapid-fire drill done (5/6, one `worker_threads` memory-model misconception caught) — Week 3 complete except the System Design Checklist skim (user reading outside session). Week 4 (2026-09-02): full event-loop-blocking diagnose-and-fix cycle — proved a synchronous `crypto.pbkdf2Sync` call stalls all other requests via live concurrent testing and `perf_hooks.monitorEventLoopDelay()`, correctly distinguished an isolated GC pause from a sustained block once shown the data, fixed by moving the work into a `worker_thread` and re-verified lag stays at baseline; `worker_threads` memory-model misconception from Session 9 formally resolved. Same day, Session 11: memory-leak sources (GC reachability model, now in [[garbage-collection-reachability]]) derived largely unprompted across all 3 sources (EventEmitter listeners, closures, unbounded caches), live-measured an unbounded cache vs. Week 3's own `LRUCache` (81MB vs. baseline for 200k entries), async-error-crash consequence now confirmed fully generalized to a non-HTTP scenario. Same day, Session 12: Vitest test suites for `debounce` (mocked timers) and a new `loadTodos` I/O function (mocked `fs/promises`), both empirically verified against deliberately reintroduced bugs; handled a real live dependency-vulnerability judgment call correctly (exposure-based reasoning, not reflexive patching). Session 13 (2026-09-03): 6-question timed mock interview across async partial-failure handling, JWT revocation/secret rotation, `.env`/git-history hygiene, MongoDB NoSQL operator injection, and event-loop diagnosis — all landed within the same exchange via one counter-example or guided nudge each, except one genuine new gap (conflating token-blacklist with signing-secret-rotation as fixes for a leaked JWT secret), corrected and confirmed same-session. Node.js plan now complete apart from the self-paced OWASP reading |
| MongoDB | 2 | Week 1 nearly complete (2026-08-31): correctly reasons through embed vs. reference across 4 distinct sub-decisions (unbounded growth, display-performance duplication, correctness/immutability, true many-to-many) with only light prompting; one recurring terminology mix-up (bucket pattern vs. junction/reference collection) — see Active Weak Areas |
| Behavioral | — | Not started |

---

## Active Weak Areas
*(Flagged across multiple sessions — these need spaced repetition)*

| Concept | First flagged | Times flagged | Memory file |
|---|---|---|---|
| Caching strategy vs. concurrency control conflation (no cache strategy prevents write-write races; needs DB-level locking/transactions) | 2026-08-14 | 1 | — |
| Defaulting to the permissive/inclusive reading of a restrictive-by-design mechanism (seen 2x in one session on CJS/ESM `exports` interop — guessed the more inclusive interpretation both times, actual behavior was the stricter allowlist-style one) | 2026-08-28 | 1 (session) | — |
| Middleware/pipeline ordering principle (which checks should run first and why — e.g., logging before everything, cheap/security checks before expensive or risky input processing) not yet self-derivable; correctly diagnoses ordering bugs once shown evidence, but needed the fix itself explained directly | 2026-08-29 | 2 (generalized correctly to a new scenario 2026-08-30 — consider resolved, not flagging further unless a future session finds a gap) | — |
| Dimensional analysis on derived formulas — mixing units of different quantities (e.g., a millisecond timestamp plus/scaled-by a tokens/sec rate) rather than inverting a rate to get time-per-unit before combining; two wrong attempts before a direct explanation landed it | 2026-08-30 | 2 (**resolved 2026-08-31** — fresh MB/(MB/sec) scenario solved correctly with unit-cancellation reasoning stated unprompted) | — |
| MongoDB "bucket pattern" vs. "junction/reference collection" conflation — both avoid embedding an unbounded array, but bucketing groups many children into one document for combined reads (comments), while a junction collection is one document per relationship queried independently via indexes (many-to-many, e.g. followers); labeled a junction-collection design as "bucket pattern" once before correcting on explanation | 2026-08-31 | 1 | — |
| `worker_threads` memory-sharing misconception — believed threads share memory by default since they run in the same process; actual mechanism is message-passing (structural clone) unless `SharedArrayBuffer` is used explicitly. Surfaced ahead of schedule on a rapid-fire drill, before Week 4 formally covers `worker_threads`/`child_process`/clustering | 2026-08-31 | 1 (**resolved 2026-09-02** — Week 4 covered `worker_threads` formally, structured-clone mechanism applied correctly in both directions, no fresh misconception) | — |
| Async-error-crash consequence (unhandled rejection in an un-awaited `async` function crashes the whole process, not just "hangs") — Session 6 (Express) marked this fully resolved, but Session 10 needed one guided nudge to restate the crash consequence in a new context (raw `http`, no framework) | 2026-09-02 | 2 (**resolved 2026-09-02, Session 11** — fresh non-HTTP scenario, `setInterval` calling an un-awaited async job, answered correctly and fully unprompted, confirming real generalization) | — |
| **Directionally-correct-but-imprecise first-pass answers** — the general *shape* of an answer tends to be right unprompted, but the precise causal mechanism needs one guided nudge. Seen 4x: Session 10 (call-stack-empty framing, initially said "sync runs first"), Session 11 (EventEmitter's internal listener registry, initially said "the listener holds itself alive"), Session 12 (why a debounce regression test needs an intermediate timing checkpoint, 2 vague attempts before landing it), Session 13 (3 separate instances in one mock interview — partial-failure status-code rule, `.env`/access-control reasoning, NoSQL `$ne`-injection mechanism — each resolved via one counter-example or nudge) | 2026-09-02 | 4 (cross-session pattern, each instance still resolving same-exchange — stable pattern, not worsening) | — |
| JWT signing-secret leak vs. specific compromised token — two different compromise scenarios needing different fixes (rotate the signing secret to invalidate everything at once, vs. blacklist one known-bad token), initially conflated by proposing a blacklist for a leaked *signing secret* | 2026-09-03 | 1 | — |

---

## Completed Plans
*(Moved here when a study plan is finished)*

| Topic | Completed | Final readiness |
|---|---|---|
| | | |

---

## Notes
- \* Cloud Computing, AWS, and Azure all literally show the same placeholder window (2026-08-20 → 2026-09-24) for template consistency — hours/week and target role are still TBD for all three, and these dates are NOT meant to be read as concurrent. All three plans recommend sequencing: Cloud Computing (weeks 1-5) → AWS (weeks 1-5) → Azure (weeks 1-5). At a rough ~8-10 hrs/week pace that's ~15 weeks end-to-end (finishing roughly early December 2026), not 5. Rewrite these three rows with real sequential dates once actual hours/week and priority (e.g., "I only need AWS for an upcoming interview") are known.
- \*\* MEAN Stack's 2026-09-04 target covers only its own 2 remaining integration-specific weeks (auth/CORS wiring; testing, deployment & mock build) — see [study-plans/mean-stack/plan.md](../study-plans/mean-stack/plan.md). It has been decomposed into four prerequisite plans (Node.js, Express, MongoDB, Angular, each with its own row/target above) that should be done or well underway first; treat 2026-09-04 as "2 weeks after those are ready," not as a standalone date from today.
- **Priority as of 2026-08-24**: user asked to prioritize the MEAN stack track ahead of SQL/System Design, following the documented sequencing in `topics/mean-stack/README.md`'s tracker table and [[mean-stack-session-structure]]: (1) Node.js W1-4 → (2) Express W1-3 + MongoDB W1-4 concurrently → (3) Angular W1-6 → (4) MEAN Stack W1-2 integration. Node.js Week 1 is now in progress (see its own progress.md). `/daily-session` should default to continuing this sequence (currently Node.js) rather than reverting to SQL/System Design, until the user says otherwise.
