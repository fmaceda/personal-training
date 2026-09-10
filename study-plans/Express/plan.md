# Study Plan: Express

**Created**: 2026-08-21<br>
**Target completion**: 2026-09-11<br>
**Current level** (1–5): ?<br>
**Hours/week available**: 8-12 (set 2026-08-21)<br>
**Target role/company**: ?

> **FYI — canonical plan**: This is the canonical, deep-dive Express.js plan for this repo. The [MEAN Stack plan](../mean-stack/plan.md) previously had its own Week 1 covering Express routing/middleware/REST API design; that content now points here instead of duplicating it. This plan is self-contained — work through it directly regardless of whether the MEAN Stack plan is also active.

---

## Scope note
This plan covers Express.js **specifically** — routing, the middleware chain, REST API conventions as Express implements them, validation/error-handling middleware, auth-guard middleware, config/environment patterns, testing with Supertest, and production hardening (`helmet`, rate limiting, compression, clustering). It deliberately does **not** re-derive Node.js runtime fundamentals that already have a canonical treatment in the [Node.js plan](../Node.js/plan.md) — the event loop, `async`/`await` mechanics, streams, `EventEmitter`, or the module system. Where a week below touches one of those (e.g., clustering, streaming a response), the task is to **apply** that runtime knowledge inside an Express app, not re-teach it. Each such week names the specific Node.js-plan week it builds on.

Narrower in scope than the MongoDB or Angular plans — this is a single-framework deep dive, so 3 weeks is realistic rather than aggressive, *provided* the Node.js plan's Week 1–2 material (event loop, async patterns, streams) is already solid going in.

---

## Goals & Success Criteria
By the end of this plan, I will be able to:
- [x] Explain route matching order, define route params (`:id`, optional/wildcard segments) and query strings, and structure an app with `express.Router()` — reasoning about app-level vs. router-level middleware and when to mount a router with a path prefix *(Week 1, Session 1, 2026-09-06; router-level middleware reused unprompted in Session 7's checkpoint)*
- [x] Explain the middleware execution model in depth: the `(req, res, next)` signature, what happens if `next()` is never called or is called twice, the special 4-arg error-handling middleware signature `(err, req, res, next)`, and the distinction between built-in (`express.json()`, `express.static()`), third-party (`cors`, `morgan`), and custom middleware *(Week 1, Session 1, 2026-09-06)*
- [x] Design a REST API surface following convention: resource-based naming (plural nouns, nested resources), correct HTTP verb/status-code pairing (200/201/204/400/401/403/404/409/422/500 and when each applies), pagination (offset vs. cursor-based), and versioning strategies (URL path, header, query param) with their trade-offs *(Week 2, Session 2, 2026-09-08)*
- [x] Implement request validation with a schema library (`zod` or `joi`) as middleware, and centralize error handling through a single error-handling middleware rather than scattering `try/catch` response logic across handlers *(Week 2, Session 2, 2026-09-08)*
- [x] Implement and explain both session-based and JWT-based authentication in Express, build route-guard middleware for authorization, and articulate the trade-offs between the two (statefulness, revocation, CSRF exposure, storage) *(Week 2, Session 2, 2026-09-08)*
- [x] Manage configuration and secrets per environment (`dotenv`, environment-specific config objects, avoiding secrets in source control) and explain why config loading order matters *(Week 2, Session 2, 2026-09-08 — hands-on build in `sandbox/Node.js/week-4/config-env/`)*
- [x] Write meaningful integration tests for Express routes using Jest or Mocha + Supertest, including testing middleware behavior (auth guards, validation failures, error-handling middleware) without spinning up a real network port *(Week 3, Session 3, 2026-09-08 — used Vitest instead of Jest/Mocha, native ESM support)*
- [x] Harden an Express app for production: security headers (`helmet`), rate limiting (`express-rate-limit`), response `compression`, and horizontal scaling via Node's `cluster` module — and explain what each actually protects against or improves *(Week 3, Sessions 4–6, 2026-09-09)*
- [x] Compare Express against Fastify, Koa, and NestJS at a level appropriate for an interview discussion (performance/schema-validation built-ins, middleware model differences, opinionation/structure, ecosystem maturity) and justify a choice for a given scenario *(2026-09-10, Session 7)*
- [x] Take a verbal REST API spec and build it end-to-end — routing, full middleware chain, validation, auth, centralized error handling, and tests — within a realistic time box, narrating design decisions out loud *(2026-09-10, Session 7 — task-tracker API checkpoint)*

**Definition of "ready"**: Given a new one-paragraph API scenario cold, I can scaffold the Express app (routes/routers, middleware chain, validation, auth guard, centralized error handler) and write at least one Supertest integration test, within about 30–40 minutes, with clean code and correct status-code usage — all without hints.

---

## Prerequisite Concepts
Check `memory/index.md` — these should be understood before starting:
- [ ] [Complexity Analysis](../../memory/concepts/complexity-analysis.md) — relevant when reasoning about middleware chain overhead, pagination strategy cost (offset scan vs. cursor seek), and rate-limiter data-structure choices
- [ ] [Problem-Solving Framework](../../memory/concepts/problem-solving-framework.md) — useful for structuring an ambiguous "design this API" prompt before writing routes
- [ ] [Node.js plan](../Node.js/plan.md) Week 1 (Runtime Fundamentals & Async Patterns) — this plan does not re-teach the event loop or `async`/`await` mechanics; middleware and route handlers are assumed to be written with that model already internalized
- [ ] [Node.js plan](../Node.js/plan.md) Week 2 (Modules, Core APIs & Streams) — assumed for `EventEmitter` and streaming responses (e.g., piping a file/stream through `res`)
- [ ] [Node.js plan](../Node.js/plan.md) Week 4 (Performance, Testing, Security & Mock Interviews) — this plan's Week 3 clustering/security-headers material builds directly on that week's event-loop-blocking and OWASP coverage rather than re-deriving it

**Gap note**: There is no Express-specific entry in `memory/` yet. As reusable concepts surface during this plan (e.g., "middleware-ordering mental model", "REST status-code decision checklist", "session vs. JWT trade-off table"), add them to `memory/concepts/` or `memory/patterns/` and register them in `memory/index.md` so future plans (e.g., other Node framework plans, system-design backend questions) can reference them instead of re-deriving them.

---

## Resources
| Resource | Type | Priority |
|---|---|---|
| [Express official docs](https://expressjs.com/) | Website | High |
| [Express Routing guide](https://expressjs.com/en/guide/routing.html) | Website | High |
| [Express Writing middleware guide](https://expressjs.com/en/guide/writing-middleware.html) | Website | High |
| [Express error handling guide](https://expressjs.com/en/guide/error-handling.html) | Website | High |
| [Microsoft REST API Guidelines](https://github.com/microsoft/api-guidelines) | Website | Medium |
| REST API design reference (naming, verbs/status codes, pagination, versioning) | Website/Article | High |
| [zod docs](https://zod.dev/) | Website | High |
| [joi docs](https://joi.dev/api/) | Website | Medium |
| [Supertest docs](https://github.com/ladjs/supertest) | Website | High |
| [Jest docs](https://jestjs.io/docs/getting-started) | Website | High |
| [helmet docs](https://helmetjs.github.io/) | Website | High |
| [express-rate-limit docs](https://express-rate-limit.mintbase.io/) | Website | Medium |
| [compression (npm) docs](https://www.npmjs.com/package/compression) | Website | Low |
| [Node.js `cluster` module docs](https://nodejs.org/api/cluster.html) | Website | Medium |
| [OWASP Node.js Security Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Nodejs_Security_Cheat_Sheet.html) | Website | High |
| [OWASP REST Security Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html) | Website | High |
| [OWASP Authentication Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html) | Website | High |
| [jsonwebtoken (npm) docs](https://www.npmjs.com/package/jsonwebtoken) | Website | Medium |
| [Fastify docs](https://fastify.dev/docs/latest/) | Website | Low |
| [Koa docs](https://koajs.com/) | Website | Low |
| [NestJS docs](https://docs.nestjs.com/) | Website | Low |
| Express-focused interview question bank (routing/middleware/REST scenario questions) | Problem set | Medium |

---

## Week-by-Week Plan

### Week 1: Routing & the Middleware Chain
**Goal**: Deep, articulate grasp of how Express dispatches a request — route matching, router composition, and the full middleware execution model, including error-handling middleware.
**Tasks**:
- [x] Read: Express Routing guide — route params (`:id`), optional/wildcard segments, query strings, route matching order (first match wins, order-dependent)
- [x] Practice: build a small app with multiple `express.Router()` instances mounted at different path prefixes; deliberately misorder two routes that would both match a request and observe/explain the result
- [x] Read: Express Writing middleware guide — the `(req, res, next)` signature, what happens when `next()` is omitted or called twice, `next(err)` short-circuiting to error middleware
- [x] Read: Express error-handling guide — the 4-arg `(err, req, res, next)` signature, why Express identifies error middleware by arity, and default error handler behavior
- [x] Practice: write a chain of custom middleware (logger → auth stub → validator stub) plus one built-in (`express.json()`) and one third-party (`morgan` or `cors`); trace execution order on paper before running it
- [x] Practice: introduce a thrown/rejected error inside an `async` route handler and confirm it does *not* automatically reach error middleware unless forwarded — fix it (wrapper helper or `next(err)`)
- [x] Review: [Complexity Analysis](../../memory/concepts/complexity-analysis.md) — reason about middleware-chain overhead as request volume grows

**Checkpoint**: Given an unfamiliar Express app with several routers and middleware, can I predict execution order and correctly explain why a given error either does or doesn't reach the error handler?

---

### Week 2: REST API Design, Validation, Error Handling, Auth & Config
**Goal**: Design and implement a conventional REST API surface with centralized validation, centralized error handling, and a working auth pattern.
**Tasks**:
- [x] Read: REST resource-naming conventions (plural nouns, nesting depth limits), HTTP verb/status-code pairing reference (200/201/204/400/401/403/404/409/422/500), pagination strategies (offset/limit vs. cursor-based) and their trade-offs, versioning strategies (URL path vs. header vs. query param)
- [x] Practice: design (on paper first) a small resource API (e.g., `/api/v1/orders`, nested `/api/v1/orders/:id/items`) — justify verb/status/pagination/versioning choices out loud *(done via a task-tracker/comments API scenario rather than the orders example)*
- [x] Read: `zod` or `joi` docs; implement a validation middleware factory that validates `req.body`/`req.params`/`req.query` against a schema and forwards a structured 422 error on failure
- [x] Practice: implement one centralized error-handling middleware that normalizes validation errors, not-found errors, and unexpected errors into a consistent JSON error shape and correct status code
- [x] Read: [OWASP Authentication Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html); implement session-based auth (cookie + server-side session) on one route set and JWT-based auth (verify middleware, `Authorization: Bearer`) on another *(OWASP cheat sheet applied as industry-best-practice fallback; see progress.md Session 2)*
- [x] Practice: build a route-guard middleware (`requireAuth`, `requireRole`) and apply it selectively across a router
- [x] Drill: teach-back — session vs. JWT trade-offs (statefulness/revocation, CSRF exposure, storage, scaling across instances)
- [x] Practice: set up environment-based config (`dotenv` + a config module) with distinct dev/test/prod values; verify secrets are excluded from source control (`.env` in `.gitignore`) *(built hands-on in `sandbox/Node.js/week-4/config-env/` 2026-09-08 — NODE_ENV-driven `.env.<env>` loading, a `zod`-validated fail-fast config module, and a scoped `.gitignore`; verified live by actually running it: happy path against `.env.development` and the fail-fast path under a missing `.env.test`)*

**Checkpoint**: Can I design a small multi-resource REST API from a verbal spec — correct status codes, a validation middleware, a centralized error handler, and a working auth guard — without hints?

---

### Week 3: Testing, Production Hardening, Framework Comparison & Practical Checkpoint
**Goal**: Test Express apps properly, harden them for production, speak to Express vs. alternatives, and demonstrate everything together under time pressure.
**Tasks**:
- [x] Read: Supertest docs; write integration tests (Jest or Mocha) for the Week 2 API — happy path, validation-failure path (expect 422), and auth-guard path (expect 401/403) — without binding a real network port *(used Vitest instead of Jest/Mocha — native ESM support, no `--experimental-vm-modules` config needed, matches Node.js-plan usage; required first splitting `sandbox/Express.js/week-2/checkpoint/server.js` into `app.js`/`server.js` so Supertest could hold a bare `app` without binding a real port; 2026-09-08, Session 3 — all paths covered plus an unasked bonus 403 ownership case)*
- [x] Practice: write a test that specifically exercises the centralized error-handling middleware (force an unexpected error and assert the normalized error shape/status) *(2026-09-08, Session 3 — `vi.spyOn` on a store method to force the fallback branch of `errorHandler.js`)*
- [x] Read: `helmet` docs — which headers it sets and what each mitigates (clickjacking, MIME sniffing, etc.); add it to the app and verify headers with a test *(2026-09-09, Session 4 — installed as the very first middleware, correctly reasoned about why order matters here (every response, including early-erroring ones, must carry the headers); wrote a header-assertion test that caught two wrong assumed default values (`X-Frame-Options` is `SAMEORIGIN` not `DENY`; `X-XSS-Protection` is `"0"` not `"1; mode=block"` under modern helmet) via actually running it, not assuming)*
- [x] Read: `express-rate-limit` docs; add rate limiting to a sensitive route (e.g., login) and write a test that confirms the 429 behavior after the limit is exceeded *(2026-09-09, Session 4 — correctly reasoned unprompted that `/login` is the brute-force target and IP is the right default key; self-introduced and self-diagnosed a real bug (calling `loginLimiter()` instead of passing the reference); correctly identified that shared in-memory rate-limiter state across tests would contaminate a naive 429 test, and used `vi.resetModules()` + dynamic re-import for a fresh, isolated limiter instance; self-improved the test from "eventually 429s" to proving the exact boundary (5×401 then 429), catching and fixing one off-by-one loop bug along the way)*
- [x] Read (skim): `compression` docs; add response compression and confirm behavior *(2026-09-09, Session 5 — installed and correctly placed after working through two real placement misconceptions (request/response conflation, then an "after the response" framing) before landing the actual `res.write`/`res.end`-wrapping mechanism; verified with 2 precise tests, above and below the 1KB threshold)*
- [x] Read: [Node.js plan](../Node.js/plan.md) Week 4 clustering material, then apply it — run the app under Node's `cluster` module and explain what it does and does not solve (no shared in-memory state across workers — ties back to session storage choices from Week 2) *(2026-09-09, Session 6 — `server.js` wrapped in `cluster.isPrimary`/worker branches, `os.cpus().length` workers forked with exit-triggered replacement; correctly reasoned unprompted that the rate limiter's in-memory store becomes effectively N× weaker under N cluster workers, math verified live; live-verified worker forking and, after discovering Windows defaults to `SCHED_NONE` (uneven distribution) vs. Linux's `SCHED_RR` default, confirmed forcing `SCHED_RR` fixes it empirically — kept unconditionally since it's a no-op on Linux)*
- [x] Read (skim): Fastify, Koa, and NestJS docs at a comparison level — schema-validation built-ins, middleware model differences (Koa's `async` middleware/`ctx` vs. Express's `(req,res,next)`), opinionation, and ecosystem maturity *(2026-09-10, Session 7 — Fastify's schema-compiled validation/serialization landed after one hint; Koa's onion model (`await next()` wrapping the full downstream chain) needed a full guided walkthrough, then was restated correctly unprompted; NestJS's Angular-borrowed DI/decorator architecture was fully unprompted)*
- [x] Drill: teach-back — "Express vs. Fastify vs. Koa vs. NestJS" in under 2 minutes, with a concrete scenario-based recommendation *(2026-09-10, Session 7 — startup-MVP scenario; correctly shaped but generic first pass, sharpened to precise MVP-specific reasoning (schema-commitment friction, unneeded onion complexity) after one nudge)*
- [x] **Timed practical checkpoint** (~40–45 min): from a verbal REST API spec (e.g., "a small task-tracker API with auth"), build it end-to-end — routing/routers, full middleware chain, validation, centralized error handling, an auth guard, `helmet`/rate limiting, and at least 2–3 Supertest tests — narrating design decisions out loud *(2026-09-10, Session 7 — task-tracker API in `sandbox/Express.js/week-3/checkpoint/`, built end-to-end with no hints during the design/build; found and self-diagnosed a genuine design-phase bug (client-supplied `createdBy`, both type-inconsistent and an ownership-spoofing risk) via live testing, at both the immediate and deeper trust-boundary level; 8/8 Supertest tests passing after the fix)*
- [x] Review: consolidate all entries in the Weak Areas Log below; revisit anything flagged more than once *(2026-09-10 — see updated log: 401-vs-403 confirmed resolved, arity gap closed, directionally-imprecise pattern rolled up into the cross-plan tracker rather than tracked twice)*
- [x] Add any recurring Express concepts/pitfalls surfaced this plan (middleware-ordering mental model, REST status-code decision checklist, session vs. JWT trade-off table, etc.) to `memory/concepts/` or `memory/patterns/` and register them in `memory/index.md` *(2026-09-10 — added [server-derived-authorization.md](../../memory/patterns/server-derived-authorization.md), the Session 7 checkpoint's real finding: never trust a client-supplied field for an authorization decision; registered in `memory/index.md`)*

**Checkpoint**: Can I complete the timed practical checkpoint within the time box with clean, correct code — routing, full middleware chain, validation, auth, error handling, production hardening, and tests all present — and answer a follow-up "why not Fastify/Koa/NestJS here?" question credibly?

---

## Weak Areas Log
*(Updated during sessions — things to revisit)*

| Date | Concept/Problem | Why it was hard | Next action |
|---|---|---|---|
| 2026-09-06 | Directionally-correct-but-imprecise first-pass answers (router mount-path mechanics stated backwards, `res`-as-stream rationale too generic, over-elaborated on `next()`-doubled with a speculative wrong claim, circular reasoning on `asyncHandler` reliability before naming the async-throw-becomes-rejection guarantee) | Cross-session recurring pattern (see `progress/tracker.md` Active Weak Areas) — general shape of the answer tends to be right unprompted, precise mechanism needs one nudge | **Consolidated 2026-09-10**: this is a cross-*plan* pattern (Node.js plan too), already tracked centrally in `progress/tracker.md`'s Active Weak Areas table — not re-tracked here separately to avoid duplication. Session 7's framework-comparison nudges (Fastify, Koa, the teach-back) fit the same shape, but reviewed and judged to be ordinary first-exposure learning curve for genuinely new material, not a recurrence of a resolved item — no action needed locally |
| 2026-09-06 | Error-middleware arity mechanism (`fn.length`) not known unprompted | Genuinely obscure JS/Express-internals detail, not previously covered anywhere in the Node.js plan | **Closed 2026-09-10** — landed cleanly once taught in Session 1 and never recurred; not explicitly retested in the Week 3 checkpoint, but the checkpoint didn't require writing new error-middleware from scratch, so absence of a retest here isn't a gap |
| 2026-09-08 (Session 3) | 401-vs-403 for a bad/invalid token — **recurrence**, not new: self-corrected in Session 2 after one nudge, but asked again cold today it failed a *second* nudge attempt too (reasoned from the status-code name "Forbidden" rather than the authentication-state rule) before landing on a full direct explanation | Same distinction as Session 2's precision correction — evidence this was patched in-session last time, not generalized | **Resolved 2026-09-09, Session 4** — re-tested cold via a fresh expired-token scenario, zero nudges, correctly reasoned from the authentication-state definition rather than the status code's name; confirmed genuine, not a same-session patch |
| 2026-09-10 (Session 7) | Design-phase authorization bug: specified `createdBy` as a client-supplied, required field in `taskSchema` during the timed checkpoint's design narration — type-inconsistent with the app's email-based identity model and, independent of the type mismatch, an ownership-spoofing risk (trusting client input for an authorization decision) | First appearance of a *design-phase* bug in this plan (prior checkpoint bugs were implementation slips) — only became visible via a failing Supertest assertion, not from reasoning about the design in the abstract | **Resolved same-session** — self-diagnosed the type mismatch cold from failing-test output alone, then the deeper trust-boundary issue after one guiding question; self-applied the fix (server-derived from `req.user.email`, matching Week 2's `eventStore` precedent). Generalized into [memory/patterns/server-derived-authorization.md](../../memory/patterns/server-derived-authorization.md) so this reasoning transfers to future plans rather than needing rediscovery |

**Consolidation note (2026-09-10)**: All entries as of this review are either resolved-and-confirmed-cold, closed as one-off/no-longer-relevant, or rolled up into the cross-plan tracker to avoid double-tracking. No entries remain open locally for this plan.

---

## Resources Used
*(Track what actually helped)*
- `sandbox/Express.js/week-2/checkpoint/` — a complete, working reference implementation from the Week 2 timed checkpoint (event-RSVP API: routing, `zod` validation, centralized error handling, JWT auth, creator-only ownership guard). Left in place as a real example to reference for Week 3's practical checkpoint and for interview review. As of Session 3 (2026-09-08), also split into `app.js`/`server.js` and carries a real `tests/app.test.js` Supertest+Vitest suite (8 passing tests) — usable as a reference for the Week 3 practical checkpoint's own test-writing step.
