# Study Plan: MEAN Stack

**Created**: 2026-08-21
**Target completion**: 2026-09-04
**Current level** (1–5): ?
**Hours/week available**: 8-12 (set 2026-08-21)
**Target role/company**: ?

> **FYI**: This plan is now a thin **2-week integration layer** on top of four dedicated technology plans. The target completion above covers only this plan's own 2 weeks — it assumes the prerequisite plans below are already done or being worked in parallel. If starting all five plans from zero, expect several additional weeks before reaching this plan's Week 1.

---

## Scope note
Each MEAN technology now has its own canonical, deep-dive plan. This plan does **not** re-derive any of that content — it owns only the seam between them: wiring the pieces together into one working full-stack application, plus the full-stack-specific concerns (auth, CORS, cross-stack testing, deployment) that don't belong to any single technology.

**Prerequisite plans** (complete or substantially progress through these before this plan's Week 1):
- [Node.js plan](../Node.js/plan.md) — runtime fundamentals (event loop, async/await, streams, module system)
- [Express plan](../Express/plan.md) — routing, middleware chain, REST API design, validation, auth patterns, testing, production concerns
- [MongoDB plan](../MongoDB/plan.md) — document modeling, schema design, indexing, aggregation, transactions, replication, sharding
- [Angular plan](../Angular/plan.md) — components/lifecycle, DI, RxJS, reactive forms, routing, change detection, signals, performance, testing, architecture

**History**: This plan originally had 5 weeks of its own content (Express, MongoDB, Angular fundamentals, integration, testing/deployment). As each technology grew a canonical plan of its own (2026-08-21), its week here was replaced with a pointer and then removed once the corresponding plan existed — leaving the 2 integration-specific weeks below.

---

## Goals & Success Criteria
By the end of this plan, I will be able to:
- [ ] Wire a full MEAN application end to end: Angular HTTP client → Express REST API → MongoDB, with a working auth flow (JWT or session-based), correct CORS configuration, and environment-based config for dev vs. prod
- [ ] Write meaningful tests across the stack: Jest/Mocha for the Express/Node layer, Jasmine/Karma or Jest for Angular components/services, and at least one integration test that exercises the full request path
- [ ] Speak to deployment considerations for a MEAN app: build pipeline (Angular production build), environment/secrets configuration, and basic hosting trade-offs
- [ ] Build a small full-stack feature (e.g., a CRUD resource with auth-gated write access) live, under time pressure, narrating design decisions at each layer

**Note**: Technology-specific goals (Express API design, MongoDB modeling/indexing, Angular components/RxJS/forms/change detection) are owned by their respective prerequisite plans above rather than restated here.

**Definition of "ready"**: Given a small full-stack feature spec (e.g., "authenticated users can create and list their own notes"), I can design the MongoDB schema, build the Express API, build the Angular UI consuming it, and wire auth/CORS correctly — within roughly 60–90 minutes — explaining trade-offs at each layer without hints.

---

## Prerequisite Concepts
Check `memory/index.md` — these should be understood before starting:
- [ ] [Problem-Solving Framework](../../memory/concepts/problem-solving-framework.md) — useful for structuring the integration work (clarify requirements → plan the auth/CORS wiring → implement → test edge cases)
- [ ] [Complexity Analysis](../../memory/concepts/complexity-analysis.md) — still applies to any algorithmic sub-logic inside the integration/testing work
- [ ] The four prerequisite plans above, in full or substantially: [Node.js](../Node.js/plan.md), [Express](../Express/plan.md), [MongoDB](../MongoDB/plan.md), [Angular](../Angular/plan.md)

**Gap note**: There is no MEAN-stack-specific entry in `memory/` yet. As reusable integration concepts surface during this plan (e.g., "JWT vs. session auth trade-offs," "CORS mental model," "cross-stack testing strategy"), add them to `memory/concepts/` or `memory/patterns/` and register them in `memory/index.md`.

---

## Resources
| Resource | Type | Priority |
|---|---|---|
| JWT vs. session-based auth comparison (placeholder — find a solid writeup) | Article | High |
| [OWASP Cheat Sheet — CORS / Authentication](https://cheatsheetseries.owasp.org/) | Website | High |
| [MDN — CORS](https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS) | Website | High |
| MEAN stack full-project tutorial (placeholder — pick one recent, well-reviewed course, for seeing the integration pattern end to end) | Course | Medium |
| GreatFrontEnd / BigFrontEnd-style full-stack question banks (placeholder) | Problem set | Medium |

---

## Week-by-Week Plan

### Week 1: Full-Stack Integration (Auth & CORS)
**Goal**: Connect the Angular front end to the Express/MongoDB backend with a working auth flow and correct CORS configuration — the piece no single prerequisite plan owns.
**Tasks**:
- [ ] Practice: implement an end-to-end auth flow — Express issues a JWT (or session) on login, Angular stores/attaches it (interceptor for the `Authorization` header), and a guard blocks unauthenticated access to a route
- [ ] Read: CORS — same-origin policy, preflight requests, and correct Express CORS middleware configuration for a separate Angular dev-server origin
- [ ] Practice: deliberately misconfigure CORS, observe the browser error, then fix it — to build a real mental model rather than copy-pasting config

**Checkpoint**: Can I wire a login flow end to end (Angular form → Express auth endpoint → JWT/session → guarded route) with correct CORS configuration?

---

### Week 2: Testing, Deployment & Full-Stack Mock Build
**Goal**: Write meaningful tests across all three layers, speak to deployment considerations, and complete a full-stack feature build under time pressure.
**Tasks**:
- [ ] Read: testing strategy per layer — Express/Node route and middleware tests (Jest/Mocha + Supertest), Angular component/service tests (Jasmine/Karma or Jest with Angular Testing Library), and where a thin integration test (hitting a real or in-memory Mongo instance) adds value over layer-by-layer mocking
- [ ] Practice: write tests for the Week 1 auth flow — an Express test for the login endpoint, an Angular test for the guarded route/component, and one integration test covering the full path
- [ ] Read: build pipeline and deployment basics — Angular production build (`ng build`, budgets, environment files), Express app configuration for prod (env vars, process management), and where MongoDB fits (Atlas vs. self-hosted) at a level appropriate for interview discussion
- [ ] Read (skim): [OWASP CORS/Auth cheat sheets](https://cheatsheetseries.owasp.org/) — sanity-check the Week 1 auth/CORS implementation against common pitfalls (token storage, secret handling, HTTPS assumptions)
- [ ] Practice (timed, ~60-90 min): build one new small full-stack feature end to end from a verbal spec (e.g., "authenticated users can create and list their own notes") — schema → API → Angular UI → auth-gated access — narrating design decisions at each layer
- [ ] Mock interview: 1 full timed full-stack build session (self-run or with a partner), covering design questions across all four technologies
- [ ] Review: consolidate all entries in the Weak Areas Log below; revisit anything flagged more than once
- [ ] Add any recurring MEAN-stack integration concepts/pitfalls surfaced (JWT vs. session trade-offs, CORS mental model, cross-stack testing strategy) to `memory/concepts/` or `memory/patterns/` and register them in `memory/index.md`
- [ ] Update `topics/mean-stack/README.md` with links to any new memory files created

**Checkpoint**: Can I take a full-stack feature through schema design → API → Angular UI → auth → a couple of meaningful tests, within the time box, explaining trade-offs at each layer without hints?

---

## Weak Areas Log
*(Updated during sessions — things to revisit)*

| Date | Concept/Problem | Why it was hard | Next action |
|---|---|---|---|
| | | | |

---

## Resources Used
*(Track what actually helped)*
