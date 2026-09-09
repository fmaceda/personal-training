# Progress Dashboard

**Last updated**: 2026-09-09 (Express Session 4)

---

## Active Study Plans

| Topic | Started | Target | % Complete | Last Session | Status |
|---|---|---|---|---|---|
| SQL | 2026-08-07 | 2026-09-04 | ~50% (Week 1/4 complete) | 2026-08-21 | In Progress |
| System Design | 2026-08-12 | 2026-09-16 | ~40% (Week 2/5 complete) | 2026-08-14 | In Progress |
| React | 2026-08-13 | 2026-09-10 | 0% | — | Not started |
| databases | 2026-08-13 | 2026-09-10 | 0% | — | Not started |
| Cloud Computing | 2026-08-20 | 2026-09-24* | 0% | — | Not started |
| AWS | 2026-08-20 | 2026-09-24* | 0% | — | Not started |
| Azure | 2026-08-20 | 2026-09-24* | 0% | — | Not started |
| MEAN Stack | 2026-08-21 | 2026-09-04** | 0% | — | Not started |
| Angular | 2026-08-21 | 2026-10-02 | 0% | — | Not started |
| MongoDB | 2026-08-21 | 2026-09-18 | ~18% (Week 1: 6.5/7 tasks done — embed/reference trade-offs, bucket vs. junction-collection, extended reference & immutable-snapshot patterns, `$jsonSchema` validation & versioning, 3 practice schemas modeled, Problem-Solving Framework review completed 2026-09-03 outside session; only the cold end-to-end checkpoint remains) | 2026-08-31 | In Progress |
| Express | 2026-08-21 | 2026-09-11 | ~88% (Weeks 1-2 complete; Week 3's testing, `helmet`, and `express-rate-limit` sub-goals all done as of 2026-09-09 Session 4 — 10 passing Supertest+Vitest tests against a real `app.js`/`server.js` split for testability; `compression`/clustering/framework-comparison/timed-checkpoint still open) | 2026-09-09 | In Progress |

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
| Node.js | 4 | **Plan complete (2026-09-03)** — all 4 weeks closed. Weeks 1-2: event loop/async fundamentals, CJS/ESM, core APIs/streams. Week 3: raw `http` REST API rebuilt in Express 4 with full middleware stack (2026-08-29); all 3 timed builds done (rate limiter, debounced file watcher, in-memory LRU cache, 2026-08-30/31); rapid-fire drill (5/6); System Design Checklist read + scaling checkpoint (rate limiter horizontal-scaling + Redis atomicity, 2026-09-03). Week 4: full event-loop-blocking diagnose-and-fix cycle (2026-09-02), memory-leak sources via the GC reachability model (now in [[garbage-collection-reachability]]), Vitest suites with mocked timers/I/O + a real dependency-CVE judgment call (2026-09-02), OWASP reading (2026-09-03), and a 6-question timed mock interview spanning async partial-failure handling, JWT revocation/secret rotation, `.env`/git hygiene, NoSQL operator injection, and event-loop diagnosis (2026-09-03) — one genuine new gap found and corrected (token-blacklist vs. signing-secret-rotation conflation). Contributed 2 new shared memory files: [[event-loop-ordering]], [[stream-backpressure]] |
| MongoDB | 2 | Week 1 nearly complete (2026-08-31): correctly reasons through embed vs. reference across 4 distinct sub-decisions (unbounded growth, display-performance duplication, correctness/immutability, true many-to-many) with only light prompting; one recurring terminology mix-up (bucket pattern vs. junction/reference collection) — see Active Weak Areas |
| Express | 4 | Week 1 complete (2026-09-06); Week 2 complete including its timed checkpoint (2026-09-08) — REST design, validation/centralized error handling (fully independent incl. unprompted `asyncHandler` reuse), session/JWT auth with correct revocation reasoning on both, route guards, a hands-on config/secrets build, and — the strongest evidence yet — a fresh checkpoint spec (event-RSVP API w/ creator-only ownership) built end-to-end with no hints and passed under live verification, including self-driven diagnosis and fixes for 3 real "forgot to forward the error" bugs, a missing-error-handler-branches gap, and a self-applied 401-vs-403 precision correction. Recurring directionally-correct-but-imprecise pattern continued (4 instances earlier in the session: versioning reasoning, CSRF/XSS trade-off flip, `requireAuth` scenario, misdiagnosing a dropped-variable bug as a path issue) but did **not** recur during the checkpoint itself — raises confidence this is resolving with practice rather than a stable ceiling. Session 3 (2026-09-08) confirmed two of those Session 2 items (versioning, CSRF/XSS) genuinely resolved on a cold warm-up retest; built a full Supertest+Vitest test suite (8 tests) including a self-driven ownership-guard test beyond what was asked, correctly diagnosed and fixed a real config-wiring bug unprompted, and correctly reasoned about Express's auto-catch of synchronous throws. However, the 401-vs-403-for-a-bad-token distinction — self-corrected in Session 2 — **recurred** that session and needed a full direct explanation after a second nudge attempt also failed. Session 4 (2026-09-09) re-tested that exact distinction cold, unhinted, via a fresh expired-token scenario — **answered fully correctly and unprompted, confirming genuine resolution** (see Active Weak Areas — moved off the active list). Also completed `helmet` and `express-rate-limit`: correctly reasoned about middleware-ordering defense-in-depth and IP-based rate-limit keying, self-introduced and self-fixed two real bugs (an invoked-instead-of-referenced middleware, an off-by-one test-loop bound), and correctly diagnosed a rate-limiter test-isolation problem unprompted, using `vi.resetModules()` for a clean instance. Consistent pattern this session: first-pass test assertions guess a plausible default/value and get it wrong (helmet header defaults, exact rate-limit boundary), always self-corrected by actually running the code rather than arguing from memory — a good habit, explicitly named as one worth carrying into interviews |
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
| **Directionally-correct-but-imprecise first-pass answers** — the general *shape* of an answer tends to be right unprompted, but the precise causal mechanism needs one guided nudge. Seen 7x across plans: Session 10 (call-stack-empty framing, initially said "sync runs first"), Session 11 (EventEmitter's internal listener registry, initially said "the listener holds itself alive"), Session 12 (why a debounce regression test needs an intermediate timing checkpoint, 2 vague attempts before landing it), Session 13 (3 separate instances in one mock interview — partial-failure status-code rule, `.env`/access-control reasoning, NoSQL `$ne`-injection mechanism — each resolved via one counter-example or nudge), Express Session 1 2026-09-06 (4 instances in one session — router mount-path mechanics stated backwards, `res`-as-stream rationale too generic, over-elaborated/speculative claim on `next()`-doubled, circular reasoning on `asyncHandler` reliability — all resolved same-exchange), Express Session 2 2026-09-08 (4 instances — API-versioning "why URL path" reasoning under-specified, session/JWT CSRF-vs-XSS trade-off only half-stated until shown, a plausible-but-backwards answer on why `requireAuth` stays separate from `verifyJWT`, and — a new variant of the pattern applied to debugging rather than conceptual Q&A — misdiagnosing a dropped `env` variable declaration as a relative-path issue (`../` vs `./`) before the real cause was named directly). Note: Express Session 1's router mount-path mechanic specifically was re-tested cold in Session 2's warm-up and answered correctly unprompted — confirms that instance is genuinely resolved, not just temporarily patched. | 2026-09-02 | 7 (cross-session, cross-plan pattern — each instance still resolving same-exchange or within one nudge — stable pattern, not worsening; first specific re-test-and-confirm of a prior instance happened 2026-09-08; first appearance of the pattern in a debugging context rather than a conceptual-answer context, also 2026-09-08) | — |
| JWT signing-secret leak vs. specific compromised token — two different compromise scenarios needing different fixes (rotate the signing secret to invalidate everything at once, vs. blacklist one known-bad token), initially conflated by proposing a blacklist for a leaked *signing secret* | 2026-09-03 | 1 | — |
| 401 vs. 403 for an invalid/malformed/expired token — correctly belongs in the same bucket as "no token" (401, never authenticated) rather than 403 (authenticated but not permitted); self-corrected in Express Session 2 after one nudge, **recurred** cold in Session 3 and failed a *second* nudge attempt too (reasoned from the status-code name "Forbidden" rather than the auth-state definition) before a full direct explanation landed it | 2026-09-08 | 3 (**resolved 2026-09-09, Session 4** — re-tested cold via a fresh expired-token scenario, zero nudges, correctly reasoned from the authentication-state definition; genuine resolution, not a same-session patch) | — |

---

## Completed Plans
*(Moved here when a study plan is finished)*

| Topic | Completed | Final readiness |
|---|---|---|
| Node.js | 2026-09-03 | 4/5 — solid across event loop/async, core APIs/streams, REST API builds (raw `http` + Express), timed live-coding, event-loop/memory diagnosis, testing, and security basics; one recurring pattern to keep in mind for future interviews (directionally-correct-but-imprecise first answers, resolves within one nudge every time, 4 occurrences) |

---

## Notes
- \* Cloud Computing, AWS, and Azure all literally show the same placeholder window (2026-08-20 → 2026-09-24) for template consistency — hours/week and target role are still TBD for all three, and these dates are NOT meant to be read as concurrent. All three plans recommend sequencing: Cloud Computing (weeks 1-5) → AWS (weeks 1-5) → Azure (weeks 1-5). At a rough ~8-10 hrs/week pace that's ~15 weeks end-to-end (finishing roughly early December 2026), not 5. Rewrite these three rows with real sequential dates once actual hours/week and priority (e.g., "I only need AWS for an upcoming interview") are known.
- \*\* MEAN Stack's 2026-09-04 target covers only its own 2 remaining integration-specific weeks (auth/CORS wiring; testing, deployment & mock build) — see [study-plans/mean-stack/plan.md](../study-plans/mean-stack/plan.md). It has been decomposed into four prerequisite plans (Node.js, Express, MongoDB, Angular, each with its own row/target above) that should be done or well underway first; treat 2026-09-04 as "2 weeks after those are ready," not as a standalone date from today.
- **Priority as of 2026-08-24**: user asked to prioritize the MEAN stack track ahead of SQL/System Design, following the documented sequencing in `topics/mean-stack/README.md`'s tracker table and [[mean-stack-session-structure]]: (1) Node.js W1-4 → (2) Express W1-3 + MongoDB W1-4 concurrently → (3) Angular W1-6 → (4) MEAN Stack W1-2 integration. **Node.js W1-4 completed 2026-09-03** — the sequence now moves to step (2), Express + MongoDB concurrently (MongoDB Week 1 is already ~18% in, down to just the cold end-to-end checkpoint). `/daily-session` should default to Express or MongoDB next rather than reverting to SQL/System Design, until the user says otherwise.
