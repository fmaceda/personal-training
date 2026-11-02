# Study Plan: Nest.js

**Created**: 2026-09-17<br>
**Target completion**: 2026-10-15<br>
**Current level** (1–5): ?<br>
**Hours/week available**: ?<br>
**Target role/company**: ?

---

## Scope note
This plan covers Nest.js **specifically** — modules/providers/controllers, the DI container, decorators/metadata, the request pipeline (guards, interceptors, pipes, exception filters), DTO-based validation, data-layer integration, microservices/WebSockets/GraphQL, and Nest's own testing utilities. It deliberately does **not** re-derive Node.js runtime fundamentals (event loop, streams, `EventEmitter`) or Express-level concepts Nest sits on top of (routing/middleware model, REST status-code conventions, session/JWT mechanics) — both have a canonical treatment in the [Node.js plan](../Node.js/plan.md) and [Express plan](../Express/plan.md), both already completed (5/5 and 4/5 readiness). Where a week below touches one of those (e.g., a guard built on the same JWT-verification logic as Express's `requireAuth`), the task is to **apply** that knowledge inside Nest's DI/decorator model, not re-teach it.

Broader in scope than the Express plan — Nest adds an entire architectural layer (DI container, decorators/metadata, request-pipeline stages, its own testing module, first-class data/microservices/GraphQL integrations) on top of everything Express already covers — so 4 weeks is realistic rather than aggressive, *provided* the Express and Node.js plans are already solid going in.

---

## Goals & Success Criteria
By the end of this plan, I will be able to:
- [ ] Explain Nest's core building blocks — modules, controllers, providers/services — and how the DI container resolves and injects dependencies, including provider scopes (default singleton, request-scoped, transient) and when each is appropriate
- [ ] Explain how Nest's decorators (`@Module`, `@Controller`, `@Injectable`, `@Get`/`@Post`/etc.) work under the hood via `reflect-metadata`, and write a simple custom decorator (e.g., a param decorator to extract `req.user`)
- [ ] Explain the request pipeline in depth and in the correct execution order — middleware → guards → interceptors (pre-controller) → pipes → route handler → interceptors (post-controller) → exception filters — and implement one of each (an auth guard, a logging/transform interceptor, a validation pipe, a custom exception filter)
- [ ] Implement DTO-based request validation with `class-validator`/`class-transformer` and Nest's built-in `ValidationPipe`, contrasting it with the manual/`zod`-middleware approach used in the Express plan
- [ ] Use constructor-based DI in practice: custom providers (`useValue`/`useClass`/`useFactory`), injection tokens, resolving a circular-dependency case, and swapping in mock providers for testing
- [ ] Integrate a data layer (TypeORM or Prisma, plus a look at Mongoose) behind the repository pattern via DI, and explain how that compares to wiring the same database directly in an Express app
- [ ] Build a minimal microservice (one non-HTTP transport, e.g. TCP or Redis) and a WebSocket gateway, and describe at a working level how Nest's GraphQL module (resolvers, code-first vs. schema-first) fits the same DI/decorator model
- [ ] Write both isolated unit tests for providers (mocked dependencies via `Test.createTestingModule`) and e2e tests for a full Nest app (Supertest against the compiled app), explaining when each is the right tool
- [ ] Compare Nest against Express, Fastify, and Koa at interview depth (structure/DI/testability vs. minimalism/performance/control) and justify a choice for a given scenario, going beyond the first-exposure treatment already done in the Express plan's comparison session
- [ ] Take a verbal API spec and build it end-to-end in Nest — module/controller/service split, DTO validation, a guard, an interceptor, an exception filter, and tests — within a realistic time box, narrating design decisions out loud

**Definition of "ready"**: Given a new one-paragraph API scenario cold, I can scaffold a Nest module (controller/service/DTO/guard) with working validation and at least one unit test and one e2e test, within about 30–40 minutes, with clean code and correct reasoning about DI scope and pipeline ordering — all without hints.

---

## Prerequisite Concepts
Check `memory/index.md` — these should be understood before starting:
- [ ] [Node.js plan](../Node.js/plan.md) (completed, 4/5) — Nest runs on the same Node runtime; this plan assumes the event loop, async patterns, and core APIs from that plan are already solid and does not re-teach them
- [ ] [Express plan](../Express/plan.md) (completed, 5/5) — Nest is built on top of Express (or optionally Fastify) by default; that plan's Session 7 framework-comparison already covers Nest's DI/decorator architecture at a first-exposure level, and this plan goes deeper from there. Routing conventions, REST status-code usage, and centralized-error-handling reasoning from that plan carry over directly to Nest's controllers and exception filters
- [ ] [OOP Principles](../../memory/concepts/oop-principles.md) — SOLID, especially dependency inversion — Nest's entire DI container and provider model is an applied instance of this
- [ ] [Server-Derived Authorization](../../memory/patterns/server-derived-authorization.md) — directly relevant to writing Nest guards: never trust a client-supplied field for an authorization decision, derive it from the authenticated request context
- [ ] [HTTP App Testability Pattern](../../memory/patterns/http-app-testability-pattern.md) — the app/server-construction split that makes Supertest e2e testing possible; Nest's `Test.createTestingModule().compile()` is this same idea applied through the DI container
- [ ] [TypeScript plan](../TypeScript/plan.md) — decorators and generics are used throughout; useful if they aren't comfortable yet

**Gap note**: There is no Nest.js-specific entry in `memory/` yet. As reusable concepts surface during this plan (e.g., "Nest request-pipeline ordering", "provider-scope decision rules", "DI testing-mock pattern"), add them to `memory/concepts/` or `memory/patterns/` and register them in `memory/index.md` so future plans (e.g., Angular, which shares the same DI/decorator ancestry) can reference them instead of re-deriving them.

---

## Resources
| Resource | Type | Priority |
|---|---|---|
| [NestJS official docs](https://docs.nestjs.com/) | Website | High |
| [Nest — First Steps / Modules / Providers / Controllers guides](https://docs.nestjs.com/first-steps) | Website | High |
| [Nest — Guards](https://docs.nestjs.com/guards) | Website | High |
| [Nest — Interceptors](https://docs.nestjs.com/interceptors) | Website | High |
| [Nest — Pipes](https://docs.nestjs.com/pipes) | Website | High |
| [Nest — Exception Filters](https://docs.nestjs.com/exception-filters) | Website | High |
| [Nest — Custom Decorators](https://docs.nestjs.com/custom-decorators) | Website | Medium |
| [class-validator (npm) docs](https://github.com/typestack/class-validator) | Website | High |
| [class-transformer (npm) docs](https://github.com/typestack/class-transformer) | Website | Medium |
| [Nest — Custom Providers](https://docs.nestjs.com/fundamentals/custom-providers) | Website | High |
| [Nest — Circular Dependency](https://docs.nestjs.com/fundamentals/circular-dependency) | Website | Medium |
| [Nest — SQL (TypeORM) / Prisma recipe](https://docs.nestjs.com/recipes/sql-typeorm) | Website | High |
| [Nest + Prisma recipe](https://docs.nestjs.com/recipes/prisma) | Website | High |
| [Nest — Mongoose](https://docs.nestjs.com/techniques/mongodb) | Website | Medium |
| [Nest — Microservices overview](https://docs.nestjs.com/microservices/basics) | Website | Medium |
| [Nest — WebSockets Gateways](https://docs.nestjs.com/websockets/gateways) | Website | Medium |
| [Nest — GraphQL](https://docs.nestjs.com/graphql/quick-start) | Website | Low |
| [Nest — Testing](https://docs.nestjs.com/fundamentals/testing) | Website | High |
| [Supertest docs](https://github.com/ladjs/supertest) | Website | High |
| Nest.js-focused interview question bank (DI/decorators/pipeline scenario questions) | Problem set | Medium |
| [Prisma plan](../Prisma/plan.md) | Cross-reference | Medium |

---

## Week-by-Week Plan

**Cold recall every week**: open each week with 15 minutes of closed-book recall on earlier weeks, answered before looking anything up. Log a hint or miss in the tracker's "Active Weak Areas".

### Week 1: Core Architecture — Modules, Providers, Controllers & DI
**Goal**: Articulate grasp of Nest's building blocks and how the DI container wires them together, plus how decorators/metadata make it work.
**Tasks**:
- [ ] Read: Nest First Steps/Modules/Providers/Controllers guides — module boundaries, `@Module()` metadata (`imports`/`controllers`/`providers`/`exports`), constructor-based injection
- [ ] Practice: scaffold a small multi-module app (e.g., `users` + `orders` modules) via the Nest CLI; wire one module's service as a dependency of the other via `exports`/`imports`
- [ ] Read: how `@Injectable()`/`reflect-metadata` let Nest resolve constructor parameter types at runtime; provider scopes (`DEFAULT`/singleton, `REQUEST`, `TRANSIENT`) and when each matters (e.g., per-request context data)
- [ ] Practice: write one custom decorator (e.g., a param decorator pulling `user` off the request) and use it in a controller method
- [ ] Review: [OOP Principles](../../memory/concepts/oop-principles.md) — map Nest's provider/injection-token model explicitly onto dependency inversion
- [ ] Drill: teach-back — "how does Nest know what to inject and in what order are modules initialized?" without notes

**Checkpoint**: Given an unfamiliar small Nest app, can I trace which providers get injected where, explain why a given provider is (or isn't) visible in another module, and correctly state when a request-scoped provider is actually needed?

---

### Week 2: The Request Pipeline — Guards, Interceptors, Pipes, Exception Filters & Validation
**Goal**: Deep, ordered understanding of everything that happens between an incoming request and the handler (and back), and hands-on DTO validation.
**Tasks**:
- [ ] Read: Nest Guards, Interceptors, Pipes, and Exception Filters guides together, specifically for **execution order**: middleware → guards → interceptors (before) → pipes → route handler → interceptors (after) → exception filters (on throw)
- [ ] Practice: implement an auth guard (reuse the JWT-verification logic/reasoning from the Express plan, adapted to Nest's `CanActivate` interface and `ExecutionContext`) and apply it at the route and controller level
- [ ] Read: `@nestjs/passport` strategies as an alternative to a hand-written guard, and `@nestjs/throttler`. Say what Passport adds and when your own guard is enough
- [ ] Practice: implement an interceptor (e.g., a response-transform or logging interceptor using `NestInterceptor`/RxJS `tap`/`map`) and observe where it runs relative to the guard and handler
- [ ] Read: `class-validator`/`class-transformer` docs; define DTOs with decorators (`@IsString()`, `@IsEmail()`, etc.) and wire the built-in `ValidationPipe` (globally and per-route); contrast with the Express plan's manual `zod` validation middleware
- [ ] Practice: implement a custom exception filter (`@Catch()`) that normalizes thrown errors into a consistent JSON shape, mirroring the centralized-error-handling goal from the Express plan but through Nest's filter mechanism
- [ ] Drill: teach-back — given a request that fails validation vs. one that fails a guard check, trace exactly which pipeline stages run and which are skipped

**Checkpoint**: Can I predict, for an unfamiliar Nest controller with a guard/interceptor/pipe/filter all present, the exact order of execution for both a successful and a failing request — without hints?

---

### Week 3: DI in Practice, Testing & Data Layer Integration
**Goal**: Use Nest's DI system for real engineering problems (custom providers, circular deps, mocking) and connect a Nest app to a real data layer.
**Tasks**:
- [ ] Read: Nest Custom Providers guide — `useValue`, `useClass`, `useFactory`, injection tokens (including non-class tokens via `@Inject()`)
- [ ] Practice: refactor a service to depend on an injection token (e.g., a config object or a swappable "notifier" provider) rather than a concrete class, and provide two different implementations for two contexts (e.g., dev vs. test)
- [ ] Practice: use `@nestjs/config` with a validated schema, so the app stops at startup on a missing value, and compare it with the Express plan's fail-fast config module
- [ ] Read: Nest Circular Dependency guide; deliberately construct a circular provider dependency, observe the failure, and resolve it (`forwardRef()`)
- [ ] Read: Nest Testing guide; write unit tests for a provider in isolation using `Test.createTestingModule()` with a mocked dependency (no real DB/network)
- [ ] Practice: write an e2e test for a full Nest app using Supertest against the compiled app (`app.getHttpAdapter()`/`app.init()`), covering a happy path, a validation-failure path, and a guard-rejection path
- [ ] Read: the TypeORM or Prisma recipe (pick one as primary — reuse the [Prisma plan](../Prisma/plan.md) if Prisma is chosen) plus a skim of the Mongoose recipe; wire a repository/service behind DI so the controller never touches the ORM/ODM directly
- [ ] Practice: implement one resource's full CRUD backed by the real data layer, injected via a custom provider/module (e.g., `TypeOrmModule.forFeature()` or a Prisma service), and write at least one integration test against it

**Checkpoint**: Can I explain, from a fresh scenario, when to reach for `useFactory` vs. `useClass`, correctly diagnose a circular-dependency error, and build/test one full data-backed resource without hints?

---

### Week 4: Microservices, WebSockets, GraphQL, Framework Comparison & Practical Checkpoint
**Goal**: Speak credibly to Nest's advanced/alternative-transport features, compare Nest against the field, and demonstrate the whole stack under time pressure.
**Tasks**:
- [ ] Read: Nest Microservices overview; build a minimal microservice using one transport (TCP or Redis) with a message pattern handler, and a client that calls it via `ClientProxy`
- [ ] Read: how transports such as TCP, Redis, and Kafka differ in delivery and ordering, at a comparison level
- [ ] Read: Nest WebSockets Gateways guide; build a small gateway (`@WebSocketGateway()`) handling one event (e.g., a chat "join room" message) and explain how it fits the same DI/module model as HTTP controllers
- [ ] Read (skim): Nest GraphQL quick start — code-first vs. schema-first, resolvers as just another DI-managed provider — enough to discuss trade-offs, not necessarily a full build
- [ ] Practice: add one scheduled job with `@nestjs/schedule`, and explain what happens when the app runs on several instances
- [ ] Read (skim): `@nestjs/swagger`: generate OpenAPI docs from one controller and its DTOs
- [ ] Read (skim): Fastify and Koa docs at a comparison level, and revisit the Express plan's Session 7 comparison notes; extend the Nest side specifically — when the DI/decorator overhead is worth it vs. premature structure for a small service
- [ ] Drill: teach-back — "Nest vs. Express vs. Fastify vs. Koa" in under 2 minutes, with a concrete scenario-based recommendation, going one level deeper than the Express plan's version (justify Nest specifically by team size/long-term maintainability/testability, not just "it's structured")
- [ ] **Timed practical checkpoint** (~40–45 min): from a verbal API spec (e.g., "a small task-tracker API with auth and role-based access"), build it end-to-end in Nest — module/controller/service split, DTOs with `ValidationPipe`, an auth guard, a logging or transform interceptor, a custom exception filter, and both a unit test and an e2e test — narrating design decisions out loud
- [ ] Review: this plan's rows in the tracker's "Active Weak Areas"; revisit anything flagged more than once
- [ ] Add any recurring Nest.js concepts/pitfalls surfaced this plan (request-pipeline ordering, provider-scope decision rules, DI testing-mock pattern, etc.) to `memory/concepts/` or `memory/patterns/` and register them in `memory/index.md`

**Checkpoint**: Can I complete the timed practical checkpoint within the time box with clean, correct code — module structure, DI, validation, a guard, an interceptor, an exception filter, and tests all present — and answer a follow-up "why Nest over Express/Fastify here?" question credibly?

---

## Resources Used
*(Track what actually helped)*
