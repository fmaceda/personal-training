# Study Plan: MEAN Stack

**Created**: 2026-08-21
**Target completion**: 2026-09-25
**Current level** (1–5): ?
**Hours/week available**: ?
**Target role/company**: ?

> **FYI — overlapping plans**: This plan shares significant ground with the existing [Node.js plan](../Node.js/plan.md) (event loop, async patterns, streams, Express basics) and the [databases plan](../databases/plan.md) (indexing, transactions, ACID/consistency trade-offs). It deliberately does **not** re-derive that material — see the scope note below. If those plans are already done or in progress, Weeks 1–2 here should move faster than the estimates suggest.

---

## Scope note
This plan is the **integration layer** on top of two things that may already be covered elsewhere:
- **Node.js runtime fundamentals** (event loop, async/await, streams, `EventEmitter`, module system) — covered in depth in the [Node.js plan](../Node.js/plan.md). This plan assumes that ground is solid and focuses instead on **Express**-specific concerns (routing, middleware chains, REST API design conventions) built on top of it.
- **Database theory** (ACID, isolation levels, indexing internals, normalization vs. denormalization, CAP/distributed trade-offs) — covered in depth in the [databases plan](../databases/plan.md). This plan focuses on **applying** those concepts specifically in MongoDB (document modeling, schema design trade-offs unique to a document store, aggregation pipeline, Mongo's specific indexing and transaction semantics).

**Update (2026-08-21)**: Angular now has its own canonical, deep-dive plan at [study-plans/Angular/plan.md](../Angular/plan.md). This plan's former Weeks 3-4 Angular-fundamentals content has been replaced with a pointer to that plan, so Angular depth (components/lifecycle, DI, RxJS, reactive forms, routing, change detection, signals, performance, testing, architecture) is tracked there, not duplicated here.

**Update (2026-08-21, same day)**: MongoDB also now has its own canonical, deep-dive plan at [study-plans/MongoDB/plan.md](../MongoDB/plan.md). This plan's former Week 2 MongoDB content has likewise been replaced with a pointer to that plan. New ground unique to this plan is now purely: **Express application specifics** (routing, middleware, REST conventions — not covered elsewhere) and **full-stack wiring** (Angular ↔ Express/MongoDB auth flow, CORS, cross-stack testing, deployment) — everything else is now cross-referenced rather than owned here.

**Timeline warning**: This plan's own timeline (Weeks 1, 4b, and 5) is realistic if Node.js/Express fundamentals are already solid from the Node.js plan; add the [Angular plan](../Angular/plan.md)'s and [MongoDB plan](../MongoDB/plan.md)'s own timelines on top for those portions (former Weeks 2-4) rather than assuming they fit in the weeks originally estimated here.

---

## Goals & Success Criteria
By the end of this plan, I will be able to:
- [ ] Design a REST API in Express with clean routing, a well-structured middleware chain (logging, auth, validation, centralized error handling), and sensible status-code/response conventions
- [ ] Model data for MongoDB: choose embedding vs. referencing for a given access pattern, design indexes (single-field, compound, and their order), and write non-trivial aggregation pipelines ($match/$group/$lookup/$project/$sort stages)
- [ ] Explain MongoDB's transaction support and consistency guarantees, and articulate when a document model trade-off (denormalization, embedding) is the right call vs. when it creates update anomalies
- [ ] Build Angular components and services fluently: understand the component lifecycle, dependency injection hierarchy, and when to use a service vs. component state
- [ ] Use RxJS confidently for common patterns (HTTP calls, debounced search, combining streams with `combineLatest`/`switchMap`/`forkJoin`) and avoid subscription-leak bugs (unsubscribe strategies, `async` pipe)
- [ ] Explain Angular change detection (zones, `OnPush` strategy) well enough to diagnose a component that isn't updating or is re-rendering too often
- [ ] Build Angular reactive forms with validation (including custom and async validators) and route configuration (guards, resolvers, lazy-loaded feature modules)
- [ ] Wire a full MEAN application end to end: Angular HTTP client → Express REST API → MongoDB, with a working auth flow (JWT or session-based), correct CORS configuration, and environment-based config for dev vs. prod
- [ ] Write meaningful tests across the stack: Jest/Mocha for the Express/Node layer, Jasmine/Karma or Jest for Angular components/services, and at least one integration test that exercises the full request path
- [ ] Speak to deployment considerations for a MEAN app: build pipeline (Angular production build), environment/secrets configuration, and basic hosting trade-offs
- [ ] Build a small full-stack feature (e.g., a CRUD resource with auth-gated write access) live, under time pressure, narrating design decisions at each layer

**Definition of "ready"**: Given a small full-stack feature spec (e.g., "authenticated users can create and list their own notes"), I can design the MongoDB schema, build the Express API, build the Angular UI consuming it, and wire auth/CORS correctly — within roughly 60–90 minutes — explaining trade-offs at each layer without hints.

---

## Prerequisite Concepts
Check `memory/index.md` — these should be understood before starting:
- [ ] [Problem-Solving Framework](../../memory/concepts/problem-solving-framework.md) — useful for structuring both the API-design portions and the Angular component-build portions (clarify requirements → plan data/API/component shape → implement → test edge cases)
- [ ] [Complexity Analysis](../../memory/concepts/complexity-analysis.md) — applies to MongoDB query/index reasoning (why a compound index avoids a collection scan) and to any algorithmic sub-logic inside API or component code
- [ ] [OOP Principles](../../memory/concepts/oop-principles.md) — directly relevant to Angular: components/services as classes, dependency injection as a form of inversion of control, interfaces for typing service contracts
- [ ] Solid JavaScript/TypeScript fundamentals (closures, `this`, async/event loop, array methods, TypeScript types/generics/decorators) — Angular is TypeScript-first and leans on decorators (`@Component`, `@Injectable`) built on these fundamentals. Same JS-fundamentals gap flagged in the [Node.js plan](../Node.js/plan.md) and [React plan](../React/plan.md) — if shaky, refresh before Week 3 at the latest.
- [ ] (If not already covered) [Node.js plan](../Node.js/plan.md) Weeks 1–2 — event loop, async patterns, streams. This plan does not re-teach these; it assumes them going into Week 1's Express work.
- [ ] (If not already covered) [databases plan](../databases/plan.md) Weeks 1–3 — normalization, ACID/isolation levels, indexing internals — and the [MongoDB plan](../MongoDB/plan.md), which applies those ideas to MongoDB specifically. This plan no longer re-derives MongoDB content itself; see the Week 2 pointer below.

**Gap note**: There is no MEAN-stack-specific or Angular-specific entry in `memory/` yet. As reusable concepts surface during this plan (e.g., "Angular change detection & `OnPush`", "RxJS subscription-leak patterns", "MongoDB embedding vs. referencing decision checklist", "JWT vs. session auth trade-offs"), add them to `memory/concepts/` or `memory/patterns/` and register them in `memory/index.md` so future plans can reference them instead of re-deriving them. The [React plan](../React/plan.md) is a useful contrast point when explaining Angular's more opinionated, batteries-included approach (modules, DI, RxJS) vs. React's more minimal core.

---

## Resources
| Resource | Type | Priority |
|---|---|---|
| [MongoDB official docs](https://www.mongodb.com/docs/) | Website | High |
| [MongoDB Schema Design Best Practices](https://www.mongodb.com/developer/products/mongodb/schema-design-best-practices/) | Website | High |
| [MongoDB Aggregation Pipeline docs](https://www.mongodb.com/docs/manual/aggregation/) | Website | High |
| [MongoDB Indexing docs](https://www.mongodb.com/docs/manual/indexes/) | Website | High |
| [Express docs](https://expressjs.com/) | Website | High |
| [Angular official docs / Angular.dev](https://angular.dev/) | Website | High |
| [RxJS official docs](https://rxjs.dev/) | Website | High |
| [Learn RxJS](https://www.learnrxjs.io/) | Website | Medium |
| Angular reactive forms guide (angular.dev) | Website | High |
| [Angular Testing guide (angular.dev)](https://angular.dev/guide/testing) | Website | Medium |
| JWT vs. session-based auth comparison (placeholder — find a solid writeup) | Article | High |
| [OWASP Cheat Sheet — CORS / Authentication](https://cheatsheetseries.owasp.org/) | Website | Medium |
| MEAN stack full-project tutorial (placeholder — pick one recent, well-reviewed course) | Course | Medium |
| GreatFrontEnd / BigFrontEnd-style Angular or full-stack question banks (placeholder) | Problem set | Medium |

---

## Week-by-Week Plan

### Week 1: Express & REST API Design
**Goal**: Build clean, well-structured REST APIs in Express, on top of Node.js fundamentals assumed from the Node.js plan.
**Tasks**:
- [ ] Read: Express routing, router-level middleware, and the middleware chain execution model (order matters, `next()`, error-handling middleware signature)
- [ ] Read: REST API design conventions — resource naming, HTTP verbs/status codes, pagination, versioning basics
- [ ] Practice: build a small REST API (e.g., a "notes" or "tasks" resource) with full CRUD, input validation middleware, and centralized error handling
- [ ] Practice: add layered middleware — request logging, a stub auth-check middleware, and a validation library (e.g., `zod`/`joi`) — and reason about ordering
- [ ] Review: [Problem-Solving Framework](../../memory/concepts/problem-solving-framework.md) — apply it to scoping the API's routes/resources before coding
- [ ] If Node.js fundamentals (event loop, async patterns, streams) feel shaky at any point this week, pause and do the relevant section of the [Node.js plan](../Node.js/plan.md) first rather than pushing through gaps

**Checkpoint**: Can I design and build a small REST resource from a verbal spec — routes, middleware chain, validation, error handling — within a reasonable time box, and explain why the middleware is ordered the way it is?

---

### Week 2: MongoDB — see the dedicated [MongoDB plan](../MongoDB/plan.md)
**Goal**: MongoDB now has its own canonical, deep-dive plan at `study-plans/MongoDB/plan.md` (document modeling, schema design, indexing, aggregation, transactions, replication, sharding, operational basics). Rather than duplicating that content here, this plan hands it off entirely.
**Tasks**:
- [ ] Work through the [MongoDB plan](../MongoDB/plan.md) in full (or at minimum through its schema design, indexing, and aggregation coverage) before continuing
- [ ] Wire the Week 1 Express API to MongoDB (via the native driver or Mongoose) for the resource built last week, using the schema/indexing decisions made while working through the MongoDB plan

**Checkpoint**: MongoDB plan's own checkpoints — see [study-plans/MongoDB/plan.md](../MongoDB/plan.md)

---

### Weeks 3-4: Angular — see the dedicated [Angular plan](../Angular/plan.md)
**Goal**: Angular now has its own canonical, deep-dive plan at `study-plans/Angular/plan.md` (components/lifecycle, DI, RxJS, reactive forms, routing, change detection, signals, performance, testing, architecture). Rather than duplicating that content here, this plan hands it off entirely.
**Tasks**:
- [ ] Work through the [Angular plan](../Angular/plan.md) in full (or at minimum through its forms/routing/change-detection coverage) before returning to this plan's Week 5
- [ ] While working through it, keep this app's Week 2 Express/MongoDB API in mind as the backend to build components/services against, so the Angular practice work doubles as this project's front end

**Checkpoint**: Angular plan's own checkpoints — see [study-plans/Angular/plan.md](../Angular/plan.md)

---

### Week 4b: Full-Stack Integration (Auth & CORS)
**Goal**: Connect the Angular front end (built via the Angular plan) to the Express/MongoDB backend with a working auth flow and correct CORS configuration. This is MEAN-specific wiring, not covered by the standalone Angular plan.
**Tasks**:
- [ ] Practice: implement an end-to-end auth flow — Express issues a JWT (or session) on login, Angular stores/attaches it (interceptor for the `Authorization` header), and a guard blocks unauthenticated access to a route
- [ ] Read: CORS — same-origin policy, preflight requests, and correct Express CORS middleware configuration for a separate Angular dev-server origin
- [ ] Practice: deliberately misconfigure CORS, observe the browser error, then fix it — to build a real mental model rather than copy-pasting config

**Checkpoint**: Can I wire a login flow end to end (Angular form → Express auth endpoint → JWT/session → guarded route) with correct CORS configuration?

---

### Week 5: Testing, Deployment & Full-Stack Mock Build
**Goal**: Write meaningful tests across all three layers, speak to deployment considerations, and complete a full-stack feature build under time pressure.
**Tasks**:
- [ ] Read: testing strategy per layer — Express/Node route and middleware tests (Jest/Mocha + Supertest), Angular component/service tests (Jasmine/Karma or Jest with Angular Testing Library), and where a thin integration test (hitting a real or in-memory Mongo instance) adds value over layer-by-layer mocking
- [ ] Practice: write tests for the auth flow built in Week 4 — an Express test for the login endpoint, an Angular test for the guarded route/component, and one integration test covering the full path
- [ ] Read: build pipeline and deployment basics — Angular production build (`ng build`, budgets, environment files), Express app configuration for prod (env vars, process management), and where MongoDB fits (Atlas vs. self-hosted) at a level appropriate for interview discussion
- [ ] Read (skim): [OWASP CORS/Auth cheat sheets](https://cheatsheetseries.owasp.org/) — sanity-check the Week 4 auth/CORS implementation against common pitfalls (token storage, secret handling, HTTPS assumptions)
- [ ] Practice (timed, ~60-90 min): build one new small full-stack feature end to end from a verbal spec (e.g., "authenticated users can create and list their own notes") — schema → API → Angular UI → auth-gated access — narrating design decisions at each layer
- [ ] Mock interview: 1 full timed full-stack build session (self-run or with a partner), covering design questions across all four technologies
- [ ] Review: consolidate all entries in the Weak Areas Log below; revisit anything flagged more than once
- [ ] Add any recurring MEAN-stack concepts/pitfalls surfaced this month (embedding vs. referencing checklist, RxJS operator choice pitfalls, change detection debugging steps, JWT vs. session trade-offs, CORS mental model) to `memory/concepts/` or `memory/patterns/` and register them in `memory/index.md`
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
